/* eslint-disable react/prop-types */
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { useRCsContext } from '../../pages/rc/RCs'
import customFetch from '../../utils/customFetch'
import { toast } from 'react-toastify'

const SingleRC = ({ _id, name, address, id }) => {
  const { setLoading } = useRCsContext()
  const [handler, setHandler] = useState({})

  // get rcHandler
  const fetchHandler = async () => {
    setLoading(true)
    try {
      const {
        data: { handler },
      } = await customFetch.get(`/rc/handler/${id}`)
      setHandler(handler)
      setLoading(false)
    } catch (error) {
      toast.error('error fetching handler')
      setLoading(false)
      throw error
    }
  }

  useEffect(() => {
    fetchHandler()
  }, [])

  return (
    <Link
      className='bg-white hover:bg-indigo-100 grid grid-cols-4 w-full hover:cursor-pointer'
      to={`/dashboard/editRC/${_id}`}
    >
      <p className='p-1 lg:p-2 text-[8px] md:text-xs lg:text-sm border border-t-0'>
        {name}
      </p>
      <p className='p-1 lg:p-2 text-[8px] col-span-2 md:text-xs lg:text-sm border border-t-0'>
        {address}
      </p>
      <p className='p-1 lg:p-2 text-[8px] md:text-xs lg:text-sm border border-t-0'>
        <span>{handler ? handler.firstName : ''}</span>{' '}
        <span>{handler ? handler.lastName : ''}</span>
      </p>
    </Link>
  )
}

export default SingleRC
