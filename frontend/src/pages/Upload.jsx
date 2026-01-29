import VideoUpload from '../components/Video/VideoUpload'

const Upload = () => {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Upload Video</h1>
        <p className="text-gray-600">
          Upload your video for sensitivity analysis and processing
        </p>
      </div>

      <div className="bg-white rounded-lg shadow p-6">
        <div className="mb-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-2">
            Upload Guidelines
          </h2>
          <ul className="space-y-2 text-gray-600">
            <li className="flex items-center">
              <div className="w-2 h-2 bg-primary-500 rounded-full mr-2"></div>
              Maximum file size: 2GB
            </li>
            <li className="flex items-center">
              <div className="w-2 h-2 bg-primary-500 rounded-full mr-2"></div>
              Supported formats: MP4, MOV, AVI, MKV
            </li>
            <li className="flex items-center">
              <div className="w-2 h-2 bg-primary-500 rounded-full mr-2"></div>
              Videos will be analyzed for sensitive content
            </li>
            <li className="flex items-center">
              <div className="w-2 h-2 bg-primary-500 rounded-full mr-2"></div>
              Processing progress shown in real-time
            </li>
          </ul>
        </div>

        <VideoUpload />
      </div>
    </div>
  )
}

export default Upload