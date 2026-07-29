import { useEffect, useState } from 'react'
import FormRow from '../../components/FormRow'
import { useNavigation, useParams, useNavigate } from 'react-router-dom'
import customFetch from '../../utils/customFetch'
import Loading from '../../components/Loading'
import { toast } from 'react-toastify'
import SearchRCHandlerModal from '../../components/rc/SearchRCHandlerModal'

const EditRC = () => {
  const navigation = useNavigation()
  const redirect = useNavigate()
  const isSubmitting = navigation.state === 'submitting'
  const params = useParams()
  const [rc, setRC] = useState({})
  const [loading, setLoading] = useState(false)
  const [users, setUsers] = useState([])
  const [handler, setHandler] = useState({})
  const [showHandlerModal, setShowHandlerModal] = useState(false)

  // fetch Users
  const fetchUsers = async () => {
    try {
      const {
        data: { users },
      } = await customFetch.get('/user')
      setUsers(users)
    } catch (error) {
      console.error('Error fetching users:', error)
      setLoading(false)
    }
  }

  // submit form
  const submitForm = async (e) => {
    e.preventDefault()
    const formData = new FormData(e.currentTarget)
    const data = Object.fromEntries(formData)
    const newData = {
      name: data.name,
      address: data.address,
      handler: handler._id,
    }

    try {
      await customFetch.patch(`/rc/${params.id}`, newData)
      toast.success('royal chapter updated successfully')
      redirect('/dashboard/rcs')
    } catch (error) {
      toast.error(error?.response?.data?.msg)
    }
  }

  // fetch single royal chapter by id
  const fetchRC = async (id) => {
    setLoading(true)
    try {
      const {
        data: { rc },
      } = await customFetch.get(`/rc/${id}`)

      if (rc) {
        const {
          data: { user },
        } = await customFetch.get(`/user/${rc.handler}`)
        setHandler(user)
      }

      setRC(rc)
      setLoading(false)
    } catch (error) {
      toast.error('Error fetching royal chapter by ID:', error)
      setLoading(false)
      throw error
    }
  }

  useEffect(() => {
    fetchRC(params.id)
  }, []) // Refetch RC by ID when the modal is opened or rcId changes

  useEffect(() => {
    fetchUsers()
  }, [])

  return (
    <main className='mt-[50px]'>
      {loading ? (
        <Loading />
      ) : (
        <div className='bg-white w-[90%] m-auto mt-[50px] rounded p-5 shadow-md shadow-slate-300'>
          <h1 className='mb-5 text-xl text-center'>Edit Royal Chapter</h1>
          <form onSubmit={submitForm}>
            <FormRow
              type='text'
              labelText='name'
              name='name'
              defaultValue={rc?.name}
            />
            <FormRow
              type='text'
              labelText='address'
              name='address'
              defaultValue={rc?.address}
            />

            <FormRow
              type='text'
              labelText='handler'
              name='handler'
              value={handler.firstName + ' ' + handler.lastName}
              readOnly={true}
              onClick={() => {
                setShowHandlerModal(true)
              }}
            />

            {showHandlerModal && (
              <SearchRCHandlerModal
                loading={loading}
                users={users}
                setShowHandlerModal={setShowHandlerModal}
                setHandler={setHandler}
              />
            )}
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
    </main>
  )
}

export default EditRC
