import { useParams } from 'react-router-dom'
import VideoPlayer from '../components/Video/VideoPlayer'
import VideoList from '../components/Video/VideoList'

const Stream = () => {
  const { videoId } = useParams()

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Video Streaming</h1>
        <p className="text-gray-600">Watch your processed videos</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <div className="bg-white rounded-lg shadow p-6">
            <VideoPlayer videoId={videoId} />
          </div>
        </div>
        
        <div className="space-y-6">
          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">
              Video Details
            </h3>
            <div className="space-y-3">
              <div>
                <label className="text-sm text-gray-500">Title</label>
                <p className="font-medium">Sample Video Title</p>
              </div>
              <div>
                <label className="text-sm text-gray-500">Status</label>
                <p className="font-medium text-green-600">Safe</p>
              </div>
              <div>
                <label className="text-sm text-gray-500">Uploaded</label>
                <p className="font-medium">2 days ago</p>
              </div>
              <div>
                <label className="text-sm text-gray-500">Sensitivity Score</label>
                <p className="font-medium">15%</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">
              More Videos
            </h3>
            <VideoList filter="safe" />
          </div>
        </div>
      </div>
    </div>
  )
}

export default Stream