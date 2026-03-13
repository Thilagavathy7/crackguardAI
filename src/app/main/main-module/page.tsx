'use client';

import { useState, useEffect, useCallback } from 'react';
import { useDropzone } from 'react-dropzone';
import { 
  Upload, 
  X, 
  Loader2, 
  AlertTriangle, 
  CheckCircle, 
  Trash2, 
  Edit2, 
  Save,
  Camera,
  Video,
  FileImage,
  Film
} from 'lucide-react';

interface Inspection {
  _id: string;
  location: string;
  hasCrack: boolean;
  confidence: number;
  severity: string;
  createdAt: string;
  notes?: string;
  fileType?: string;
  videoDuration?: number;
  framesAnalyzed?: number;
  crackFramesDetected?: number;
}

interface AnalysisResult {
  hasCrack: boolean;
  confidence: number;
  severity: string;
  location: string;
  filename: string;
  fileType?: string;
  videoDuration?: number;
  framesAnalyzed?: number;
  crackFramesDetected?: number;
  frameDetails?: any[];
  message?: string;
  validation_failed?: boolean;  // ADDED
  error?: string;               // ADDED
}

export default function MainModulePage() {
  const [files, setFiles] = useState<File[]>([]);
  const [uploading, setUploading] = useState(false);
  const [location, setLocation] = useState('');
  const [inspections, setInspections] = useState<Inspection[]>([]);
  const [loading, setLoading] = useState(true);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editNotes, setEditNotes] = useState('');
  const [latestResult, setLatestResult] = useState<AnalysisResult | null>(null);

  useEffect(() => {
    fetchInspections();
  }, []);

  const fetchInspections = async () => {
    try {
      const token = localStorage.getItem('token');
      const res = await fetch('/api/inspections', {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (res.ok) {
        const data = await res.json();
        setInspections(data);
      }
    } catch (error) {
      console.error('Failed to fetch:', error);
    } finally {
      setLoading(false);
    }
  };

  const onDrop = useCallback((acceptedFiles: File[]) => {
    setFiles(prev => [...prev, ...acceptedFiles]);
  }, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'image/*': ['.jpeg', '.jpg', '.png', '.webp', '.gif'],
      'video/*': ['.mp4', '.avi', '.mov', '.mkv', '.webm']
    },
    maxSize: 104857600,
  });

  const removeFile = (index: number) => {
    setFiles(prev => prev.filter((_, i) => i !== index));
  };

  const isVideoFile = (filename: string) => {
    const videoExtensions = ['.mp4', '.avi', '.mov', '.mkv', '.webm', '.flv', '.wmv'];
    return videoExtensions.some(ext => filename.toLowerCase().endsWith(ext));
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'critical': return 'text-red-600 bg-red-100';
      case 'high': return 'text-orange-600 bg-orange-100';
      case 'medium': return 'text-yellow-600 bg-yellow-100';
      case 'low': return 'text-blue-600 bg-blue-100';
      case 'none': return 'text-green-600 bg-green-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  const getSeverityEmoji = (severity: string) => {
    switch (severity) {
      case 'critical': return '🔴';
      case 'high': return '🟠';
      case 'medium': return '🟡';
      case 'low': return '🟢';
      case 'none': return '✅';
      default: return '⚪';
    }
  };

  const handleAnalyze = async () => {
    if (files.length === 0 || !location) {
      alert('Please select files and enter location');
      return;
    }
    
    setUploading(true);
    setLatestResult(null);
    const token = localStorage.getItem('token');

    for (const file of files) {
      const formData = new FormData();
      formData.append('file', file);
      formData.append('location', location);

      try {
        const res = await fetch('/api/predict', {
          method: 'POST',
          headers: {
            'Authorization': `Bearer ${token}`,
          },
          body: formData,
        });

        const prediction = await res.json();

        if (!res.ok) {
          throw new Error(prediction.error || 'Analysis failed');
        }

        // Show result immediately with validation fields
        setLatestResult({
          hasCrack: prediction.hasCrack,
          confidence: prediction.confidence,
          severity: prediction.severity,
          location: location,
          filename: file.name,
          fileType: prediction.fileType || (isVideoFile(file.name) ? 'video' : 'image'),
          videoDuration: prediction.video_duration,
          framesAnalyzed: prediction.frames_analyzed,
          crackFramesDetected: prediction.crack_frames_detected,
          frameDetails: prediction.frame_details,
          message: prediction.message,
          validation_failed: prediction.validation_failed || false,  // ADDED
          error: prediction.error  // ADDED
        });

      } catch (error: any) {
        console.error('Analysis failed:', error);
        alert('Failed to analyze ' + file.name + ': ' + error.message);
      }
    }

    setFiles([]);
    setLocation('');
    setUploading(false);
    fetchInspections();
  };

  const handleUpdate = async (id: string) => {
    try {
      const token = localStorage.getItem('token');
      const res = await fetch('/api/inspections', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify({ id, notes: editNotes }),
      });

      if (res.ok) {
        setEditingId(null);
        fetchInspections();
      }
    } catch (error) {
      console.error('Update failed:', error);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this record?')) return;
    
    try {
      const token = localStorage.getItem('token');
      await fetch(`/api/inspections?id=${id}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` },
      });
      fetchInspections();
    } catch (error) {
      console.error('Delete failed:', error);
    }
  };

  return (
    <div className="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Crack Detection Module</h1>
        <p className="mt-2 text-gray-600">Upload images or videos to detect structural cracks</p>
      </div>

      {/* Upload Section */}
      <div className="bg-white rounded-xl shadow-md p-6 mb-8">
        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Inspection Location
          </label>
          <input
            type="text"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            placeholder="e.g., Building A - North Wing"
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"
          />
        </div>

        <div
          {...getRootProps()}
          className={`border-2 border-dashed rounded-lg p-8 text-center cursor-pointer transition-colors
            ${isDragActive ? 'border-blue-500 bg-blue-50' : 'border-gray-300 hover:border-gray-400'}`}
        >
          <input {...getInputProps()} />
          <div className="flex justify-center space-x-4 mb-4">
            <FileImage className="h-10 w-10 text-blue-500" />
            <Video className="h-10 w-10 text-purple-500" />
          </div>
          <p className="text-lg font-medium text-gray-900">
            {isDragActive ? 'Drop files here' : 'Drag & drop or click to upload'}
          </p>
          <p className="mt-2 text-sm text-gray-500">
            Images: JPEG, PNG, WebP | Videos: MP4, MOV, AVI (Max 100MB)
          </p>
        </div>

        {files.length > 0 && (
          <div className="mt-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-medium text-gray-900">Selected Files ({files.length})</h3>
              <button
                onClick={() => setFiles([])}
                className="text-sm text-red-600 hover:text-red-800"
              >
                Clear all
              </button>
            </div>
            <div className="grid grid-cols-4 gap-4 mb-6">
              {files.map((file, idx) => (
                <div key={idx} className="relative group">
                  {isVideoFile(file.name) ? (
                    <div className="h-24 w-full bg-gray-100 rounded-lg flex items-center justify-center">
                      <Film className="h-8 w-8 text-gray-400" />
                      <span className="absolute bottom-1 left-1 text-xs bg-black text-white px-1 rounded">
                        VIDEO
                      </span>
                    </div>
                  ) : (
                    <img
                      src={URL.createObjectURL(file)}
                      alt={file.name}
                      className="h-24 w-full object-cover rounded-lg"
                    />
                  )}
                  <p className="text-xs text-gray-500 mt-1 truncate">{file.name}</p>
                  <button
                    onClick={() => removeFile(idx)}
                    className="absolute top-1 right-1 p-1 bg-red-500 text-white rounded-full opacity-0 group-hover:opacity-100"
                  >
                    <X className="h-3 w-3" />
                  </button>
                </div>
              ))}
            </div>
            <button
              onClick={handleAnalyze}
              disabled={uploading || !location}
              className="w-full py-3 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 disabled:opacity-50 flex items-center justify-center"
            >
              {uploading ? (
                <>
                  <Loader2 className="animate-spin mr-2 h-5 w-5" />
                  Analyzing with CNN...
                </>
              ) : (
                <>
                  <Upload className="mr-2 h-5 w-5" />
                  Analyze {files.some(f => isVideoFile(f.name)) ? 'Files' : 'Images'}
                </>
              )}
            </button>
          </div>
        )}
      </div>

      {/* VALIDATION ERROR - Invalid Image */}
      {latestResult?.validation_failed && (
        <div className="bg-yellow-50 border-2 border-yellow-400 rounded-xl p-6 mb-8">
          <div className="flex items-start space-x-4">
            <div className="p-3 rounded-full bg-yellow-100">
              <AlertTriangle className="h-8 w-8 text-yellow-600" />
            </div>
            <div className="flex-1">
              <h2 className="text-2xl font-bold text-yellow-800 mb-2">
                ⚠️ Invalid Image
              </h2>
              <p className="text-yellow-700 text-lg mb-2">
                {latestResult.error}
              </p>
              <p className="text-sm text-yellow-600">
                Please upload images of concrete surfaces, building walls, or construction sites only.
              </p>
              <div className="mt-4 p-3 bg-white/50 rounded-lg">
                <p className="text-sm font-semibold text-yellow-800 mb-1">Accepted images:</p>
                <ul className="text-sm text-yellow-700 list-disc list-inside">
                  <li>Concrete walls and floors</li>
                  <li>Building exteriors</li>
                  <li>Construction site surfaces</li>
                  <li>Pavement and roads</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ANALYSIS RESULT - Valid Image */}
      {latestResult && !latestResult.validation_failed && (
        <div className={`rounded-xl p-6 mb-8 border-2 ${
          latestResult.hasCrack 
            ? 'bg-red-50 border-red-200' 
            : 'bg-green-50 border-green-200'
        }`}>
          <div className="flex items-start space-x-4">
            <div className={`p-3 rounded-full ${
              latestResult.hasCrack ? 'bg-red-100' : 'bg-green-100'
            }`}>
              {latestResult.hasCrack ? (
                <AlertTriangle className="h-8 w-8 text-red-600" />
              ) : (
                <CheckCircle className="h-8 w-8 text-green-600" />
              )}
            </div>
            <div className="flex-1">
              <h2 className={`text-2xl font-bold ${
                latestResult.hasCrack ? 'text-red-800' : 'text-green-800'
              }`}>
                {latestResult.hasCrack ? '⚠️ CRACK DETECTED' : '✅ NO CRACK DETECTED'}
              </h2>
              
              {/* File Type Badge */}
              <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium mt-2 ${
                latestResult.fileType === 'video' 
                  ? 'bg-purple-100 text-purple-800' 
                  : 'bg-blue-100 text-blue-800'
              }`}>
                {latestResult.fileType === 'video' ? (
                  <><Video className="mr-1 h-3 w-3" /> VIDEO</>
                ) : (
                  <><FileImage className="mr-1 h-3 w-3" /> IMAGE</>
                )}
              </span>

              <p className="text-gray-600 mt-2">
                Confidence: {(latestResult.confidence * 100).toFixed(1)}%
              </p>

              {/* Severity display */}
              <p className="text-sm text-gray-600 mt-2">
                Severity: {' '}
                <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-semibold ${
                  getSeverityColor(latestResult.severity)
                }`}>
                  {getSeverityEmoji(latestResult.severity)} {latestResult.severity.toUpperCase()}
                </span>
              </p>

              {/* Video-specific info */}
              {latestResult.fileType === 'video' && (
                <div className="mt-3 p-3 bg-white/50 rounded-lg">
                  <p className="text-sm text-gray-600">
                    <Film className="inline h-4 w-4 mr-1" />
                    Duration: {latestResult.videoDuration}s | 
                    Frames Analyzed: {latestResult.framesAnalyzed}
                  </p>
                  {latestResult.crackFramesDetected && latestResult.crackFramesDetected > 0 && (
                    <p className="text-sm text-red-600 mt-1">
                      ⚠️ Crack detected in {latestResult.crackFramesDetected} frame(s)
                    </p>
                  )}
                </div>
              )}

              <p className="text-sm text-gray-500 mt-2">
                Location: {latestResult.location}
              </p>
              
              {latestResult.message && (
                <p className="text-sm text-gray-600 mt-2 italic">
                  {latestResult.message}
                </p>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Inspection Records Table */}
      <div className="bg-white rounded-xl shadow-md overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-200">
          <h2 className="text-lg font-semibold text-gray-900">Inspection Records</h2>
        </div>
        
        {loading ? (
          <div className="p-8 text-center">
            <Loader2 className="animate-spin mx-auto h-8 w-8 text-blue-600" />
          </div>
        ) : (
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Date</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Location</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Type</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Severity</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Notes</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {inspections.map((inspection) => (
                <tr key={inspection._id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {new Date(inspection.createdAt).toLocaleDateString()}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {inspection.location}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {inspection.fileType === 'video' ? (
                      <span className="inline-flex items-center text-purple-600">
                        <Video className="mr-1 h-4 w-4" /> Video
                      </span>
                    ) : (
                      <span className="inline-flex items-center text-blue-600">
                        <FileImage className="mr-1 h-4 w-4" /> Image
                      </span>
                    )}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    {inspection.hasCrack ? (
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-red-100 text-red-800">
                        <AlertTriangle className="mr-1 h-3 w-3" />
                        Crack Found
                      </span>
                    ) : (
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                        <CheckCircle className="mr-1 h-3 w-3" />
                        Clear
                      </span>
                    )}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-semibold ${
                      getSeverityColor(inspection.severity)
                    }`}>
                      {getSeverityEmoji(inspection.severity)} {inspection.severity.toUpperCase()}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-500">
                    {editingId === inspection._id ? (
                      <input
                        type="text"
                        value={editNotes}
                        onChange={(e) => setEditNotes(e.target.value)}
                        className="w-full px-2 py-1 border rounded"
                        placeholder="Add notes..."
                      />
                    ) : (
                      inspection.notes || '-'
                    )}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                    {editingId === inspection._id ? (
                      <button
                        onClick={() => handleUpdate(inspection._id)}
                        className="text-green-600 hover:text-green-900 mr-3"
                      >
                        <Save className="h-4 w-4" />
                      </button>
                    ) : (
                      <button
                        onClick={() => {
                          setEditingId(inspection._id);
                          setEditNotes(inspection.notes || '');
                        }}
                        className="text-blue-600 hover:text-blue-900 mr-3"
                      >
                        <Edit2 className="h-4 w-4" />
                      </button>
                    )}
                    <button
                      onClick={() => handleDelete(inspection._id)}
                      className="text-red-600 hover:text-red-900"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}