//  import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
// import { AuthProvider } from './context/AuthContext'
// import { VideoProvider } from './context/VideoContext'
// import Layout from './components/Layout/Layout'
// import Login from './components/Auth/Login'
// import Register from './components/Auth/Register'
// import Dashboard from './pages/Dashboard'
// import Library from './pages/Library'
// import Upload from './pages/Upload'
// import Stream from './pages/Stream'
// import PrivateRoute from './components/Common/PrivateRoute'

// function App() {
//   return (
//     <Router>
//       <AuthProvider>
//         <VideoProvider>
//           <Routes>
//             {/* Public Routes */}
//             <Route path="/login" element={<Login />} />
//             <Route path="/register" element={<Register />} />
            
//             {/* Protected Routes */}
//             <Route element={<PrivateRoute />}>
//               <Route element={<Layout />}>
//                 <Route path="/" element={<Navigate to="/dashboard" replace />} />
//                 <Route path="/dashboard" element={<Dashboard />} />
//                 <Route path="/library" element={<Library />} />
//                 <Route path="/upload" element={<Upload />} />
//                 <Route path="/stream/:videoId" element={<Stream />} />
//               </Route>
//             </Route>
            
//             {/* Catch all route */}
//             <Route path="*" element={<Navigate to="/login" replace />} />
//           </Routes>
//         </VideoProvider>
//       </AuthProvider>
//     </Router>
//   )
// }

// export default App

import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider } from './context/AuthContext'
import { VideoProvider } from './context/VideoContext'
import Layout from './components/Layout/Layout'
import Login from './components/Auth/Login'
import Register from './components/Auth/Register'
import Dashboard from './pages/Dashboard'
import Library from './pages/Library'
import Upload from './pages/Upload'
import Stream from './pages/Stream'
import PrivateRoute from './components/Common/PrivateRoute'
import ErrorBoundary from './components/Common/ErrorBoundary'

function App() {
  return (
    <Router>
      <AuthProvider>
        <VideoProvider>
             <ErrorBoundary>
          <Routes>
            {/* Public Routes */}
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            
            {/* Protected Routes - All routes inside Layout */}
            <Route element={<PrivateRoute />}>
              <Route element={<Layout />}>
                <Route path="/" element={<Navigate to="/dashboard" replace />} />
                <Route path="/dashboard" element={<Dashboard />} />
                <Route path="/library" element={<Library />} />
                <Route path="/upload" element={<Upload />} />
                <Route path="/stream/:videoId" element={<Stream />} />
              </Route>
            </Route>
            
            {/* Catch all - redirect to login */}
            <Route path="*" element={<Navigate to="/login" replace />} />
          </Routes>
          </ErrorBoundary>
        </VideoProvider>
      </AuthProvider>
    </Router>
  )
}

export default App