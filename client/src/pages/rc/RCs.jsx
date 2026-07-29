import { useState, useContext, createContext, useEffect } from 'react'
import RoyalChapters from '../../components/rc/RoyalChapters'
import customFetch from '../../utils/customFetch'

const RCsContext = createContext()

const RCs = () => {
  const [rcs, setRCs] = useState([])
  const [loading, setLoading] = useState(false)

  // fetch all royal chapters
  const fetchRCs = async () => {
    try {
      const {
        data: { rcs },
      } = await customFetch.get('/rc')
      setRCs(rcs)
    } catch (error) {
      console.error('Error fetching royal chapters:', error)
    }
  }

  const value = {
    rcs,
    loading,
    setLoading,
  }

  useEffect(() => {
    fetchRCs()
  }, []) // Refetch RCs when the modal is closed to get the updated list

  return (
    <RCsContext.Provider value={value}>
      <RoyalChapters />
    </RCsContext.Provider>
  )
}

export const useRCsContext = () => {
  return useContext(RCsContext)
}

export default RCs
