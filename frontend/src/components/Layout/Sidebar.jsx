// import { NavLink } from 'react-router-dom'
// import {
//   HiHome,
//   HiVideoCamera,
//   HiUpload,
//   HiLibrary,
//   HiCog,
//   HiUsers
// } from 'react-icons/hi'
// import { useAuth } from '../../context/AuthContext'

// const Sidebar = () => {
//   const { user } = useAuth()
  
//   const navigation = [
//     { name: 'Dashboard', href: '/dashboard', icon: HiHome },
//     { name: 'Upload Video', href: '/upload', icon: HiUpload },
//     { name: 'Video Library', href: '/library', icon: HiLibrary },
//     { name: 'Stream', href: '/stream', icon: HiVideoCamera },
//   ]

//   const adminNavigation = user?.role === 'admin' ? [
//     { name: 'Users', href: '/users', icon: HiUsers },
//     { name: 'Settings', href: '/settings', icon: HiCog },
//   ] : []

//   return (
//     <div className="hidden md:flex md:flex-shrink-0">
//       <div className="flex flex-col w-64">
//         <div className="flex flex-col flex-1 pt-5 pb-4 overflow-y-auto bg-white border-r">
//           <div className="flex items-center flex-shrink-0 px-4">
//             <h1 className="text-2xl font-bold text-primary-600">VideoStream</h1>
//           </div>
//           <nav className="flex-1 mt-5 space-y-1 px-2">
//             {navigation.map((item) => (
//               <NavLink
//                 key={item.name}
//                 to={item.href}
//                 className={({ isActive }) =>
//                   `group flex items-center px-2 py-2 text-sm font-medium rounded-md ${
//                     isActive
//                       ? 'bg-primary-100 text-primary-700'
//                       : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
//                   }`
//                 }
//               >
//                 <item.icon
//                   className="mr-3 flex-shrink-0 h-6 w-6"
//                   aria-hidden="true"
//                 />
//                 {item.name}
//               </NavLink>
//             ))}
            
//             {adminNavigation.length > 0 && (
//               <div className="pt-6">
//                 <div className="px-2 text-xs font-semibold text-gray-400 uppercase tracking-wider">
//                   Admin
//                 </div>
//                 {adminNavigation.map((item) => (
//                   <NavLink
//                     key={item.name}
//                     to={item.href}
//                     className="group flex items-center px-2 py-2 mt-1 text-sm font-medium text-gray-600 rounded-md hover:bg-gray-50 hover:text-gray-900"
//                   >
//                     <item.icon
//                       className="mr-3 flex-shrink-0 h-6 w-6"
//                       aria-hidden="true"
//                     />
//                     {item.name}
//                   </NavLink>
//                 ))}
//               </div>
//             )}
//           </nav>
//         </div>
//       </div>
//     </div>
//   )
// }

// export default Sidebar


import { NavLink } from 'react-router-dom'
import {
  HiHome,
  HiVideoCamera,
  HiUpload,
  HiLibrary,
  HiCog,
  HiUsers,
  HiFilm
} from 'react-icons/hi'
import { useAuth } from '../../context/AuthContext'

const Sidebar = () => {
  const { user } = useAuth()
  
  const navigation = [
    { name: 'Dashboard', href: '/dashboard', icon: HiHome },
    { name: 'Upload Video', href: '/upload', icon: HiUpload },
    { name: 'Video Library', href: '/library', icon: HiLibrary },
  ]

  // Remove the Stream tab from navigation since it's not a main page
  // Users will access streaming by clicking on videos

  const adminNavigation = user?.role === 'admin' ? [
    { name: 'Users', href: '/users', icon: HiUsers },
    { name: 'Settings', href: '/settings', icon: HiCog },
  ] : []

  return (
    <div className="hidden md:flex md:flex-shrink-0">
      <div className="flex flex-col w-64">
        <div className="flex flex-col flex-1 pt-5 pb-4 overflow-y-auto bg-white border-r">
          <div className="flex items-center flex-shrink-0 px-4">
            <h1 className="text-2xl font-bold text-primary-600">VideoStream</h1>
          </div>
          <nav className="flex-1 mt-5 space-y-1 px-2">
            {navigation.map((item) => (
              <NavLink
                key={item.name}
                to={item.href}
                className={({ isActive }) =>
                  `group flex items-center px-2 py-2 text-sm font-medium rounded-md ${
                    isActive
                      ? 'bg-primary-100 text-primary-700'
                      : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                  }`
                }
              >
                <item.icon
                  className="mr-3 flex-shrink-0 h-6 w-6"
                  aria-hidden="true"
                />
                {item.name}
              </NavLink>
            ))}
            
            {adminNavigation.length > 0 && (
              <div className="pt-6">
                <div className="px-2 text-xs font-semibold text-gray-400 uppercase tracking-wider">
                  Admin
                </div>
                {adminNavigation.map((item) => (
                  <NavLink
                    key={item.name}
                    to={item.href}
                    className="group flex items-center px-2 py-2 mt-1 text-sm font-medium text-gray-600 rounded-md hover:bg-gray-50 hover:text-gray-900"
                  >
                    <item.icon
                      className="mr-3 flex-shrink-0 h-6 w-6"
                      aria-hidden="true"
                    />
                    {item.name}
                  </NavLink>
                ))}
              </div>
            )}
          </nav>
        </div>
      </div>
    </div>
  )
}

export default Sidebar