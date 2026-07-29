import { useUsersContext } from '../../pages/user/Users'
import { TableHead } from '../TableContents'
import SingleUser from './SingleUser'

const Users = () => {
  const { users } = useUsersContext()
  return (
    <main className='p-3 md:p-10'>
      <p>{users.length} results</p>

      <div className='bg-white sticky top-0 grid grid-cols-4 border border-t-indigo-500 border-b-indigo-500'>
        <TableHead
          text='name'
          btext='name'
          style='col-span-2 p-1 lg:p-2 capitalize border border-l-0 border-t-0 border-b-0 text-[8px] md:text-xs lg:text-sm'
        />

        <TableHead
          text='RC'
          btext='royal chapter'
          style='p-1 lg:p-2 capitalize border border-l-0 border-t-0 border-b-0 text-[8px] md:text-xs lg:text-sm'
        />
        <TableHead
          text='role'
          btext='role'
          style='p-1 lg:p-2 capitalize border border-l-0 border-t-0 border-b-0 text-[8px] md:text-xs lg:text-sm'
        />
      </div>
      <>
        {users.map(({ _id, firstName, lastName, royalChapter, role }) => {
          return (
            <SingleUser
              key={_id}
              _id={_id}
              firstName={firstName}
              lastName={lastName}
              royalChapter={royalChapter}
              role={role}
            />
          )
        })}
      </>
    </main>
  )
}

export default Users
