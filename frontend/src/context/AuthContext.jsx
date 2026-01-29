//  import { createContext, useState, useContext, useEffect } from 'react'
// import { authService } from '../services/auth'
// import { socket } from '../socket'

// const AuthContext = createContext()

// export const useAuth = () => useContext(AuthContext)

// export const AuthProvider = ({ children }) => {
//   const [user, setUser] = useState(null)
//   const [loading, setLoading] = useState(true)
//   const [token, setToken] = useState(localStorage.getItem('token'))

//   useEffect(() => {
//     const validateToken = async () => {
//       if (token) {
//         try {
//           const userData = localStorage.getItem('user')
//           // Check if userData exists and is not "undefined" string
//           if (userData && userData !== 'undefined') {
//             const parsedUser = JSON.parse(userData)
//             setUser(parsedUser)
            
//             // Authenticate socket connection
//             socket.emit('authenticate', { token })
//           } else {
//             // Clear invalid data
//             localStorage.removeItem('user')
//           }
//         } catch (error) {
//           console.error('Token validation failed:', error)
//           // Clear invalid data
//           localStorage.removeItem('token')
//           localStorage.removeItem('user')
//           setToken(null)
//           setUser(null)
//         }
//       }
//       setLoading(false)
//     }
//     validateToken()
//   }, [token])

//   const login = async (email, password) => {
//     try {
//       const response = await authService.login({ email, password })
//       console.log('Login response:', response.data) // Debug log
      
//       // Check different response structures
//       let token, userData
      
//       if (response.data.token) {
//         token = response.data.token
//         userData = response.data.user || response.data
//       } else if (response.data.data?.token) {
//         token = response.data.data.token
//         userData = response.data.data.user || response.data.data
//       } else {
//         throw new Error('Invalid response structure')
//       }
      
//       // Store data
//       localStorage.setItem('token', token)
//       localStorage.setItem('user', JSON.stringify(userData))
      
//       setToken(token)
//       setUser(userData)
      
//       // Authenticate socket
//       socket.emit('authenticate', { token })
      
//       return { success: true }
//     } catch (error) {
//       console.error('Login error:', error.response?.data || error)
//       return { 
//         success: false, 
//         error: error.response?.data?.message || error.message || 'Login failed' 
//       }
//     }
//   }

//   const register = async (userData) => {
//     try {
//       const response = await authService.register(userData)
//       console.log('Register response:', response.data) // Debug log
      
//       // Check different response structures
//       let token, newUser
      
//       if (response.data.token) {
//         token = response.data.token
//         newUser = response.data.user || response.data
//       } else if (response.data.data?.token) {
//         token = response.data.data.token
//         newUser = response.data.data.user || response.data.data
//       } else {
//         throw new Error('Invalid response structure')
//       }
      
//       // Store data
//       localStorage.setItem('token', token)
//       localStorage.setItem('user', JSON.stringify(newUser))
      
//       setToken(token)
//       setUser(newUser)
      
//       // Authenticate socket
//       socket.emit('authenticate', { token })
      
//       return { success: true }
//     } catch (error) {
//       console.error('Register error:', error.response?.data || error)
//       return { 
//         success: false, 
//         error: error.response?.data?.message || error.message || 'Registration failed' 
//       }
//     }
//   }

//   const logout = () => {
//     localStorage.removeItem('token')
//     localStorage.removeItem('user')
//     setToken(null)
//     setUser(null)
    
//     // Disconnect socket
//     socket.disconnect()
//   }

//   const value = {
//     user,
//     token,
//     login,
//     register,
//     logout,
//     loading
//   }

//   return (
//     <AuthContext.Provider value={value}>
//       {children}
//     </AuthContext.Provider>
//   )
// }

// ------------------
import { createContext, useState, useContext, useEffect } from 'react'
import { authService } from '../services/auth'
import { socket } from '../socket'

const AuthContext = createContext()

export const useAuth = () => useContext(AuthContext)

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)
  const [token, setToken] = useState(localStorage.getItem('token'))

  useEffect(() => {
    const validateToken = async () => {
      const storedToken = localStorage.getItem('token')
      const storedUser = localStorage.getItem('user')
      
      if (storedToken && storedUser) {
        try {
          // Parse user data
          const userData = JSON.parse(storedUser)
          setToken(storedToken)
          setUser(userData)
          
          // Initialize socket connection
          socket.auth = { token: storedToken }
          socket.connect()
          
        } catch (error) {
          console.error('Token validation failed:', error)
          logout()
        }
      }
      setLoading(false)
    }
    
    validateToken()
  }, [])

  const login = async (email, password) => {
    try {
      const response = await authService.login({ email, password })
      
      // Backend returns { token, user }
      const { token, user } = response.data
      
      // Store in localStorage
      localStorage.setItem('token', token)
      localStorage.setItem('user', JSON.stringify(user))
      
      // Update state
      setToken(token)
      setUser(user)
      
      // Initialize socket
      socket.auth = { token }
      socket.connect()
      
      return { success: true }
    } catch (error) {
      console.error('Login error:', error)
      return { 
        success: false, 
        error: error.response?.data?.message || 'Login failed' 
      }
    }
  }

  const register = async (userData) => {
    try {
      const response = await authService.register(userData)
      
      const { token, user } = response.data
      
      localStorage.setItem('token', token)
      localStorage.setItem('user', JSON.stringify(user))
      
      setToken(token)
      setUser(user)
      
      socket.auth = { token }
      socket.connect()
      
      return { success: true }
    } catch (error) {
      console.error('Register error:', error)
      return { 
        success: false, 
        error: error.response?.data?.message || 'Registration failed' 
      }
    }
  }

  const logout = () => {
    localStorage.removeItem('token')
    localStorage.removeItem('user')
    setToken(null)
    setUser(null)
    
    socket.disconnect()
  }

  const value = {
    user,
    token,
    login,
    register,
    logout,
    loading
  }

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  )
}