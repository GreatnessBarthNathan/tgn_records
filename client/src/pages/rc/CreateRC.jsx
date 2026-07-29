import FormRow from '../../components/FormRow'
import { useNavigate, useNavigation } from 'react-router-dom'
import customFetch from '../../utils/customFetch'
import { toast } from 'react-toastify'
import { useState } from 'react'
import { Loading } from '../../components'
import { useEffect } from 'react'

const CreateRC = () => {
  const navigation = useNavigation()
  const redirect = useNavigate()
  const isSubmitting = navigation.state === 'submitting'
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(false)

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

  const submitForm = async (e) => {
    e.preventDefault()
    const formData = new FormData(e.currentTarget)
    const data = Object.fromEntries(formData)

    try {
      await customFetch.post('/rc', data)
      toast.success('new royal chapter created successfully')
      redirect('/dashboard/rcs')
    } catch (error) {
      toast.error(error?.response?.data?.msg)
    }
  }

  useEffect(() => {
    fetchUsers()
  }, [])
  return (
    <>
      {loading ? (
        <Loading />
      ) : (
        <div className='bg-white w-[90%] m-auto mt-[50px] rounded p-5 shadow-md shadow-slate-300'>
          <h1 className='mb-5 text-xl text-center'>Create Royal Chapter</h1>
          <form onSubmit={submitForm}>
            <FormRow type='text' labelText='name' name='name' />
            <FormRow type='text' labelText='address' name='address' />
            <div className='w-full mb-2 mt-2'>
              <label
                htmlFor='handler'
                className='capitalize block text-slate-500 font-semibold'
              >
                Handler
              </label>
              <select
                name='handler'
                className='border border-blue-200 w-full rounded p-[10px] mt-1 outline-0'
              >
                {users.map((user) => {
                  return (
                    <option key={user._id} value={user._id}>
                      {user.firstName + ' ' + user.lastName}
                    </option>
                  )
                })}
              </select>
            </div>
            <button
              type='submit'
              className={`bg-indigo-500 text-white w-full p-2 rounded mt-2 capitalize hover:bg-indigo-200 ${
                isSubmitting && 'bg-indigo-200 cursor-wait'
              }`}
              disabled={isSubmitting}
            >
              {isSubmitting ? 'Submitting...' : 'Submit'}
            </button>
          </form>
        </div>
      )}
    </>
  )
}

export default CreateRC
