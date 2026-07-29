import { FaLayerGroup, FaTimes, FaUsers } from 'react-icons/fa'
import { FaPeopleGroup } from 'react-icons/fa6'
import { useDashboardContext } from '../pages/DashboardLayout'
import PageLink from './PageLinks'
import Logo from './Logo'
import { TbRelationManyToMany } from 'react-icons/tb'
import { MdGroups, MdSettings } from 'react-icons/md'
import { PiStrategy } from 'react-icons/pi'
import { CgProfile } from 'react-icons/cg'
import { GrGroup } from 'react-icons/gr'
import { RiGroup2Fill } from 'react-icons/ri'
import { LiaCrownSolid } from 'react-icons/lia'

const SmallSidebar = () => {
  const { setShowSmallSidebar, user } = useDashboardContext()
  return (
    <div className='absolute top-0 left-0 w-full h-full m-auto flex items-center justify-center small-sidebar lg:hidden z-20'>
      <div className='w-[95%] h-[95%] bg-white rounded relative overflow-auto'>
        <button
          className='absolute top-[20px] left-[20px] text-2xl text-red-600 '
          onClick={() => setShowSmallSidebar(false)}
        >
          <FaTimes />
        </button>
        <div
          className='ml-auto mr-auto w-3/4 mt-[100px] md:w-1/2'
          onClick={() => setShowSmallSidebar(false)}
        >
          <Logo
            container='w-[30%] m-auto mb-[25px] bg-[whitesmoke] rounded-full border-2 border-indigo-500'
            image='w-full'
          />
          {user.role === 'rcHead' && (
            <PageLink
              url='/dashboard/add-count'
              text='Add Count'
              icon={<MdGroups />}
            />
          )}
          {/* <PageLink
            url='/dashboard/add-finance'
            text='Add Finances'
            icon={<FaMoneyBill />}
          /> */}
          {user.role === 'rcHead' && (
            <PageLink
              url={`/dashboard/all-counts/${user._id}`}
              text='All Counts'
              icon={<FaLayerGroup />}
            />
          )}
          {/* <PageLink
            url='/dashboard/all-finances'
            text='All Finances'
            icon={<FaBriefcase />}
          /> */}
          {user.role === 'admin' && (
            <PageLink
              url='/dashboard/rcs-counts'
              text='All RC-Counts'
              icon={<TbRelationManyToMany />}
            />
          )}
          {user.role === 'rcHead' && (
            <PageLink
              url='/dashboard/concept_strategy'
              text='Concept&Strategy'
              icon={<PiStrategy />}
            />
          )}
          {user.role === 'rcHead' && (
            <PageLink
              url='/dashboard/members'
              text='Membership'
              icon={<FaPeopleGroup />}
            />
          )}
          {user.role === 'rcHead' && (
            <PageLink url='/dashboard/ten' text='TENs' icon={<GrGroup />} />
          )}

          <PageLink
            url={`/dashboard/prayer-group`}
            text='Prayer Groups'
            icon={<RiGroup2Fill />}
          />

          {user.role === 'admin' && (
            <PageLink
              url={`/dashboard/rcs`}
              text='Royal Chapters'
              icon={<LiaCrownSolid />}
            />
          )}
          {user.role === 'admin' && (
            <PageLink
              url={`/dashboard/users`}
              text='Users'
              icon={<FaUsers />}
            />
          )}
          <PageLink
            url={`/dashboard/profile/${user._id}`}
            text='Profile'
            icon={<CgProfile />}
          />
          <PageLink
            url={`/dashboard/settings/${user._id}`}
            text='Settings'
            icon={<MdSettings />}
          />
        </div>
      </div>
    </div>
  )
}

export default SmallSidebar
