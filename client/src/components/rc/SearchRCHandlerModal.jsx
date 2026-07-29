/* eslint-disable react/prop-types */
import { FaTimes } from 'react-icons/fa'

function SearchRCHandlerModal({
  setShowHandlerModal,
  setHandler,
  users,
  loading,
}) {
  return (
    <main className='blured fixed top-0 left-0 flex justify-center items-center w-full h-full z-20'>
      <div className='w-[80%] md:w-[60%] h-[80%] bg-white rounded-md p-5 relative'>
        {loading ? (
          <h1 className='mt-2'>Loading...</h1>
        ) : (
          <div className='h-[90%] overflow-auto'>
            {users.map((user) => {
              return (
                <p
                  key={user._id}
                  className='hover:bg-blue-50 mb-1 leader p-1 cursor-pointer'
                  onClick={() => {
                    setHandler(user)
                    setShowHandlerModal(false)
                  }}
                >
                  {user.firstName + ' ' + user.lastName}
                </p>
              )
            })}
          </div>
        )}
        <button
          className='absolute top-[-20px] right-[-20px] p-1 bg-white rounded-full'
          onClick={() => setShowHandlerModal(false)}
        >
          <FaTimes />
        </button>
      </div>
    </main>
  )
}

export default SearchRCHandlerModal
