import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X, LogOut } from 'lucide-react';

const Navbar = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isLoggedIn, setIsLoggedIn] = useState(false);

    // Check auth state whenever location changes
    useEffect(() => {
        const token = localStorage.getItem('token');
        setIsLoggedIn(!!token);
    }, [location]);

    const handleLogout = () => {
        localStorage.removeItem('token');
        setIsLoggedIn(false);
        setIsMenuOpen(false);
        navigate('/login');
    };

    const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

    const guestLinks = [
        { name: 'Home', path: '/' },
        { name: 'Login', path: '/login' },
        { name: 'Register', path: '/register' }
    ];

    const authLinks = [
        { name: 'Home', path: '/' },
        { name: 'Dashboard', path: '/dashboard' }
    ];

    const linksToRender = isLoggedIn ? authLinks : guestLinks;

    return (
        <nav className="fixed top-0 left-0 right-0 z-50 px-6 md:px-12 py-6 pointer-events-none">
            <div className="flex items-center justify-end md:justify-between">
                {/* Logo */}
                {/* Logo */}
                <div className="hidden md:block pointer-events-auto relative z-50 bg-primary/5 backdrop-blur-md border border-white/10 shadow-sm clip-corner px-4 py-1">
                    <Link to="/" className="text-2xl font-black tracking-tighter text-primary uppercase">
                        Travel
                    </Link>
                </div>

                {/* Desktop Navigation */}
                <div className="hidden md:flex pointer-events-auto items-center gap-1 p-2 bg-primary/5 backdrop-blur-md border border-white/10 shadow-sm clip-corner">
                    {linksToRender.map((link) => (
                        <Link
                            key={link.name}
                            to={link.path}
                            className="px-5 py-2 text-xs font-bold uppercase tracking-widest text-primary/80 hover:text-background hover:bg-primary transition-all rounded-sm"
                        >
                            {link.name}
                        </Link>
                    ))}
                    {isLoggedIn && (
                        <button
                            onClick={handleLogout}
                            className="px-5 py-2 text-xs font-bold uppercase tracking-widest text-red-500 hover:text-white hover:bg-red-500 transition-all rounded-sm flex items-center gap-2"
                        >
                            Logout <LogOut size={14} />
                        </button>
                    )}
                </div>

                {/* Mobile Menu Toggle */}
                <div className="md:hidden pointer-events-auto relative z-50">
                    <button onClick={toggleMenu} className="p-2 text-primary focus:outline-none">
                        {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
                    </button>
                </div>
            </div>

            {/* Mobile Menu Overlay */}
            <div className={`fixed inset-0 bg-background/95 backdrop-blur-xl z-40 flex flex-col items-center justify-center pointer-events-auto transition-transform duration-300 md:hidden ${isMenuOpen ? 'translate-x-0' : 'translate-x-full'}`}>
                <div className="flex flex-col gap-6 text-center">
                    {linksToRender.map((link) => (
                        <Link
                            key={link.name}
                            to={link.path}
                            onClick={() => setIsMenuOpen(false)}
                            className="text-2xl font-bold uppercase tracking-widest text-primary hover:text-accent transition-colors"
                        >
                            {link.name}
                        </Link>
                    ))}
                    {isLoggedIn && (
                        <button
                            onClick={handleLogout}
                            className="text-2xl font-bold uppercase tracking-widest text-red-500 hover:text-red-400 transition-colors flex items-center justify-center gap-2"
                        >
                            Logout <LogOut size={24} />
                        </button>
                    )}
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
