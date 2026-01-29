 import { useEffect, useState } from 'react'
import { useVideo } from '../context/VideoContext'
import { Link } from 'react-router-dom'
import { HiVideoCamera, HiCheckCircle, HiFlag, HiClock, HiRefresh, HiUpload } from 'react-icons/hi'
import VideoItem from '../components/Video/VideoItem'
import Loader from '../components/Common/Loader'

const Dashboard = () => {
  const { videos, loading, fetchVideos, processingProgress } = useVideo()
  const [autoRefresh, setAutoRefresh] = useState(true)

  useEffect(() => {
    fetchVideos()
    
    // Auto-refresh every 10 seconds if enabled
    let interval
    if (autoRefresh) {
      interval = setInterval(fetchVideos, 10000)
    }
    
    return () => {
      if (interval) clearInterval(interval)
    }
  }, [autoRefresh, fetchVideos])

  // Calculate stats based on videos
  const stats = {
    total: videos.length,
    safe: videos.filter(v => v.sensitivity === 'safe').length,
    flagged: videos.filter(v => v.sensitivity === 'flagged').length,
    processing: videos.filter(v => 
      v.status === 'processing' || 
      Object.keys(processingProgress).includes(v._id)
    ).length,
  }

  // Get processing videos
  const processingVideos = videos.filter(video => 
    video.status === 'processing' || 
    Object.keys(processingProgress).includes(video._id)
  )

  // Get recent videos (last 6, sorted by date)
  const recentVideos = [...videos]
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
    .slice(0, 6)

  // Get safe videos for quick view
  const safeVideos = videos.filter(v => v.sensitivity === 'safe').slice(0, 3)

  const StatCard = ({ title, value, icon: Icon, color, description }) => (
    <div className="bg-white rounded-xl shadow-sm border p-6 hover:shadow-md transition-shadow">
      <div className="flex items-center">
        <div className={`p-3 rounded-xl ${color} mr-4`}>
          <Icon className="h-6 w-6 text-white" />
        </div>
        <div>
          <p className="text-sm text-gray-600">{title}</p>
          <p className="text-2xl font-bold text-gray-900 mt-1">{value}</p>
          {description && (
            <p className="text-xs text-gray-500 mt-1">{description}</p>
          )}
        </div>
      </div>
    </div>
  )

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
          <p className="text-gray-600">Monitor your video processing and streaming</p>
        </div>
        <div className="flex items-center space-x-3">
          <button
            onClick={fetchVideos}
            className="flex items-center px-4 py-2 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
          >
            <HiRefresh className="h-4 w-4 mr-2" />
            Refresh
          </button>
          <div className="flex items-center">
            <label className="flex items-center cursor-pointer">
              <div className="relative">
                <input
                  type="checkbox"
                  className="sr-only"
                  checked={autoRefresh}
                  onChange={(e) => setAutoRefresh(e.target.checked)}
                />
                <div className={`block w-10 h-6 rounded-full transition-colors ${
                  autoRefresh ? 'bg-primary-600' : 'bg-gray-300'
                }`}></div>
                <div className={`absolute left-1 top-1 bg-white w-4 h-4 rounded-full transition-transform ${
                  autoRefresh ? 'transform translate-x-4' : ''
                }`}></div>
              </div>
              <div className="ml-3 text-sm text-gray-700">Auto-refresh</div>
            </label>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Total Videos"
          value={stats.total}
          icon={HiVideoCamera}
          color="bg-blue-500"
          description="All uploaded videos"
        />
        <StatCard
          title="Safe Videos"
          value={stats.safe}
          icon={HiCheckCircle}
          color="bg-green-500"
          description="Passed sensitivity check"
        />
        <StatCard
          title="Flagged Videos"
          value={stats.flagged}
          icon={HiFlag}
          color="bg-red-500"
          description="Requires review"
        />
        <StatCard
          title="Processing"
          value={stats.processing}
          icon={HiClock}
          color="bg-yellow-500"
          description="Real-time updates"
        />
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column - Processing Queue & Recent Videos */}
        <div className="lg:col-span-2 space-y-6">
          {/* Processing Queue */}
          {processingVideos.length > 0 && (
            <div className="bg-white rounded-xl shadow-sm border">
              <div className="p-6 border-b">
                <h2 className="text-lg font-semibold text-gray-900">
                  Processing Queue ({processingVideos.length})
                </h2>
                <p className="text-sm text-gray-500 mt-1">
                  Real-time updates via WebSocket
                </p>
              </div>
              <div className="p-6">
                <div className="space-y-4">
                  {processingVideos.map((video) => (
                    <div key={video._id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                      <div className="flex-1 min-w-0">
                        <p className="font-medium text-gray-900 truncate">
                          {video.filename || video.title || 'Untitled Video'}
                        </p>
                        <p className="text-sm text-gray-500 mt-1">
                          Started {new Date(video.createdAt).toLocaleTimeString([], { 
                            hour: '2-digit', 
                            minute: '2-digit' 
                          })}
                        </p>
                      </div>
                      <div className="text-right ml-4">
                        <div className="text-lg font-bold text-primary-600">
                          {processingProgress[video._id] || 0}%
                        </div>
                        <div className="w-32 bg-gray-200 rounded-full h-2 mt-1">
                          <div
                            className="bg-primary-500 h-2 rounded-full transition-all duration-500"
                            style={{ width: `${processingProgress[video._id] || 0}%` }}
                          ></div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Recent Videos - Using VideoItem Component */}
          <div className="bg-white rounded-xl shadow-sm border">
            <div className="p-6 border-b">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-lg font-semibold text-gray-900">
                    Recent Videos
                  </h2>
                  <p className="text-sm text-gray-500 mt-1">
                    {recentVideos.length} of {videos.length} total videos
                  </p>
                </div>
                <Link
                  to="/library"
                  className="text-primary-600 hover:text-primary-700 text-sm font-medium"
                >
                  View All →
                </Link>
              </div>
            </div>
            
            <div className="p-6">
              {loading ? (
                <div className="flex justify-center py-8">
                  <Loader />
                </div>
              ) : recentVideos.length === 0 ? (
                <div className="text-center py-12">
                  <div className="text-gray-400 mb-4">
                    <HiVideoCamera className="w-16 h-16 mx-auto" />
                  </div>
                  <p className="text-gray-500 mb-2">No videos uploaded yet</p>
                  <Link
                    to="/upload"
                    className="inline-flex items-center text-primary-600 hover:text-primary-700 font-medium"
                  >
                    <HiUpload className="w-4 h-4 mr-2" />
                    Upload your first video
                  </Link>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {recentVideos.map((video) => (
                    <VideoItem key={video._id} video={video} />
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Right Column - Sidebar */}
        <div className="space-y-6">
          {/* Quick Actions */}
          <div className="bg-white rounded-xl shadow-sm border">
            <div className="p-6 border-b">
              <h3 className="text-lg font-semibold text-gray-900">
                Quick Actions
              </h3>
            </div>
            <div className="p-6 space-y-3">
              <Link
                to="/upload"
                className="flex items-center justify-center w-full px-4 py-3 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors font-medium"
              >
                <HiUpload className="h-5 w-5 mr-2" />
                Upload New Video
              </Link>
              <Link
                to="/library?filter=safe"
                className="flex items-center justify-center w-full px-4 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors font-medium"
              >
                <HiCheckCircle className="h-5 w-5 mr-2" />
                View Safe Videos
              </Link>
              <Link
                to="/library?filter=flagged"
                className="flex items-center justify-center w-full px-4 py-3 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors font-medium"
              >
                <HiFlag className="h-5 w-5 mr-2" />
                Review Flagged
              </Link>
              <Link
                to="/library"
                className="flex items-center justify-center w-full px-4 py-3 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors font-medium"
              >
                Browse Library
              </Link>
            </div>
          </div>

          {/* Safe Videos Preview */}
          {safeVideos.length > 0 && (
            <div className="bg-white rounded-xl shadow-sm border">
              <div className="p-6 border-b">
                <h3 className="text-lg font-semibold text-gray-900">
                  Safe Videos
                </h3>
                <p className="text-sm text-gray-500 mt-1">
                  Ready to stream
                </p>
              </div>
              <div className="p-6">
                <div className="space-y-3">
                  {safeVideos.map((video) => (
                    <Link
                      key={video._id}
                      to={`/stream/${video._id}`}
                      className="flex items-center p-3 rounded-lg hover:bg-gray-50 transition-colors"
                    >
                      <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center mr-3">
                        <HiVideoCamera className="h-5 w-5 text-green-600" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="font-medium text-gray-900 truncate">
                          {video.title || video.filename || 'Untitled Video'}
                        </p>
                        <p className="text-xs text-gray-500 mt-1">
                          {video.duration ? `${Math.round(video.duration)}s` : 'Ready'}
                        </p>
                      </div>
                    </Link>
                  ))}
                </div>
                {stats.safe > 3 && (
                  <Link
                    to="/library?filter=safe"
                    className="block mt-4 text-center text-primary-600 hover:text-primary-700 text-sm font-medium"
                  >
                    View all {stats.safe} safe videos →
                  </Link>
                )}
              </div>
            </div>
          )}

          {/* System Status */}
          <div className="bg-white rounded-xl shadow-sm border">
            <div className="p-6 border-b">
              <h3 className="text-lg font-semibold text-gray-900">
                System Status
              </h3>
            </div>
            <div className="p-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-gray-700">WebSocket Connection</span>
                  <span className="flex items-center">
                    <div className="w-2 h-2 bg-green-500 rounded-full mr-2"></div>
                    <span className="text-green-600 font-medium">Connected</span>
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-700">Video Processing</span>
                  <span className={`font-medium ${
                    stats.processing > 0 ? 'text-yellow-600' : 'text-green-600'
                  }`}>
                    {stats.processing > 0 ? `${stats.processing} active` : 'Idle'}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-700">API Status</span>
                  <span className="text-green-600 font-medium">Online</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-700">Storage</span>
                  <span className="text-gray-900 font-medium">
                    {videos.length} videos
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Processing Pipeline Info */}
          <div className="bg-blue-50 border border-blue-200 rounded-xl p-6">
            <h4 className="font-medium text-blue-800 mb-3">
              🎬 Processing Pipeline
            </h4>
            <div className="space-y-3">
              <div className="flex items-start">
                <div className="w-6 h-6 bg-blue-100 border border-blue-300 rounded-full flex items-center justify-center mr-3 flex-shrink-0">
                  <span className="text-blue-600 text-xs font-bold">1</span>
                </div>
                <div>
                  <p className="text-sm font-medium text-blue-800">Upload & Validate</p>
                  <p className="text-xs text-blue-600 mt-1">File type, size verification</p>
                </div>
              </div>
              <div className="flex items-start">
                <div className="w-6 h-6 bg-blue-100 border border-blue-300 rounded-full flex items-center justify-center mr-3 flex-shrink-0">
                  <span className="text-blue-600 text-xs font-bold">2</span>
                </div>
                <div>
                  <p className="text-sm font-medium text-blue-800">Extract Metadata</p>
                  <p className="text-xs text-blue-600 mt-1">Duration, resolution, codec</p>
                </div>
              </div>
              <div className="flex items-start">
                <div className="w-6 h-6 bg-blue-100 border border-blue-300 rounded-full flex items-center justify-center mr-3 flex-shrink-0">
                  <span className="text-blue-600 text-xs font-bold">3</span>
                </div>
                <div>
                  <p className="text-sm font-medium text-blue-800">Sensitivity Analysis</p>
                  <p className="text-xs text-blue-600 mt-1">70% safe probability</p>
                </div>
              </div>
              <div className="flex items-start">
                <div className="w-6 h-6 bg-blue-100 border border-blue-300 rounded-full flex items-center justify-center mr-3 flex-shrink-0">
                  <span className="text-blue-600 text-xs font-bold">4</span>
                </div>
                <div>
                  <p className="text-sm font-medium text-blue-800">Streaming Ready</p>
                  <p className="text-xs text-blue-600 mt-1">HTTP range requests</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Additional Stats Row */}
      {videos.length > 0 && (
        <div className="bg-white rounded-xl shadow-sm border p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">
            Video Statistics
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="text-3xl font-bold text-blue-600">{stats.total}</div>
              <div className="text-sm text-gray-600 mt-1">Total Videos</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-green-600">
                {stats.total > 0 ? Math.round((stats.safe / stats.total) * 100) : 0}%
              </div>
              <div className="text-sm text-gray-600 mt-1">Safe Rate</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-yellow-600">
                {videos.filter(v => v.status === 'processed').length}
              </div>
              <div className="text-sm text-gray-600 mt-1">Ready to Stream</div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default Dashboard