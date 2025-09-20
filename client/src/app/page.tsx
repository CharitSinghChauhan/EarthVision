import Chat from '@/components/Chat'
import SideBar from '@/components/SideBar'
import React from 'react'

const Page = () => {
  return (
    <div className='flex'>
      <SideBar />
      <Chat />
    </div>
  )
}

export default Page