import React from 'react'
import { NavLink } from 'react-router-dom'
import { HomeIcon, PaymentIcon, UserDashboardIcon, ChatIcon } from './IconPack'

function Navbar() {
    const linkClass = ({ isActive }) =>
        `flex-1 h-full flex flex-col justify-center items-center transition-all duration-300 relative ${isActive ? 'text-primary scale-110' : 'text-gray-400 hover:text-gray-200'
        }`

    return (
        <nav className="w-[90%] max-w-sm glass-card rounded-full px-6 h-16 flex justify-between items-center shadow-lg shadow-black/20 border border-white/10">
            <NavLink to="/" aria-label="Home" className={linkClass}>
                {({ isActive }) => (
                    <>
                        <HomeIcon className={`w-6 h-6 ${isActive ? 'fill-current' : ''}`} />
                        {isActive && <div className="absolute -bottom-1 w-1 h-1 bg-primary rounded-full shadow-[0_0_8px_currentColor]"></div>}
                    </>
                )}
            </NavLink>
            <NavLink to="/payment" aria-label="Payments" className={linkClass}>
                {({ isActive }) => (
                    <>
                        <PaymentIcon className={`w-6 h-6 ${isActive ? 'fill-current' : ''}`} />
                        {isActive && <div className="absolute -bottom-1 w-1 h-1 bg-primary rounded-full shadow-[0_0_8px_currentColor]"></div>}
                    </>
                )}
            </NavLink>
            <NavLink to="/dashboard" aria-label="Dashboard" className={linkClass}>
                {({ isActive }) => (
                    <>
                        <UserDashboardIcon className={`w-6 h-6 ${isActive ? 'fill-current' : ''}`} />
                        {isActive && <div className="absolute -bottom-1 w-1 h-1 bg-primary rounded-full shadow-[0_0_8px_currentColor]"></div>}
                    </>
                )}
            </NavLink>
            <NavLink to="/chat" aria-label="Chat" className={linkClass}>
                {({ isActive }) => (
                    <>
                        <ChatIcon className={`w-6 h-6 ${isActive ? 'fill-current' : ''}`} />
                        {isActive && <div className="absolute -bottom-1 w-1 h-1 bg-primary rounded-full shadow-[0_0_8px_currentColor]"></div>}
                    </>
                )}
            </NavLink>
        </nav>
    )
}

export default Navbar
