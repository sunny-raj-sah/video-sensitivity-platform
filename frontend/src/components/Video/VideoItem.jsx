//  import { useState, useEffect } from 'react'
// import { Link } from 'react-router-dom'
// import { useVideo } from '../../context/VideoContext'
// import { HiPlay, HiClock, HiCheckCircle, HiFlag, HiExclamationCircle } from 'react-icons/hi'
// import { formatDistanceToNow } from 'date-fns'

// const VideoItem = ({ video }) => {
//   const { getProcessingStatus } = useVideo()
//   const [processingInfo, setProcessingInfo] = useState({})
  
//   useEffect(() => {
//     const updateProcessingInfo = () => {
//       const status = getProcessingStatus(video._id)
//       setProcessingInfo(status)
//     }
    
//     updateProcessingInfo()
    
//     // Update every second if video is processing
//     let interval
//     if (processingInfo.isProcessing) {
//       interval = setInterval(updateProcessingInfo, 1000)
//     }
    
//     return () => {
//       if (interval) clearInterval(interval)
//     }
//   }, [video._id, getProcessingStatus, processingInfo.isProcessing])

//   const getStatusIcon = () => {
//     if (processingInfo.isProcessing) {
//       return (
//         <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-primary-500"></div>
//       )
//     }
    
//     if (processingInfo.failed) {
//       return <HiExclamationCircle className="h-5 w-5 text-red-500" />
//     }
    
//     switch (video.sensitivity || video.status) {
//       case 'safe':
//         return <HiCheckCircle className="h-5 w-5 text-green-500" />
//       case 'flagged':
//         return <HiFlag className="h-5 w-5 text-red-500" />
//       case 'processing':
//         return <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-primary-500"></div>
//       default:
//         return null
//     }
//   }

//   const getStatusColor = () => {
//     if (processingInfo.isProcessing) {
//       return 'bg-blue-100 text-blue-800'
//     }
    
//     if (processingInfo.failed) {
//       return 'bg-red-100 text-red-800'
//     }
    
//     switch (video.sensitivity || video.status) {
//       case 'safe':
//         return 'bg-green-100 text-green-800'
//       case 'flagged':
//         return 'bg-red-100 text-red-800'
//       case 'processing':
//         return 'bg-blue-100 text-blue-800'
//       default:
//         return 'bg-gray-100 text-gray-800'
//     }
//   }

//   const getStatusText = () => {
//     if (processingInfo.isProcessing) {
//       return `Processing ${processingInfo.progress || 0}%`
//     }
    
//     if (processingInfo.failed) {
//       return 'Failed'
//     }
    
//     if (processingInfo.completed) {
//       return processingInfo.completed.status === 'safe' ? 'Safe' : 'Flagged'
//     }
    
//     return video.sensitivity === 'safe' ? 'Safe' : 'Flagged'
//   }

//   const formatDuration = (seconds) => {
//     if (!seconds) return '0:00'
//     const mins = Math.floor(seconds / 60)
//     const secs = Math.floor(seconds % 60)
//     return `${mins}:${secs.toString().padStart(2, '0')}`
//   }

//   return (
//     <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
//       {/* Thumbnail with Play Button */}
//       <div className="relative">
//         <div className="aspect-video bg-gradient-to-br from-gray-200 to-gray-300 relative overflow-hidden">
//           <Link to={`/stream/${video._id}`}>
//             <div className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-0 hover:bg-opacity-20 transition-opacity group">
//               <HiPlay className="h-12 w-12 text-white opacity-0 group-hover:opacity-100 transition-opacity" />
//             </div>
//           </Link>
          
//           {/* Processing Progress Overlay */}
//           {processingInfo.isProcessing && (
//             <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center">
//               <div className="text-center text-white">
//                 <div className="text-sm mb-2">Processing...</div>
//                 <div className="w-24 bg-gray-700 rounded-full h-2 mx-auto">
//                   <div
//                     className="bg-primary-500 h-2 rounded-full transition-all duration-300"
//                     style={{ width: `${processingInfo.progress || 0}%` }}
//                   ></div>
//                 </div>
//                 <div className="text-xs mt-1">{processingInfo.progress || 0}%</div>
//               </div>
//             </div>
//           )}
          
//           {/* Failed Overlay */}
//           {processingInfo.failed && (
//             <div className="absolute inset-0 bg-red-500 bg-opacity-20 flex items-center justify-center">
//               <HiExclamationCircle className="h-8 w-8 text-red-600" />
//             </div>
//           )}
//         </div>
        
//         {/* Duration Badge */}
//         {video.duration && !processingInfo.isProcessing && (
//           <div className="absolute bottom-2 right-2 bg-black bg-opacity-75 text-white text-xs px-2 py-1 rounded">
//             {formatDuration(video.duration)}
//           </div>
//         )}
//       </div>
      
//       {/* Video Info */}
//       <div className="p-4">
//         <div className="flex justify-between items-start mb-2">
//           <h3 className="font-medium text-gray-900 truncate flex-1">
//             {video.title || video.filename || 'Untitled Video'}
//           </h3>
//           <div className={`ml-2 px-2 py-1 rounded-full text-xs font-medium ${getStatusColor()}`}>
//             <div className="flex items-center gap-1">
//               {getStatusIcon()}
//               <span className="capitalize">{getStatusText()}</span>
//             </div>
//           </div>
//         </div>
        
//         <div className="space-y-2 text-sm text-gray-600">
//           {/* Metadata */}
//           <div className="flex items-center">
//             <HiClock className="h-4 w-4 mr-1 flex-shrink-0" />
//             <span className="truncate">
//               {formatDistanceToNow(new Date(video.createdAt), { addSuffix: true })}
//             </span>
//           </div>
          
//           {video.size && (
//             <div className="truncate">
//               Size: {Math.round(video.size / 1024 / 1024)} MB
//             </div>
//           )}
          
//           {video.codec && !processingInfo.isProcessing && (
//             <div className="truncate">
//               Codec: {video.codec}
//             </div>
//           )}
          
//           {video.resolution && !processingInfo.isProcessing && (
//             <div className="truncate">
//               Resolution: {video.width}x{video.height}
//             </div>
//           )}
//         </div>
        
//         {/* Action Buttons */}
//         <div className="mt-4 flex space-x-2">
//           <Link
//             to={`/stream/${video._id}`}
//             className={`px-3 py-1.5 text-sm rounded transition-colors flex-1 text-center ${
//               processingInfo.isProcessing || processingInfo.failed
//                 ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
//                 : 'bg-primary-600 text-white hover:bg-primary-700'
//             }`}
//             onClick={(e) => {
//               if (processingInfo.isProcessing || processingInfo.failed) {
//                 e.preventDefault()
//               }
//             }}
//           >
//             {processingInfo.isProcessing ? 'Processing...' : 
//              processingInfo.failed ? 'Failed' : 'Watch'}
//           </Link>
          
//           {(video.sensitivity === 'flagged' || video.status === 'flagged') && !processingInfo.isProcessing && (
//             <button className="px-3 py-1.5 bg-red-600 text-white text-sm rounded hover:bg-red-700 transition-colors">
//               Review
//             </button>
//           )}
//         </div>
//       </div>
//     </div>
//   )
// }

// export default VideoItem
// ------------------------------------------------

import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { useVideo } from '../../context/VideoContext'
import { HiPlay, HiClock, HiCheckCircle, HiFlag, HiExclamationCircle } from 'react-icons/hi'
import { formatDistanceToNow } from 'date-fns'

// const VideoItem = ({ video }) => {
//   const { getProcessingStatus } = useVideo()
//   const [processingInfo, setProcessingInfo] = useState({})
  
//   useEffect(() => {
//     const updateProcessingInfo = () => {
//       const status = getProcessingStatus(video._id)
//       setProcessingInfo(status)
//     }
    
//     updateProcessingInfo()
    
//     // Update every second if video is processing
//     let interval
//     if (processingInfo.isProcessing) {
//       interval = setInterval(updateProcessingInfo, 1000)
//     }
    
//     return () => {
//       if (interval) clearInterval(interval)
//     }
//   }, [video._id, getProcessingStatus, processingInfo.isProcessing])

//   const getStatusIcon = () => {
//     if (processingInfo.isProcessing) {
//       return (
//         <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-primary-500"></div>
//       )
//     }
    
//     if (processingInfo.failed) {
//       return <HiExclamationCircle className="h-5 w-5 text-red-500" />
//     }
    
//     switch (video.sensitivity) {
//       case 'safe':
//         return <HiCheckCircle className="h-5 w-5 text-green-500" />
//       case 'flagged':
//         return <HiFlag className="h-5 w-5 text-red-500" />
//       default:
//         return null
//     }
//   }

//   const getStatusColor = () => {
//     if (processingInfo.isProcessing) {
//       return 'bg-blue-100 text-blue-800'
//     }
    
//     if (processingInfo.failed) {
//       return 'bg-red-100 text-red-800'
//     }
    
//     switch (video.sensitivity) {
//       case 'safe':
//         return 'bg-green-100 text-green-800'
//       case 'flagged':
//         return 'bg-red-100 text-red-800'
//       default:
//         return 'bg-yellow-100 text-yellow-800'
//     }
//   }

//   const getStatusText = () => {
//     if (processingInfo.isProcessing) {
//       return `Processing ${processingInfo.progress || 0}%`
//     }
    
//     if (processingInfo.failed) {
//       return 'Failed'
//     }
    
//     if (processingInfo.completed) {
//       return processingInfo.completed.status === 'safe' ? 'Safe' : 'Flagged'
//     }
    
//     return video.sensitivity === 'safe' ? 'Safe' : 
//            video.sensitivity === 'flagged' ? 'Flagged' : 'Processing'
//   }

//   const formatDuration = (seconds) => {
//     if (!seconds) return '0:00'
//     const mins = Math.floor(seconds / 60)
//     const secs = Math.floor(seconds % 60)
//     return `${mins}:${secs.toString().padStart(2, '0')}`
//   }

//   const canStream = () => {
//     return video.status === 'processed' && !processingInfo.isProcessing && !processingInfo.failed
//   }

//   return (
//     <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
//       {/* Thumbnail with Play Button */}
//       <div className="relative">
//         <div className="aspect-video bg-gradient-to-br from-gray-200 to-gray-300 relative overflow-hidden">
//           {canStream() ? (
//             <Link to={`/stream/${video._id}`}>
//               <div className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-0 hover:bg-opacity-20 transition-opacity group">
//                 <HiPlay className="h-12 w-12 text-white opacity-0 group-hover:opacity-100 transition-opacity" />
//               </div>
//             </Link>
//           ) : (
//             <div className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-30">
//               <div className="text-white text-center">
//                 {processingInfo.isProcessing ? 'Processing...' : 
//                  processingInfo.failed ? 'Failed' : 'Not Ready'}
//               </div>
//             </div>
//           )}
          
//           {/* Processing Progress Overlay */}
//           {processingInfo.isProcessing && (
//             <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center">
//               <div className="text-center text-white">
//                 <div className="text-sm mb-2">Processing...</div>
//                 <div className="w-24 bg-gray-700 rounded-full h-2 mx-auto">
//                   <div
//                     className="bg-primary-500 h-2 rounded-full transition-all duration-300"
//                     style={{ width: `${processingInfo.progress || 0}%` }}
//                   ></div>
//                 </div>
//                 <div className="text-xs mt-1">{processingInfo.progress || 0}%</div>
//               </div>
//             </div>
//           )}
          
//           {/* Failed Overlay */}
//           {processingInfo.failed && (
//             <div className="absolute inset-0 bg-red-500 bg-opacity-20 flex items-center justify-center">
//               <HiExclamationCircle className="h-8 w-8 text-red-600" />
//             </div>
//           )}
//         </div>
        
//         {/* Duration Badge */}
//         {video.duration && !processingInfo.isProcessing && (
//           <div className="absolute bottom-2 right-2 bg-black bg-opacity-75 text-white text-xs px-2 py-1 rounded">
//             {formatDuration(video.duration)}
//           </div>
//         )}
//       </div>
      
//       {/* Video Info */}
//       <div className="p-4">
//         <div className="flex justify-between items-start mb-2">
//           <h3 className="font-medium text-gray-900 truncate flex-1">
//             {video.title || video.filename || 'Untitled Video'}
//           </h3>
//           <div className={`ml-2 px-2 py-1 rounded-full text-xs font-medium ${getStatusColor()}`}>
//             <div className="flex items-center gap-1">
//               {getStatusIcon()}
//               <span className="capitalize">{getStatusText()}</span>
//             </div>
//           </div>
//         </div>
        
//         <div className="space-y-2 text-sm text-gray-600">
//           {/* Metadata */}
//           <div className="flex items-center">
//             <HiClock className="h-4 w-4 mr-1 flex-shrink-0" />
//             <span className="truncate">
//               {formatDistanceToNow(new Date(video.createdAt), { addSuffix: true })}
//             </span>
//           </div>
          
//           {video.codec && !processingInfo.isProcessing && (
//             <div className="truncate">
//               Codec: {video.codec}
//             </div>
//           )}
          
//           {video.width && video.height && !processingInfo.isProcessing && (
//             <div className="truncate">
//               {video.width}×{video.height}
//             </div>
//           )}
//         </div>
        
//         {/* Action Buttons */}
//         <div className="mt-4 flex space-x-2">
//           {canStream() ? (
//             <Link
//               to={`/stream/${video._id}`}
//               className="px-3 py-1.5 bg-primary-600 text-white text-sm rounded hover:bg-primary-700 transition-colors flex-1 text-center"
//             >
//               Watch
//             </Link>
//           ) : (
//             <button
//               disabled
//               className="px-3 py-1.5 bg-gray-300 text-gray-500 text-sm rounded flex-1 text-center cursor-not-allowed"
//             >
//               {processingInfo.isProcessing ? 'Processing...' : 
//                processingInfo.failed ? 'Failed' : 'Not Ready'}
//             </button>
//           )}
          
//           {video.sensitivity === 'flagged' && canStream() && (
//             <button className="px-3 py-1.5 bg-red-600 text-white text-sm rounded hover:bg-red-700 transition-colors">
//               Review
//             </button>
//           )}
//         </div>
//       </div>
//     </div>
//   )
// }

// export default VideoItem

 

const VideoItem = ({ video }) => {
  const getStatusIcon = () => {
    switch (video.status) {
      case 'processed':
        return video.sensitivity === 'safe' 
          ? <HiCheckCircle className="h-5 w-5 text-green-500" />
          : <HiFlag className="h-5 w-5 text-red-500" />
      case 'processing':
        return (
          <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-primary-500"></div>
        )
      case 'failed':
        return <HiExclamationCircle className="h-5 w-5 text-red-500" />
      default:
        return null
    }
  }

  const getStatusColor = () => {
    switch (video.status) {
      case 'processed':
        return video.sensitivity === 'safe' 
          ? 'bg-green-100 text-green-800'
          : 'bg-red-100 text-red-800'
      case 'processing':
        return 'bg-yellow-100 text-yellow-800'
      case 'failed':
        return 'bg-red-100 text-red-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  const getStatusText = () => {
    if (video.status === 'processed') {
      return video.sensitivity === 'safe' ? 'Safe' : 'Flagged'
    }
    return video.status.charAt(0).toUpperCase() + video.status.slice(1)
  }

  const canStream = () => {
    return video.status === 'processed'
  }

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
      {/* Thumbnail */}
      <div className="relative">
        <div className="aspect-video bg-gradient-to-br from-gray-200 to-gray-300 relative overflow-hidden">
          {canStream() ? (
            <Link to={`/stream/${video._id}`}>
              <div className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-0 hover:bg-opacity-20 transition-opacity group">
                <HiPlay className="h-12 w-12 text-white opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
            </Link>
          ) : (
            <div className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-30">
              <div className="text-white text-center">
                {video.status === 'processing' ? 'Processing...' : 'Not Ready'}
              </div>
            </div>
          )}
        </div>
      </div>
      
      {/* Video Info */}
      <div className="p-4">
        <div className="flex justify-between items-start mb-2">
          <h3 className="font-medium text-gray-900 truncate flex-1">
            {video.title || video.filename || 'Untitled Video'}
          </h3>
          <div className={`ml-2 px-2 py-1 rounded-full text-xs font-medium ${getStatusColor()}`}>
            <div className="flex items-center gap-1">
              {getStatusIcon()}
              <span className="capitalize">{getStatusText()}</span>
            </div>
          </div>
        </div>
        
        <div className="space-y-2 text-sm text-gray-600">
          <div className="flex items-center">
            <HiClock className="h-4 w-4 mr-1 flex-shrink-0" />
            <span className="truncate">
              Uploaded {new Date(video.createdAt).toLocaleDateString()}
            </span>
          </div>
          
          {video.duration && (
            <div className="truncate">
              Duration: {Math.round(video.duration)}s
            </div>
          )}
          
          {video.codec && (
            <div className="truncate">
              Codec: {video.codec}
            </div>
          )}
        </div>
        
        {/* Action Buttons */}
        <div className="mt-4">
          {canStream() ? (
            <Link
              to={`/stream/${video._id}`}
              className="block w-full px-3 py-2 bg-primary-600 text-white text-sm rounded text-center hover:bg-primary-700 transition-colors"
            >
              Watch Video
            </Link>
          ) : (
            <div className="text-center py-2 text-gray-500 text-sm">
              {video.status === 'processing' 
                ? 'Processing in progress...' 
                : 'Video not ready for streaming'}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default VideoItem