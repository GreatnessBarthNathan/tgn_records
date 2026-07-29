import { useRCsContext } from '../../pages/rc/RCs'
import SingleRC from './SingleRC'
import { TableHead } from '../TableContents'
import { Link } from 'react-router-dom'

const RoyalChapters = () => {
  const { rcs } = useRCsContext()

  return (
    <main className='p-3 md:p-10'>
      <div className='flex items-center justify-between mb-1'>
        <p>{rcs.length} results</p>
        <Link
          className='bg-indigo-500 text-white text-xs md:text-base p-2 rounded mt-2 capitalize hover:bg-indigo-200'
          to={'/dashboard/CreateRC'}
        >
          create royal chapter
        </Link>
      </div>

      <div className='bg-white sticky top-0 grid grid-cols-4 border border-t-indigo-500 border-b-indigo-500'>
        <TableHead
          text='RC'
          btext='royal chapter'
          style='p-1 lg:p-2 capitalize border border-l-0 border-t-0 border-b-0 text-[8px] md:text-xs lg:text-sm'
        />
        <TableHead
          text='address'
          btext='address'
          style='p-1 lg:p-2 capitalize col-span-2 border border-l-0 border-t-0 border-b-0 text-[8px] md:text-xs lg:text-sm'
        />
        <TableHead
          text='RC head'
          btext='RC head'
          style='p-1 lg:p-2 capitalize border border-l-0 border-t-0 border-b-0 text-[8px] md:text-xs lg:text-sm'
        />
      </div>
      <>
        {rcs.map(({ _id, name, address, handler }) => {
          return (
            <SingleRC
              key={_id}
              _id={_id}
              name={name}
              address={address}
              id={handler}
            />
          )
        })}
      </>
    </main>
  )
}

export default RoyalChapters
