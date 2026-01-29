 import { useState, useCallback } from 'react'
import { useDropzone } from 'react-dropzone'
import { HiUpload, HiCheckCircle, HiXCircle } from 'react-icons/hi'
import { useVideo } from '../../context/VideoContext'
import ProgressBar from '../Common/ProgressBar'

const VideoUpload = () => {
  const [uploading, setUploading] = useState(false)
  const [uploadedFile, setUploadedFile] = useState(null)
  const [uploadResult, setUploadResult] = useState(null)
  const [error, setError] = useState('')
  const { uploadProgress, uploadVideo } = useVideo()

  const onDrop = useCallback(async (acceptedFiles, rejectedFiles) => {
    if (rejectedFiles.length > 0) {
      setError('Invalid file type or size. Please upload a video file (max 2GB)')
      return
    }

    const file = acceptedFiles[0]
    if (!file) return

    setUploading(true)
    setUploadedFile(file)
    setError('')
    setUploadResult(null)

    const result = await uploadVideo(file, (progress) => {
      console.log('Upload progress:', progress)
    })

    setUploading(false)
    
    if (result.success) {
      setUploadResult({
        success: true,
        video: result.data,
        message: 'Video uploaded successfully! Processing has started.'
      })
    } else {
      setUploadResult({
        success: false,
        message: result.error
      })
    }
  }, [uploadVideo])

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'video/*': ['.mp4', '.mov', '.avi', '.mkv', '.webm', '.flv', '.wmv']
    },
    maxFiles: 1,
    maxSize: 2 * 1024 * 1024 * 1024, // 2GB
    disabled: uploading
  })

  const handleReset = () => {
    setUploading(false)
    setUploadedFile(null)
    setUploadResult(null)
    setError('')
  }

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      {/* Upload Zone */}
      <div
        {...getRootProps()}
        className={`border-2 border-dashed rounded-xl p-12 text-center cursor-pointer transition-all ${
          isDragActive
            ? 'border-primary-500 bg-primary-50 scale-[1.02]'
            : uploading
            ? 'border-gray-300 bg-gray-50 opacity-50 cursor-not-allowed'
            : 'border-gray-300 hover:border-primary-400 hover:bg-gray-50'
        }`}
      >
        <input {...getInputProps()} />
        <div className="space-y-4">
          <HiUpload className="mx-auto h-16 w-16 text-gray-400" />
          <div>
            <p className="text-lg font-medium text-gray-700">
              {isDragActive
                ? 'Drop the video here...'
                : uploading
                ? 'Uploading...'
                : 'Drag & drop a video file here'}
            </p>
            <p className="mt-2 text-sm text-gray-500">
              or click to browse files
            </p>
          </div>
          <div className="text-xs text-gray-400">
            Supports MP4, MOV, AVI, MKV, WEBM, FLV, WMV • Max 2GB
          </div>
        </div>
      </div>

      {/* Upload Progress */}
      {uploading && uploadedFile && (
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center">
              <div className="w-10 h-10 bg-primary-100 rounded-lg flex items-center justify-center mr-3">
                <span className="text-primary-600 font-semibold">
                  {uploadedFile.name.charAt(0).toUpperCase()}
                </span>
              </div>
              <div>
                <h4 className="font-medium text-gray-900 truncate max-w-xs">
                  {uploadedFile.name}
                </h4>
                <p className="text-sm text-gray-500">
                  {(uploadedFile.size / 1024 / 1024).toFixed(2)} MB
                </p>
              </div>
            </div>
            <span className="text-sm font-medium text-primary-600">
              {uploadProgress[uploadedFile.name] || 0}%
            </span>
          </div>
          <ProgressBar
            progress={uploadProgress[uploadedFile.name] || 0}
            label="Uploading to server..."
          />
          <p className="mt-3 text-sm text-gray-500">
            Video will be processed for sensitivity analysis after upload
          </p>
        </div>
      )}

      {/* Upload Result */}
      {!uploading && uploadResult && (
        <div className={`rounded-xl p-6 ${
          uploadResult.success
            ? 'bg-green-50 border border-green-200'
            : 'bg-red-50 border border-red-200'
        }`}>
          <div className="flex items-start">
            {uploadResult.success ? (
              <HiCheckCircle className="h-6 w-6 text-green-500 mt-1 mr-3 flex-shrink-0" />
            ) : (
              <HiXCircle className="h-6 w-6 text-red-500 mt-1 mr-3 flex-shrink-0" />
            )}
            <div className="flex-1">
              <h3 className={`font-medium ${
                uploadResult.success ? 'text-green-800' : 'text-red-800'
              }`}>
                {uploadResult.success ? 'Upload Successful!' : 'Upload Failed'}
              </h3>
              <p className={`mt-1 text-sm ${
                uploadResult.success ? 'text-green-600' : 'text-red-600'
              }`}>
                {uploadResult.message}
              </p>
              
              {uploadResult.success && uploadResult.video && (
                <div className="mt-4 p-3 bg-white rounded-lg border">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium text-gray-900">
                        Video ID: {uploadResult.video._id}
                      </p>
                      <p className="text-sm text-gray-500 mt-1">
                        Processing will start automatically. You'll see real-time updates.
                      </p>
                    </div>
                    <div className="text-sm text-gray-500">
                      Status: <span className="text-blue-600">Queued</span>
                    </div>
                  </div>
                </div>
              )}
              
              <div className="mt-4 flex space-x-3">
                {uploadResult.success ? (
                  <>
                    <button
                      onClick={handleReset}
                      className="px-4 py-2 bg-white border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
                    >
                      Upload Another
                    </button>
                    <button
                      onClick={() => window.location.href = '/dashboard'}
                      className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors"
                    >
                      Go to Dashboard
                    </button>
                  </>
                ) : (
                  <button
                    onClick={handleReset}
                    className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors"
                  >
                    Try Again
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Processing Tips */}
      {!uploading && !uploadResult && (
        <div className="bg-blue-50 border border-blue-200 rounded-xl p-6">
          <h4 className="font-medium text-blue-800 mb-2">
            🎬 Video Processing Information
          </h4>
          <ul className="space-y-2 text-sm text-blue-600">
            <li className="flex items-start">
              <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 mr-2 flex-shrink-0"></div>
              <span>Videos are processed for sensitivity analysis (70% safe probability)</span>
            </li>
            <li className="flex items-start">
              <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 mr-2 flex-shrink-0"></div>
              <span>Real-time progress updates via WebSocket</span>
            </li>
            <li className="flex items-start">
              <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 mr-2 flex-shrink-0"></div>
              <span>Processing includes: Metadata extraction → Content analysis → Classification</span>
            </li>
            <li className="flex items-start">
              <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 mr-2 flex-shrink-0"></div>
              <span>Streaming available immediately after processing completes</span>
            </li>
          </ul>
        </div>
      )}

      {/* Error Display */}
      {error && (
        <div className="bg-red-50 border border-red-200 rounded-xl p-4">
          <div className="flex">
            <HiXCircle className="h-5 w-5 text-red-400 mr-2 flex-shrink-0" />
            <p className="text-sm text-red-600">{error}</p>
          </div>
        </div>
      )}
    </div>
  )
}

export default VideoUpload