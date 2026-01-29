//  import { createContext, useState, useContext, useEffect, useCallback } from 'react'
// import { videoService } from '../services/video'
// import { socket, joinVideoRoom, leaveVideoRoom } from '../socket'

// const VideoContext = createContext()

// export const useVideo = () => useContext(VideoContext)

// export const VideoProvider = ({ children }) => {
//   const [videos, setVideos] = useState([])
//   const [uploadProgress, setUploadProgress] = useState({})
//   const [processingProgress, setProcessingProgress] = useState({})
//   const [loading, setLoading] = useState(false)
//   const [processingComplete, setProcessingComplete] = useState({})
//   const [processingFailed, setProcessingFailed] = useState({})

//   // Setup socket event listeners
//   useEffect(() => {
//     // Listen for video processing progress
//     socket.on('video:progress', (data) => {
//       console.log('📈 Processing progress:', data)
//       setProcessingProgress(prev => ({
//         ...prev,
//         [data.videoId]: data.progress
//       }))
//     })

//     // Listen for video processing completion
//     socket.on('video:completed', (data) => {
//       console.log('✅ Processing completed:', data)
//       setProcessingComplete(prev => ({
//         ...prev,
//         [data.videoId]: data
//       }))
      
//       // Clear progress for this video
//       setProcessingProgress(prev => {
//         const newProgress = { ...prev }
//         delete newProgress[data.videoId]
//         return newProgress
//       })
      
//       // Refresh videos list
//       fetchVideos()
//     })

//     // Listen for video processing failure
//     socket.on('video:failed', (data) => {
//       console.log('❌ Processing failed:', data)
//       setProcessingFailed(prev => ({
//         ...prev,
//         [data.videoId]: true
//       }))
      
//       // Clear progress for this video
//       setProcessingProgress(prev => {
//         const newProgress = { ...prev }
//         delete newProgress[data.videoId]
//         return newProgress
//       })
      
//       // Refresh videos list
//       fetchVideos()
//     })

//     // Handle authentication
//     const token = localStorage.getItem('token')
//     if (token) {
//       socket.emit('authenticate', { token })
//     }

//     return () => {
//       socket.off('video:progress')
//       socket.off('video:completed')
//       socket.off('video:failed')
//     }
//   }, [])

//   const fetchVideos = useCallback(async () => {
//     setLoading(true)
//     try {
//       const response = await videoService.getVideos()
//       setVideos(response.data.videos || response.data)
//     } catch (error) {
//       console.error('Error fetching videos:', error)
//     } finally {
//       setLoading(false)
//     }
//   }, [])

//   const uploadVideo = async (file, onProgress) => {
//     const formData = new FormData()
//     formData.append('video', file)

//     try {
//       const response = await videoService.uploadVideo(formData, (progressEvent) => {
//         const percentCompleted = Math.round(
//           (progressEvent.loaded * 100) / progressEvent.total
//         )
//         setUploadProgress(prev => ({
//           ...prev,
//           [file.name]: percentCompleted
//         }))
//         if (onProgress) onProgress(percentCompleted)
//       })

//       const videoData = response.data.video || response.data
      
//       // Join video room for real-time updates
//       if (videoData._id) {
//         joinVideoRoom(videoData._id)
//       }

//       return { success: true, data: videoData }
//     } catch (error) {
//       return { 
//         success: false, 
//         error: error.response?.data?.message || 'Upload failed' 
//       }
//     }
//   }

//   const streamVideo = async (videoId) => {
//     try {
//       const response = await videoService.streamVideo(videoId)
//       return response.data
//     } catch (error) {
//       throw error
//     }
//   }

//   const getVideoById = async (videoId) => {
//     try {
//       const response = await videoService.getVideoById(videoId)
//       return response.data
//     } catch (error) {
//       throw error
//     }
//   }

//   const getProcessingStatus = (videoId) => {
//     const progress = processingProgress[videoId]
//     const completed = processingComplete[videoId]
//     const failed = processingFailed[videoId]

//     return {
//       isProcessing: progress !== undefined && progress < 100 && !completed,
//       progress,
//       completed,
//       failed
//     }
//   }

//   const value = {
//     videos,
//     uploadProgress,
//     processingProgress,
//     processingComplete,
//     processingFailed,
//     loading,
//     fetchVideos,
//     uploadVideo,
//     streamVideo,
//     getVideoById,
//     getProcessingStatus
//   }

//   return (
//     <VideoContext.Provider value={value}>
//       {children}
//     </VideoContext.Provider>
//   )
// }

import { createContext, useState, useContext, useEffect, useCallback } from 'react'
import { videoService } from '../services/video'
import { socket, joinVideoRoom, leaveVideoRoom } from '../socket'

const VideoContext = createContext()

export const useVideo = () => useContext(VideoContext)

export const VideoProvider = ({ children }) => {
  const [videos, setVideos] = useState([])
  const [uploadProgress, setUploadProgress] = useState({})
  const [processingProgress, setProcessingProgress] = useState({})
  const [loading, setLoading] = useState(false)
  const [processingComplete, setProcessingComplete] = useState({})
  const [processingFailed, setProcessingFailed] = useState({})

  // Setup socket event listeners
  useEffect(() => {
    // Listen for video processing progress
    socket.on('video:progress', (data) => {
      console.log('📈 Processing progress:', data)
      setProcessingProgress(prev => ({
        ...prev,
        [data.videoId]: data.progress
      }))
    })

    // Listen for video processing completion
    socket.on('video:completed', (data) => {
      console.log('✅ Processing completed:', data)
      setProcessingComplete(prev => ({
        ...prev,
        [data.videoId]: data
      }))
      
      // Clear progress for this video
      setProcessingProgress(prev => {
        const newProgress = { ...prev }
        delete newProgress[data.videoId]
        return newProgress
      })
      
      // Refresh videos list
      fetchVideos()
    })

    // Listen for video processing failure
    socket.on('video:failed', (data) => {
      console.log('❌ Processing failed:', data)
      setProcessingFailed(prev => ({
        ...prev,
        [data.videoId]: true
      }))
      
      // Clear progress for this video
      setProcessingProgress(prev => {
        const newProgress = { ...prev }
        delete newProgress[data.videoId]
        return newProgress
      })
      
      // Refresh videos list
      fetchVideos()
    })

    return () => {
      socket.off('video:progress')
      socket.off('video:completed')
      socket.off('video:failed')
    }
  }, [])

  const fetchVideos = useCallback(async () => {
    setLoading(true)
    try {
      const response = await videoService.getVideos()
      console.log('Fetched videos:', response.data)
      setVideos(response.data.videos || [])
    } catch (error) {
      console.error('Error fetching videos:', error)
      setVideos([]) // Set empty array on error
    } finally {
      setLoading(false)
    }
  }, [])

  const uploadVideo = async (file, onProgress) => {
    const formData = new FormData()
    formData.append('video', file)

    try {
      const response = await videoService.uploadVideo(formData, (progressEvent) => {
        const percentCompleted = Math.round(
          (progressEvent.loaded * 100) / progressEvent.total
        )
        setUploadProgress(prev => ({
          ...prev,
          [file.name]: percentCompleted
        }))
        if (onProgress) onProgress(percentCompleted)
      })

      const videoData = response.data.video || response.data
      
      // Join video room for real-time updates
      if (videoData._id) {
        joinVideoRoom(videoData._id)
      }

      // Refresh videos list after upload
      fetchVideos()

      return { success: true, data: videoData }
    } catch (error) {
      console.error('Upload error:', error)
      return { 
        success: false, 
        error: error.response?.data?.message || 'Upload failed' 
      }
    }
  }

  const streamVideo = async (videoId) => {
    try {
      const response = await videoService.streamVideo(videoId)
      return response.data
    } catch (error) {
      throw error
    }
  }

  const getVideoById = async (videoId) => {
    try {
      const response = await videoService.getVideoById(videoId)
      return response.data.video
    } catch (error) {
      throw error
    }
  }

  const getProcessingStatus = (videoId) => {
    const progress = processingProgress[videoId]
    const completed = processingComplete[videoId]
    const failed = processingFailed[videoId]

    return {
      isProcessing: progress !== undefined && progress < 100 && !completed,
      progress,
      completed,
      failed
    }
  }

  const value = {
    videos,
    uploadProgress,
    processingProgress,
    processingComplete,
    processingFailed,
    loading,
    fetchVideos,
    uploadVideo,
    streamVideo,
    getVideoById,
    getProcessingStatus
  }

  return (
    <VideoContext.Provider value={value}>
      {children}
    </VideoContext.Provider>
  )
}