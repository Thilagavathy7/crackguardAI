import mongoose from 'mongoose';

const FrameDetailSchema = new mongoose.Schema({
  timestamp: {
    type: Number,
    required: true,
  },
  hasCrack: {
    type: Boolean,
    required: true,
  },
  confidence: {
    type: Number,
    required: true,
  },
  severity: {
    type: String,
    enum: ['none', 'low', 'medium', 'high', 'critical'],
    required: true,
  },
}, { _id: false });

const InspectionSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  location: {
    type: String,
    required: true,
  },
  // Changed from imageUrl to fileUrl for generic support
  fileUrl: {
    type: String,
    required: true,
  },
  // Keep imageUrl for backward compatibility (optional)
  imageUrl: {
    type: String,
  },
  fileType: {
    type: String,
    enum: ['image', 'video'],
    default: 'image',
  },
  hasCrack: {
    type: Boolean,
    required: true,
  },
  confidence: {
    type: Number,
    required: true,
  },
  // FIXED: Added 'none' to enum for when no crack is detected
  severity: {
    type: String,
    enum: ['none', 'low', 'medium', 'high', 'critical'],
    required: true,
  },
  status: {
    type: String,
    enum: ['pending', 'completed', 'failed'],
    default: 'completed',
  },
  notes: {
    type: String,
  },
  // Video-specific fields
  videoDuration: {
    type: Number, // in seconds
    default: null,
  },
  framesAnalyzed: {
    type: Number,
    default: 1, // 1 for images
  },
  crackFramesDetected: {
    type: Number,
    default: 0,
  },
  frameDetails: {
    type: [FrameDetailSchema],
    default: [],
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
  updatedAt: {
    type: Date,
    default: Date.now,
  },
});

export default mongoose.models.Inspection || mongoose.model('Inspection', InspectionSchema);