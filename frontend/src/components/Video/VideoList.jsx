// import { useEffect } from 'react'
// import { useVideo } from '../../context/VideoContext'
// import VideoItem from './VideoItem'
// import Loader from '../Common/Loader'

// const VideoList = ({ filter = 'all' }) => {
//   const { videos, loading, fetchVideos, processingStatus } = useVideo()

//   useEffect(() => {
//     fetchVideos()
//   }, [])

//   const filteredVideos = videos.filter(video => {
//     if (filter === 'all') return true
//     if (filter === 'safe') return video.status === 'safe'
//     if (filter === 'flagged') return video.status === 'flagged'
//     if (filter === 'processing') return video.status === 'processing'
//     return true
//   })

//   if (loading) {
//     return <Loader />
//   }

//   return (
//     <div className="space-y-4">
//       {filteredVideos.length === 0 ? (
//         <div className="text-center py-12">
//           <p className="text-gray-500">No videos found</p>
//         </div>
//       ) : (
//         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
//           {filteredVideos.map((video) => (
//             <VideoItem
//               key={video._id}
//               video={video}
//               processingInfo={processingStatus[video._id]}
//             />
//           ))}
//         </div>
//       )}
//     </div>
//   )
// }

// export default VideoList
// ------------
import { useEffect } from 'react'
import { useVideo } from '../../context/VideoContext'
import VideoItem from './VideoItem'
import Loader from '../Common/Loader'

const VideoList = ({ filter = 'all' }) => {
  const { videos, loading, fetchVideos } = useVideo()

  useEffect(() => {
    fetchVideos()
  }, [fetchVideos])

  const filteredVideos = videos.filter(video => {
    if (filter === 'all') return true
    if (filter === 'safe') return video.sensitivity === 'safe'
    if (filter === 'flagged') return video.sensitivity === 'flagged'
    if (filter === 'processing') return video.status === 'processing'
    return true
  })

  if (loading) {
    return (
      <div className="flex justify-center py-12">
        <Loader />
      </div>
    )
  }

  if (filteredVideos.length === 0) {
    return (
      <div className="text-center py-12">
        <div className="text-gray-400 mb-4">
          <svg className="w-16 h-16 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
          </svg>
        </div>
        <p className="text-gray-500 text-lg mb-2">No videos found</p>
        <p className="text-gray-400">
          {filter === 'all' 
            ? 'Upload your first video to get started' 
            : `No ${filter} videos available`
          }
        </p>
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {filteredVideos.map((video) => (
        <VideoItem key={video._id} video={video} />
      ))}
    </div>
  )
}

export default VideoList
