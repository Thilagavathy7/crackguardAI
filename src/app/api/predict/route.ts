import { NextRequest, NextResponse } from 'next/server';
import { exec } from 'child_process';
import { promisify } from 'util';
import { writeFile } from 'fs/promises';
import { join } from 'path';
import jwt from 'jsonwebtoken';

const execAsync = promisify(exec);

const verifyToken = (request: NextRequest) => {
  const token = request.headers.get('authorization')?.split(' ')[1];
  if (!token) return null;
  try {
    return jwt.verify(token, process.env.JWT_SECRET || 'fallback-secret-key') as any;
  } catch {
    return null;
  }
};

// Supported file types
const IMAGE_EXTENSIONS = ['.jpg', '.jpeg', '.png', '.bmp', '.tiff', '.webp', '.gif'];
const VIDEO_EXTENSIONS = ['.mp4', '.avi', '.mov', '.mkv', '.flv', '.wmv', '.webm'];

function getFileExtension(filename: string): string {
  return filename.slice(filename.lastIndexOf('.')).toLowerCase();
}

function isImageFile(filename: string): boolean {
  return IMAGE_EXTENSIONS.includes(getFileExtension(filename));
}

function isVideoFile(filename: string): boolean {
  return VIDEO_EXTENSIONS.includes(getFileExtension(filename));
}

export async function POST(request: NextRequest) {
  try {
    const decoded = verifyToken(request);
    if (!decoded) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const formData = await request.formData();
    const file = formData.get('file') as File;
    const location = formData.get('location') as string;
    
    if (!file || !location) {
      return NextResponse.json({ error: 'File and location required' }, { status: 400 });
    }

    // Check file type
    const fileExt = getFileExtension(file.name);
    const isImage = isImageFile(file.name);
    const isVideo = isVideoFile(file.name);

    if (!isImage && !isVideo) {
      return NextResponse.json({ 
        error: 'Unsupported file type. Supported: Images (jpg, png, webp, etc.) and Videos (mp4, mov, avi, etc.)' 
      }, { status: 400 });
    }

    // Save file
    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);
    const filename = `${Date.now()}-${file.name}`;
    const tempPath = join(process.cwd(), 'uploads', filename);
    await writeFile(tempPath, buffer);

    console.log(`🔍 Analyzing ${isVideo ? 'video' : 'image'}:`, file.name);

    // Run Python CNN
    const { stdout } = await execAsync(`python predict.py "${tempPath}"`);
    const prediction = JSON.parse(stdout);

    if (prediction.error) throw new Error(prediction.error);

    console.log('✅ Result:', prediction);

    // Prepare database record
    const inspectionData: any = {
      location,
      fileUrl: '/uploads/' + filename,
      fileType: isVideo ? 'video' : 'image',
      hasCrack: prediction.hasCrack,
      confidence: prediction.confidence,
      severity: prediction.severity,
      status: 'completed',
    };

    // Add video-specific fields if video
    if (isVideo && prediction.type === 'video') {
      inspectionData.videoDuration = prediction.video_duration;
      inspectionData.framesAnalyzed = prediction.frames_analyzed;
      inspectionData.crackFramesDetected = prediction.crack_frames_detected;
      inspectionData.frameDetails = prediction.frame_details;
    }

    // Save to database
    await fetch('http://localhost:3000/api/inspections', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${request.headers.get('authorization')?.split(' ')[1]}`
      },
      body: JSON.stringify(inspectionData),
    });

    // Build response message
    let message: string;
    if (prediction.hasCrack) {
      const severityEmoji: Record<string, string> = {
        'critical': '🔴',
        'high': '🟠',
        'medium': '🟡',
        'low': '🟢'
      };
      const emoji = severityEmoji[prediction.severity] || '⚠️';
      
      message = `${emoji} Crack detected! Severity: ${prediction.severity.toUpperCase()} (${(prediction.confidence * 100).toFixed(1)}% confidence)`;
    } else {
      message = `✅ No crack detected (${(prediction.confidence * 100).toFixed(1)}% confidence)`;
    }

    // Add video info to message if applicable
    if (isVideo && prediction.type === 'video') {
      message += ` | Analyzed ${prediction.frames_analyzed} frames over ${prediction.video_duration}s`;
      if (prediction.crack_frames_detected > 0) {
        message += ` | Crack found in ${prediction.crack_frames_detected} frame(s)`;
      }
    }

    return NextResponse.json({
      success: true,
      filename: file.name,
      fileType: isVideo ? 'video' : 'image',
      location,
      ...prediction,
      message
    });

  } catch (error: any) {
    console.error('❌ Error:', error);
    return NextResponse.json(
      { error: 'Analysis failed: ' + error.message },
      { status: 500 }
    );
  }
}