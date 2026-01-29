// import { useEffect, useRef, useState } from 'react'
// import { useParams, useNavigate } from 'react-router-dom'
// import { videoService } from '../../services/video'
// import { useAuth } from '../../context/AuthContext'
// import Loader from '../Common/Loader'
// import { HiPlay, HiPause, HiVolumeUp, HiVolumeOff } from 'react-icons/hi'


// const VideoPlayer = ({ videoId }) => {
//   const videoRef = useRef(null)
//   const [videoUrl, setVideoUrl] = useState('')
//   const [loading, setLoading] = useState(true)
//   const [error, setError] = useState('')
//   const [videoInfo, setVideoInfo] = useState(null)

//   useEffect(() => {
//     const loadVideo = async () => {
//       try {
//         setLoading(true)
        
//         // Get video stream
//         const response = await videoService.streamVideo(videoId)
//         const url = URL.createObjectURL(response.data)
//         setVideoUrl(url)
        
//         // Get video metadata
//         const infoResponse = await videoService.getVideoById(videoId)
//         setVideoInfo(infoResponse.data.video || infoResponse.data)
        
//       } catch (err) {
//         setError('Failed to load video')
//         console.error('Error loading video:', err)
//       } finally {
//         setLoading(false)
//       }
//     }

//     if (videoId) {
//       loadVideo()
//     }

//     return () => {
//       if (videoUrl) {
//         URL.revokeObjectURL(videoUrl)
//       }
//     }
//   }, [videoId])

//   const handleTimeUpdate = () => {
//     // You can implement time tracking or other features here
//     if (videoRef.current) {
//       const currentTime = videoRef.current.currentTime
//       const duration = videoRef.current.duration
      
//       // Save watch progress to localStorage
//       if (videoId && duration) {
//         localStorage.setItem(`video_${videoId}_progress`, currentTime)
//       }
//     }
//   }

//   const handleSeek = (time) => {
//     if (videoRef.current) {
//       videoRef.current.currentTime = time
//     }
//   }

//   if (loading) {
//     return (
//       <div className="flex items-center justify-center h-96 bg-gray-900 rounded-lg">
//         <Loader size="lg" />
//         <span className="ml-3 text-white">Loading video...</span>
//       </div>
//     )
//   }

//   if (error) {
//     return (
//       <div className="flex flex-col items-center justify-center h-96 bg-gray-900 rounded-lg">
//         <div className="text-red-500 text-lg mb-2">{error}</div>
//         <button 
//           onClick={() => window.location.reload()}
//           className="px-4 py-2 bg-primary-600 text-white rounded hover:bg-primary-700"
//         >
//           Retry
//         </button>
//       </div>
//     )
//   }

//   return (
//     <div className="bg-gray-900 rounded-lg overflow-hidden">
//       <video
//         ref={videoRef}
//         className="w-full h-auto max-h-screen"
//         controls
//         controlsList="nodownload"
//         autoPlay
//         playsInline
//         onTimeUpdate={handleTimeUpdate}
//       >
//         <source src={videoUrl} type="video/mp4" />
//         Your browser does not support the video tag.
//       </video>
      
//       {/* Video Info Overlay */}
//       {videoInfo && (
//         <div className="p-4 bg-gray-800 text-white">
//           <div className="flex flex-wrap justify-between items-center mb-2">
//             <h3 className="text-lg font-semibold truncate">
//               {videoInfo.title || 'Untitled Video'}
//             </h3>
//             <div className="flex items-center space-x-4">
//               {videoInfo.duration && (
//                 <span className="text-sm text-gray-300">
//                   Duration: {Math.round(videoInfo.duration)}s
//                 </span>
//               )}
//               {videoInfo.resolution && (
//                 <span className="text-sm text-gray-300">
//                   {videoInfo.resolution}
//                 </span>
//               )}
//             </div>
//           </div>
          
//           {/* Sensitivity Status */}
//           {videoInfo.sensitivity && (
//             <div className="mb-3">
//               <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
//                 videoInfo.sensitivity === 'safe' 
//                   ? 'bg-green-100 text-green-800' 
//                   : 'bg-red-100 text-red-800'
//               }`}>
//                 {videoInfo.sensitivity === 'safe' ? '✅ Safe' : '⚠️ Flagged'}
//               </span>
//             </div>
//           )}
          
//           {/* Controls */}
//           <div className="flex justify-between items-center">
//             <div className="flex space-x-4">
//               <button 
//                 onClick={() => videoRef.current?.play()}
//                 className="hover:text-primary-400 transition-colors"
//               >
//                 ▶️ Play
//               </button>
//               <button 
//                 onClick={() => videoRef.current?.pause()}
//                 className="hover:text-primary-400 transition-colors"
//               >
//                 ⏸️ Pause
//               </button>
//               <button 
//                 onClick={() => videoRef.current?.requestFullscreen()}
//                 className="hover:text-primary-400 transition-colors"
//               >
//                 ⛶ Fullscreen
//               </button>
//             </div>
//             <div className="text-sm text-gray-400">
//               Streaming via HTTP Range Requests
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   )
// }

// export default VideoPlayer
// -----------------------------------------------------

 
//  import { useEffect, useRef, useState } from 'react'
// import { useParams, useNavigate } from 'react-router-dom'
// import { useAuth } from '../../context/AuthContext'
// import Loader from '../Common/Loader'
// import { HiPlay, HiPause, HiVolumeUp, HiVolumeOff, HiArrowLeft } from 'react-icons/hi'

//  import { useEffect, useRef, useState } from 'react'
// import { useParams, useNavigate } from 'react-router-dom'
// import { useAuth } from '../../context/AuthContext'
// import { videoService } from '../../services/video'
// import Loader from '../Common/Loader'
// import { HiPlay, HiPause, HiVolumeUp, HiVolumeOff, HiArrowLeft } from 'react-icons/hi'

import { useEffect, useRef, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import { videoService } from '../../services/video'
import Loader from '../Common/Loader'
import { HiPlay, HiPause, HiVolumeUp, HiVolumeOff, HiArrowLeft, HiFlag, HiCheckCircle } from 'react-icons/hi'

const VideoPlayer = () => {
  const { videoId } = useParams()
  const navigate = useNavigate()
  const { user, token } = useAuth()
  
  const videoRef = useRef(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [videoInfo, setVideoInfo] = useState(null)
  const [isPlaying, setIsPlaying] = useState(false)
  const [volume, setVolume] = useState(1)
  const [muted, setMuted] = useState(false)

  useEffect(() => {
    const loadVideoData = async () => {
      if (!videoId || !user || !token) {
        setError('Authentication required. Please login again.')
        setLoading(false)
        setTimeout(() => navigate('/login'), 2000)
        return
      }

      try {
        setLoading(true)
        setError('')
        
        // Get video info
        const response = await videoService.getVideoById(videoId)
        
        if (response.data?.video) {
          setVideoInfo(response.data.video)
          
          // Check if video is ready for streaming
          if (response.data.video.status !== 'processed') {
            setError('Video is still processing. Please check back later.')
          }
        } else {
          setError('Video not found')
        }
        
      } catch (err) {
        console.error('Error loading video data:', err)
        if (err.response?.status === 401) {
          setError('Session expired. Please login again.')
          setTimeout(() => navigate('/login'), 2000)
        } else if (err.response?.status === 404) {
          setError('Video not found')
        } else {
          setError('Failed to load video')
        }
      } finally {
        setLoading(false)
      }
    }

    loadVideoData()
  }, [videoId, user, token, navigate])

  // Get streaming URL with auth token
  const getStreamUrl = () => {
    if (!videoId || !token) return ''
    // Using the API URL directly
    return `http://localhost:5000/api/videos/${videoId}/stream`
  }

  const togglePlay = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause()
      } else {
        videoRef.current.play()
          .then(() => setIsPlaying(true))
          .catch(err => {
            console.error('Play failed:', err)
            setError('Failed to play video. Please try again.')
          })
      }
    }
  }

  const handleVolumeChange = (e) => {
    const newVolume = parseFloat(e.target.value)
    setVolume(newVolume)
    if (videoRef.current) {
      videoRef.current.volume = newVolume
      setMuted(newVolume === 0)
    }
  }

  const toggleMute = () => {
    if (videoRef.current) {
      videoRef.current.muted = !muted
      setMuted(!muted)
    }
  }

  const formatDuration = (seconds) => {
    if (!seconds) return '0:00'
    const mins = Math.floor(seconds / 60)
    const secs = Math.floor(seconds % 60)
    return `${mins}:${secs.toString().padStart(2, '0')}`
  }

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh]">
        <Loader size="lg" />
        <span className="mt-4 text-gray-600">Loading video...</span>
      </div>
    )
  }

  if (error && !videoInfo) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] p-6">
        <div className="text-red-500 text-lg mb-4 text-center">{error}</div>
        <div className="flex space-x-4">
          <button 
            onClick={() => navigate(-1)}
            className="px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors"
          >
            Go Back
          </button>
          <button 
            onClick={() => navigate('/library')}
            className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors"
          >
            Back to Library
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <button
          onClick={() => navigate(-1)}
          className="flex items-center text-gray-600 hover:text-gray-900"
        >
          <HiArrowLeft className="h-5 w-5 mr-2" />
          Back
        </button>
        
        {videoInfo && (
          <div className="flex items-center space-x-2">
            <span className="text-sm text-gray-600">Status:</span>
            <span className={`px-3 py-1 rounded-full text-sm font-medium flex items-center ${
              videoInfo.sensitivity === 'safe' 
                ? 'bg-green-100 text-green-800' 
                : 'bg-red-100 text-red-800'
            }`}>
              {videoInfo.sensitivity === 'safe' ? (
                <>
                  <HiCheckCircle className="h-4 w-4 mr-1" />
                  Safe
                </>
              ) : (
                <>
                  <HiFlag className="h-4 w-4 mr-1" />
                  Flagged
                </>
              )}
            </span>
          </div>
        )}
      </div>

      {/* Video Player */}
      <div className="bg-gray-900 rounded-lg overflow-hidden">
        {videoInfo?.status === 'processed' ? (
          <>
            <video
              ref={videoRef}
              className="w-full h-auto max-h-[70vh]"
              controls
              controlsList="nodownload"
              autoPlay
              playsInline
              onPlay={() => setIsPlaying(true)}
              onPause={() => setIsPlaying(false)}
              onError={(e) => {
                console.error('Video error:', e)
                setError('Failed to load video. The video format might not be supported.')
              }}
            >
              <source 
                src={getStreamUrl()}
                type="video/mp4"
              />
              Your browser does not support the video tag.
            </video>
            
            {/* Custom Controls */}
            <div className="p-4 bg-gray-800 text-white">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <button
                    onClick={togglePlay}
                    className="p-2 rounded-full bg-gray-700 hover:bg-gray-600 transition-colors"
                  >
                    {isPlaying ? (
                      <HiPause className="h-5 w-5" />
                    ) : (
                      <HiPlay className="h-5 w-5" />
                    )}
                  </button>
                  
                  <div className="flex items-center space-x-2">
                    <button
                      onClick={toggleMute}
                      className="p-2 rounded-full hover:bg-gray-700 transition-colors"
                    >
                      {muted || volume === 0 ? (
                        <HiVolumeOff className="h-5 w-5" />
                      ) : (
                        <HiVolumeUp className="h-5 w-5" />
                      )}
                    </button>
                    <input
                      type="range"
                      min="0"
                      max="1"
                      step="0.1"
                      value={volume}
                      onChange={handleVolumeChange}
                      className="w-24 accent-primary-500"
                    />
                  </div>
                </div>
                
                <div className="text-sm text-gray-400">
                  Streaming via HTTP Range Requests
                </div>
              </div>
            </div>
          </>
        ) : (
          <div className="flex flex-col items-center justify-center h-96">
            <div className="text-white text-xl mb-4">
              ⏳ Video Processing
            </div>
            <div className="w-64 bg-gray-700 rounded-full h-2 mb-2">
              <div 
                className="bg-primary-500 h-2 rounded-full"
                style={{ width: videoInfo?.processingProgress ? `${videoInfo.processingProgress}%` : '70%' }}
              ></div>
            </div>
            <div className="text-gray-400">
              Your video will be ready for streaming soon
            </div>
          </div>
        )}
      </div>
      
      {/* Video Info */}
      {videoInfo && (
        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-2">
            {videoInfo.title || videoInfo.filename || 'Untitled Video'}
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Left Column - Basic Info */}
            <div className="space-y-4">
              <div>
                <h3 className="text-sm font-medium text-gray-500">Status</h3>
                <div className="flex items-center space-x-2 mt-1">
                  <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                    videoInfo.status === 'processed' 
                      ? 'bg-green-100 text-green-800'
                      : videoInfo.status === 'processing'
                      ? 'bg-yellow-100 text-yellow-800'
                      : 'bg-gray-100 text-gray-800'
                  }`}>
                    {videoInfo.status.charAt(0).toUpperCase() + videoInfo.status.slice(1)}
                  </span>
                </div>
              </div>
              
              <div>
                <h3 className="text-sm font-medium text-gray-500">Upload Date</h3>
                <p className="mt-1">
                  {new Date(videoInfo.createdAt).toLocaleDateString()}
                </p>
              </div>
            </div>
            
            {/* Middle Column - Metadata */}
            <div className="space-y-4">
              {videoInfo.duration && (
                <div>
                  <h3 className="text-sm font-medium text-gray-500">Duration</h3>
                  <p className="mt-1">{formatDuration(videoInfo.duration)}</p>
                </div>
              )}
              
              {videoInfo.codec && (
                <div>
                  <h3 className="text-sm font-medium text-gray-500">Codec</h3>
                  <p className="mt-1">{videoInfo.codec}</p>
                </div>
              )}
            </div>
            
            {/* Right Column - Resolution and Actions */}
            <div className="space-y-4">
              {videoInfo.width && videoInfo.height && (
                <div>
                  <h3 className="text-sm font-medium text-gray-500">Resolution</h3>
                  <p className="mt-1">{videoInfo.width} × {videoInfo.height}</p>
                </div>
              )}
              
              <div className="pt-4">
                <button
                  onClick={() => navigate('/library')}
                  className="w-full px-4 py-2 bg-gray-100 text-gray-800 rounded-lg hover:bg-gray-200 transition-colors"
                >
                  Back to Library
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
      
      {/* Error display for processed videos */}
      {error && videoInfo?.status === 'processed' && (
        <div className="bg-red-50 border border-red-200 rounded-lg p-4">
          <div className="flex items-center">
            <div className="text-red-600 font-medium mr-2">Error:</div>
            <div className="text-red-600">{error}</div>
          </div>
          <div className="mt-2 text-sm text-red-600">
            Try refreshing the page or contact support if the issue persists.
          </div>
        </div>
      )}
    </div>
  )
}

export default VideoPlayer