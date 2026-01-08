import React from 'react';
import Navbar from './Navbar';
import { useLocation } from 'react-router-dom';

const Layout = ({ children }) => {
    const location = useLocation();
    // Hide navbar on login/signup pages if desired, or keep it.
    // For now, let's keep it everywhere except maybe exact login/signup if they are standalone.
    // Actually, usually login/signup don't have the main navbar.
    const hideNavbarPaths = ['/login', '/signup'];
    const showNavbar = !hideNavbarPaths.includes(location.pathname);

    return (
        <div className="flex flex-col h-[100dvh] w-full bg-slate-900 text-white font-sans selection:bg-blue-500/30 overflow-hidden">
            {/* Desktop Centering Wrapper */}
            <div className="flex-1 w-full max-w-lg mx-auto flex flex-col relative bg-transparent min-h-0">
                {/* Main Content Area */}
                <main className="flex-1 w-full flex flex-col relative overflow-y-auto pb-24 no-scrollbar">
                    {children}
                </main>

                {/* Floating Navbar */}
                {showNavbar && (
                    <div className="fixed bottom-6 left-0 right-0 z-50 flex justify-center pointer-events-none">
                        <div className="pointer-events-auto w-full flex justify-center">
                            <Navbar />
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Layout;
