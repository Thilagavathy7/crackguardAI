import sys
import json
import numpy as np
from PIL import Image
import tensorflow as tf
import os
from pathlib import Path  # FIXED: Added space between import and Path
import cv2

# Hide warnings
os.environ['TF_CPP_MIN_LOG_LEVEL'] = '2'

print("Loading model...", file=sys.stderr)

try:
    model = tf.keras.models.load_model('crack_detection_model.h5')
    print("Model loaded!", file=sys.stderr)
except Exception as e:
    print(f"Error: {e}", file=sys.stderr)
    sys.exit(1)

# Try to import cv2, fallback to None if not available
try:
    import cv2
    CV2_AVAILABLE = True
    print("OpenCV available for video processing", file=sys.stderr)
except ImportError:
    CV2_AVAILABLE = False
    print("OpenCV not available - video processing disabled", file=sys.stderr)

def is_valid_concrete_image(img):
    """
    Check if image looks like concrete/building surface.
    Returns (is_valid, reason)
    """
    img_array = np.array(img)
    
    # Convert to HSV for color analysis
    hsv = cv2.cvtColor(img_array, cv2.COLOR_RGB2HSV)
    saturation = hsv[:, :, 1].mean()
    
    # Convert to grayscale for texture analysis
    gray = cv2.cvtColor(img_array, cv2.COLOR_RGB2GRAY)
    
    # Calculate texture variance (local contrast)
    # Use Laplacian to detect edges/texture
    laplacian = cv2.Laplacian(gray, cv2.CV_64F)
    texture_score = np.var(laplacian)
    
    # Edge detection
    edges = cv2.Canny(gray, 50, 150)
    edge_density = np.sum(edges > 0) / (edges.shape[0] * edges.shape[1])
    
    # Debug info
    print(f"Saturation: {saturation:.1f}, Texture score: {texture_score:.1f}, Edge density: {edge_density:.4f}", file=sys.stderr)
    
    # RELAXED criteria for concrete/building images:
    # - Saturation: Allow up to 100 (gray concrete has low saturation, but some colored surfaces ok)
    # - Texture score: Lowered to 50 to catch smooth concrete
    # - Edge density: Lowered to 0.005 to catch subtle cracks
    
    if saturation > 120:  # Too colorful (sky, ocean, grass) - INCREASED from 80
        return False, "Image appears to be too colorful. Please upload concrete or building surface images only."
    
    if texture_score < 20 and edge_density < 0.003:  # Too smooth (sky, water) - RELAXED
        return False, "Image appears too smooth. Please upload concrete surface with visible texture."
    
    return True, "Valid"

def analyze_single_image(img_array):
    """Analyze a single preprocessed image and return prediction results"""
    prediction = model.predict(img_array, verbose=0)[0][0]
    
    has_crack = prediction > 0.5
    confidence = float(prediction if has_crack else 1 - prediction)
    
    # FIXED: Only calculate severity if crack is detected
    if not has_crack:
        severity = 'none'
    elif confidence > 0.9:
        severity = 'critical'
    elif confidence > 0.8:
        severity = 'high'
    elif confidence > 0.7:
        severity = 'medium'
    else:
        severity = 'low'
    
    return {
        "hasCrack": bool(has_crack),
        "confidence": round(confidence, 4),
        "severity": severity,
        "raw_prediction": float(prediction)
    }

def process_image(image_path):
    """Process a single image file"""
    try:
        img = Image.open(image_path).convert('RGB')
        
        # Validate image first
        is_valid, message = is_valid_concrete_image(img)
        if not is_valid:
            return {
                "error": message,
                "hasCrack": False,
                "confidence": 0,
                "severity": "none",
                "type": "invalid",
                "validation_failed": True
            }
        
        img = img.resize((224, 224))
        img_array = np.array(img) / 255.0
        img_array = np.expand_dims(img_array, axis=0)
        
        result = analyze_single_image(img_array)
        result["type"] = "image"
        result["frames_analyzed"] = 1
        return result
        
    except Exception as e:
        raise Exception(f"Image processing error: {str(e)}")

def process_video(video_path, sample_interval=1.0):
    """Process video file using OpenCV"""
    if not CV2_AVAILABLE:
        raise Exception("Video processing requires OpenCV. Install with: pip install opencv-python")
    
    try:
        cap = cv2.VideoCapture(video_path)
        
        if not cap.isOpened():
            raise Exception("Could not open video file")
        
        fps = cap.get(cv2.CAP_PROP_FPS)
        total_frames = int(cap.get(cv2.CAP_PROP_FRAME_COUNT))
        duration = total_frames / fps if fps > 0 else 0
        
        frame_interval = int(fps * sample_interval) if fps > 0 else 30
        
        frames_results = []
        frame_positions = []
        frame_count = 0
        valid_frames = 0
        
        while True:
            ret, frame = cap.read()
            if not ret:
                break
            
            if frame_count % frame_interval == 0:
                # Convert BGR to RGB
                frame_rgb = cv2.cvtColor(frame, cv2.COLOR_BGR2RGB)
                
                # Validate frame
                is_valid, _ = is_valid_concrete_image(Image.fromarray(frame_rgb))
                
                if is_valid:
                    valid_frames += 1
                    frame_resized = cv2.resize(frame_rgb, (224, 224))
                    frame_normalized = frame_resized / 255.0
                    frame_array = np.expand_dims(frame_normalized, axis=0)
                    
                    frame_result = analyze_single_image(frame_array)
                    frames_results.append(frame_result)
                    frame_positions.append({
                        "frame_number": frame_count,
                        "timestamp": round(frame_count / fps, 2) if fps > 0 else 0
                    })
            
            frame_count += 1
        
        cap.release()
        
        if not frames_results:
            return {
                "error": "No valid building/concrete frames found in video. Please upload construction site footage.",
                "hasCrack": False,
                "confidence": 0,
                "severity": "none",
                "type": "invalid",
                "validation_failed": True,
                "frames_analyzed": 0
            }
        
        crack_frames = [r for r in frames_results if r["hasCrack"]]
        max_confidence = max(r["confidence"] for r in frames_results)
        avg_confidence = sum(r["confidence"] for r in frames_results) / len(frames_results)
        
        has_crack_overall = len(crack_frames) > 0
        
        severity_priority = {'none': 0, 'low': 1, 'medium': 2, 'high': 3, 'critical': 4}
        highest_severity = 'none'
        highest_priority = 0
        
        for r in frames_results:
            if r["hasCrack"] and severity_priority.get(r["severity"], 0) > highest_priority:
                highest_priority = severity_priority[r["severity"]]
                highest_severity = r["severity"]
        
        result = {
            "type": "video",
            "hasCrack": has_crack_overall,
            "confidence": round(max_confidence, 4),
            "severity": highest_severity,
            "frames_analyzed": len(frames_results),
            "valid_frames": valid_frames,
            "video_duration": round(duration, 2),
            "crack_frames_detected": len(crack_frames),
            "average_confidence": round(avg_confidence, 4),
            "frame_details": [
                {
                    "timestamp": pos["timestamp"],
                    "hasCrack": res["hasCrack"],
                    "confidence": res["confidence"],
                    "severity": res["severity"]
                }
                for pos, res in zip(frame_positions, frames_results)
            ]
        }
        
        return result
        
    except Exception as e:
        raise Exception(f"Video processing error: {str(e)}")

def predict(file_path):
    try:
        file_extension = Path(file_path).suffix.lower()
        video_extensions = {'.mp4', '.avi', '.mov', '.mkv', '.flv', '.wmv', '.webm'}
        image_extensions = {'.jpg', '.jpeg', '.png', '.bmp', '.tiff', '.webp', '.gif'}
        
        if file_extension in video_extensions:
            result = process_video(file_path, sample_interval=1.0)
        elif file_extension in image_extensions:
            result = process_image(file_path)
        else:
            raise Exception(f"Unsupported file type: {file_extension}")
        
        print(json.dumps(result))
        
    except Exception as e:
        print(json.dumps({"error": str(e)}))
        sys.exit(1)

if __name__ == "__main__":
    if len(sys.argv) != 2:
        print(json.dumps({"error": "Need file path"}))
        sys.exit(1)
    
    predict(sys.argv[1])