/* eslint-disable react/prop-types */
import { Link } from 'react-router-dom'

const SingleUser = ({ _id, firstName, lastName, royalChapter, role }) => {
  return (
    <Link
      className='bg-white hover:bg-indigo-100 grid grid-cols-4 w-full hover:cursor-pointer'
      to={`/dashboard/editUser/${_id}`}
    >
      <p className='col-span-2 p-1 lg:p-2 text-[8px] md:text-xs lg:text-sm border border-t-0'>
        {firstName + ' ' + lastName}
      </p>
      <p className='p-1 lg:p-2 text-[8px] md:text-xs lg:text-sm border border-t-0'>
        {royalChapter ? royalChapter : 'none'}
      </p>
      <p className='p-1 lg:p-2 text-[8px] md:text-xs lg:text-sm border border-t-0'>
        {role}
      </p>
    </Link>
  )
}

export default SingleUser
