// import { useState } from 'react'
// import VideoList from '../components/Video/VideoList'

// const Library = () => {
//   const [filter, setFilter] = useState('all')

//   const filters = [
//     { key: 'all', label: 'All Videos' },
//     { key: 'safe', label: 'Safe' },
//     { key: 'flagged', label: 'Flagged' },
//     { key: 'processing', label: 'Processing' },
//   ]

//   return (
//     <div className="space-y-6">
//       <div>
//         <h1 className="text-2xl font-bold text-gray-900">Video Library</h1>
//         <p className="text-gray-600">Browse and manage your uploaded videos</p>
//       </div>

//       <div className="bg-white rounded-lg shadow">
//         <div className="p-6 border-b">
//           <div className="flex flex-wrap gap-4">
//             {filters.map((filterItem) => (
//               <button
//                 key={filterItem.key}
//                 onClick={() => setFilter(filterItem.key)}
//                 className={`px-4 py-2 rounded-lg transition-colors ${
//                   filter === filterItem.key
//                     ? 'bg-primary-600 text-white'
//                     : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
//                 }`}
//               >
//                 {filterItem.label}
//               </button>
//             ))}
//           </div>
//         </div>
//         <div className="p-6">
//           <VideoList filter={filter} />
//         </div>
//       </div>
//     </div>
//   )
// }

// export default Library


import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import VideoList from '../components/Video/VideoList'
import { HiFilter, HiSearch } from 'react-icons/hi'

const Library = () => {
  const [searchParams, setSearchParams] = useSearchParams()
  const [searchTerm, setSearchTerm] = useState('')
  const [filter, setFilter] = useState(searchParams.get('filter') || 'all')

  const handleFilterChange = (newFilter) => {
    setFilter(newFilter)
    setSearchParams({ filter: newFilter })
  }

  const filters = [
    { key: 'all', label: 'All Videos' },
    { key: 'safe', label: 'Safe' },
    { key: 'flagged', label: 'Flagged' },
    { key: 'processing', label: 'Processing' },
  ]

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Video Library</h1>
        <p className="text-gray-600">Browse and manage your uploaded videos</p>
      </div>

      {/* Search and Filter Bar */}
      <div className="bg-white rounded-lg shadow p-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          {/* Search */}
          <div className="flex-1">
            <div className="relative">
              <HiSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder="Search videos..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              />
            </div>
          </div>

          {/* Filter Buttons */}
          <div className="flex items-center space-x-2">
            <HiFilter className="text-gray-500" />
            <div className="flex flex-wrap gap-2">
              {filters.map((filterItem) => (
                <button
                  key={filterItem.key}
                  onClick={() => handleFilterChange(filterItem.key)}
                  className={`px-4 py-2 rounded-lg transition-colors ${
                    filter === filterItem.key
                      ? 'bg-primary-600 text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {filterItem.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Video List */}
      <div className="bg-white rounded-lg shadow">
        <div className="p-6">
          <VideoList filter={filter} />
        </div>
      </div>
    </div>
  )
}

export default Library