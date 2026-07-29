import { createContext, useContext, useEffect, useState } from 'react'
import customFetch from '../../utils/customFetch'
import Users from '../../components/user/Users'

const UsersContext = createContext()

const UsersPage = () => {
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState([])

  // fetch Users
  const fetchUsers = async () => {
    setLoading(true)
    try {
      const {
        data: { users },
      } = await customFetch.get('/user')
      setUsers(users)
      setLoading(false)
    } catch (error) {
      console.error('Error fetching royal chapters:', error)
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchUsers()
  }, [])

  const value = { loading, users }
  return (
    <UsersContext.Provider value={value}>
      <Users />
    </UsersContext.Provider>
  )
}

export const useUsersContext = () => {
  return useContext(UsersContext)
}

export default UsersPage
