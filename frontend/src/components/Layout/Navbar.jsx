import { useAuth } from '../../context/AuthContext'
import { HiUserCircle, HiLogout } from 'react-icons/hi'

const Navbar = () => {
  const { user, logout } = useAuth()

  return (
    <div className="relative z-10 flex-shrink-0 flex h-16 bg-white shadow">
      <div className="flex-1 px-4 flex justify-between">
        <div className="flex-1 flex">
          <div className="w-full flex md:ml-0">
            <div className="relative w-full text-gray-400 focus-within:text-gray-600">
              <input
                className="block w-full h-full pl-8 pr-3 py-2 rounded-md text-gray-900 placeholder-gray-500 focus:outline-none focus:placeholder-gray-400 sm:text-sm border border-gray-300"
                placeholder="Search videos..."
                type="search"
              />
            </div>
          </div>
        </div>
        <div className="ml-4 flex items-center md:ml-6">
          <div className="ml-3 relative">
            <div className="flex items-center space-x-4">
              <div className="text-sm">
                <div className="font-medium text-gray-700">{user?.name}</div>
                <div className="text-gray-500 capitalize">{user?.role}</div>
              </div>
              <div className="relative group">
                <button className="flex text-sm rounded-full focus:outline-none">
                  <HiUserCircle className="h-8 w-8 text-gray-400" />
                </button>
                <div className="hidden group-hover:block absolute right-0 mt-2 w-48 rounded-md shadow-lg py-1 bg-white ring-1 ring-black ring-opacity-5">
                  <button
                    onClick={logout}
                    className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 w-full"
                  >
                    <HiLogout className="mr-2" />
                    Sign out
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Navbar