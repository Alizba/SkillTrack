import React from 'react'
import { Outlet } from 'react-router-dom'
import Sidebar from '../SideBar/Sidebar'

const Layout = () => {
  return (
    <div className="flex h-screen bg-cyan-600 overflow-hidden">
      <Sidebar />
      
      <main className="flex-1 ml-60 overflow-y-auto">
        <div className="p-6 min-h-screen">
          <div className="bg-white rounded-lg shadow-lg p-8 min-h-[calc(100vh-3rem)]">
            <Outlet />
          </div>
        </div>
      </main>
    </div>
  )
}

export default Layout