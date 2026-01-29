//  import { Navigate, Outlet } from 'react-router-dom'
// import { useAuth } from '../../context/AuthContext'
// import Loader from './Loader'

// const PrivateRoute = () => {
//   const { user, loading } = useAuth()

//   if (loading) {
//     return (
//       <div className="min-h-screen flex items-center justify-center">
//         <Loader />
//       </div>
//     )
//   }

//   return user ? <Outlet /> : <Navigate to="/login" replace />
// }

// export default PrivateRoute

import { Navigate, Outlet } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import Loader from './Loader'

const PrivateRoute = () => {
  const { user, loading } = useAuth()

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader size="lg" />
      </div>
    )
  }

  return user ? <Outlet /> : <Navigate to="/login" replace />
}

export default PrivateRoute