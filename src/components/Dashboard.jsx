import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Button from './UI/Button';
import { Plus, MapPin, Calendar, ArrowRight } from 'lucide-react';
import { format } from 'date-fns';

const Dashboard = () => {
    const navigate = useNavigate();
    // Get user name from local storage
    const user = JSON.parse(localStorage.getItem('user') || '{}');
    const userName = user.name || "Traveler";

    // Trips State
    const [trips, setTrips] = useState([]);
    const [openDropdownId, setOpenDropdownId] = useState(null);

    useEffect(() => {
        try {
            const storedString = localStorage.getItem('allTrips');
            const storedTrips = storedString ? JSON.parse(storedString) : [];
            if (Array.isArray(storedTrips)) {
                setTrips(storedTrips);
            } else {
                console.error("Stored trips is not an array:", storedTrips);
                setTrips([]);
            }
        } catch (e) {
            console.error("Failed to parse trips:", e);
            setTrips([]);
        }
    }, []);

    // Stats Calculations - Safety check
    const safeTrips = Array.isArray(trips) ? trips : [];
    const totalTrips = safeTrips.length;
    const plannedTrips = safeTrips.filter(t => t.status === 'Planned').length;
    const completedTrips = safeTrips.filter(t => t.status === 'Completed').length;

    // Calculate unique countries
    const uniqueCountries = new Set(safeTrips.map(trip => {
        if (!trip.destination) return null;
        const parts = trip.destination.split(',');
        return parts[parts.length - 1].trim();
    }).filter(Boolean)).size;

    const handleStatusChange = (e, tripId, newStatus) => {
        e.stopPropagation(); // Prevent navigation

        const updatedTrips = trips.map(t =>
            t.id === tripId ? { ...t, status: newStatus } : t
        );

        setTrips(updatedTrips);
        localStorage.setItem('allTrips', JSON.stringify(updatedTrips));
        setOpenDropdownId(null);
    };

    const toggleDropdown = (e, tripId) => {
        e.stopPropagation();
        setOpenDropdownId(openDropdownId === tripId ? null : tripId);
    };

    // Close dropdowns when clicking outside
    useEffect(() => {
        const handleClickOutside = () => setOpenDropdownId(null);
        document.addEventListener('click', handleClickOutside);
        return () => document.removeEventListener('click', handleClickOutside);
    }, []);

    return (
        <div className="min-h-screen bg-background pt-24 pb-12 px-6 md:px-12">
            <div className="max-w-6xl mx-auto">
                {/* Header Section */}
                <div className="mb-12">
                    <h1 className="text-3xl md:text-5xl font-black uppercase tracking-tighter text-primary mb-2">
                        Welcome back ,  {userName}
                    </h1>
                    <p className="text-primary/60 font-medium">
                        Ready for your next adventure?
                    </p>
                </div>

                {/* Stats Overview */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12 max-w-4xl">
                    <div className="bg-primary/5 border border-primary/10 rounded-2xl p-4 md:p-6 text-center">
                        <span className="block text-3xl md:text-4xl font-black text-accent mb-1">{totalTrips}</span>
                        <span className="text-[10px] md:text-xs font-bold uppercase tracking-widest text-primary/60">Total Trips</span>
                    </div>
                    <div className="bg-primary/5 border border-primary/10 rounded-2xl p-4 md:p-6 text-center">
                        <span className="block text-3xl md:text-4xl font-black text-primary mb-1">{plannedTrips}</span>
                        <span className="text-[10px] md:text-xs font-bold uppercase tracking-widest text-primary/60">Planned</span>
                    </div>
                    <div className="bg-primary/5 border border-primary/10 rounded-2xl p-4 md:p-6 text-center">
                        <span className="block text-3xl md:text-4xl font-black text-green-500 mb-1">{completedTrips}</span>
                        <span className="text-[10px] md:text-xs font-bold uppercase tracking-widest text-primary/60">Completed</span>
                    </div>
                    <div className="bg-primary/5 border border-primary/10 rounded-2xl p-4 md:p-6 text-center">
                        <span className="block text-3xl md:text-4xl font-black text-blue-500 mb-1">{uniqueCountries}</span>
                        <span className="text-[10px] md:text-xs font-bold uppercase tracking-widest text-primary/60">Countries</span>
                    </div>
                </div>

                {/* Primary CTA */}
                <div className="mb-16">
                    <button
                        onClick={() => navigate('/create-trip')}
                        className="group w-full md:w-auto flex flex-col items-center justify-center gap-3 md:gap-4 bg-primary text-background py-8 md:py-10 px-8 md:px-12 rounded-2xl hover:scale-[1.02] transition-all duration-300 shadow-2xl shadow-primary/20"
                    >
                        <div className="w-12 h-12 md:w-16 md:h-16 rounded-full bg-background/20 flex items-center justify-center group-hover:bg-background/30 transition-colors">
                            <Plus size={24} className="md:w-8 md:h-8" />
                        </div>
                        <span className="text-xl md:text-2xl font-bold uppercase tracking-widest">Create New Trip</span>
                    </button>
                </div>

                {/* Trips Section */}
                <div>
                    <h2 className="text-xl font-bold uppercase tracking-widest text-primary mb-6 flex items-center gap-3">
                        <span className="w-2 h-2 rounded-full bg-accent"></span>
                        Your Trips
                    </h2>

                    {trips.length === 0 ? (
                        // Empty State
                        <div className="w-full bg-primary/5 border border-primary/10 rounded-xl p-12 text-center flex flex-col items-center justify-center">
                            <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                                <MapPin size={32} className="text-primary/60" />
                            </div>
                            <h3 className="text-xl font-bold text-primary mb-2">No trips yet</h3>
                            <p className="text-primary/60 mb-6 max-w-sm">
                                You haven’t planned any trips yet. Start your first journey today.
                            </p>
                            <Button variant="outline" className="text-sm">
                                Start Planning
                            </Button>
                        </div>
                    ) : (
                        // Trips List
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {trips.map((trip) => (
                                <div key={trip.id}
                                    onClick={() => navigate(`/trip/${trip.id}`)}
                                    className="bg-primary/5 border border-primary/10 rounded-xl p-6 hover:bg-primary/10 transition-all cursor-pointer group relative">
                                    <div className="flex justify-between items-start mb-4">
                                        <div className="w-10 h-10 rounded-full bg-background flex items-center justify-center">
                                            <MapPin size={20} className="text-primary" />
                                        </div>

                                        {/* Status Dropdown */}
                                        <div className="relative">
                                            <button
                                                onClick={(e) => toggleDropdown(e, trip.id)}
                                                className={`flex items-center gap-1 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider transition-colors border border-transparent hover:border-primary/10 ${trip.status === 'Planned' ? 'bg-accent/20 text-accent' : 'bg-green-500/20 text-green-500'
                                                    }`}
                                            >
                                                {trip.status}
                                                <svg className="w-3 h-3 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
                                            </button>

                                            {openDropdownId === trip.id && (
                                                <div className="absolute right-0 top-full mt-2 w-32 bg-background border border-primary/10 rounded-lg shadow-xl z-10 overflow-hidden animate-in fade-in zoom-in-95 duration-200">
                                                    <button
                                                        onClick={(e) => handleStatusChange(e, trip.id, 'Planned')}
                                                        className="w-full text-left px-4 py-2 text-xs font-bold uppercase tracking-wider text-accent hover:bg-primary/5 transition-colors"
                                                    >
                                                        Planned
                                                    </button>
                                                    <button
                                                        onClick={(e) => handleStatusChange(e, trip.id, 'Completed')}
                                                        className="w-full text-left px-4 py-2 text-xs font-bold uppercase tracking-wider text-green-500 hover:bg-primary/5 transition-colors"
                                                    >
                                                        Completed
                                                    </button>
                                                </div>
                                            )}
                                        </div>
                                    </div>

                                    <h3 className="text-xl font-bold text-primary mb-1">{trip.destination}</h3>
                                    <div className="flex items-center gap-2 text-primary/60 text-sm font-medium mb-6">
                                        <Calendar size={14} />
                                        {trip.startDate && trip.endDate && !isNaN(new Date(trip.startDate)) && !isNaN(new Date(trip.endDate)) ? (
                                            `${format(new Date(trip.startDate), 'MMM d, yyyy')} - ${format(new Date(trip.endDate), 'MMM d, yyyy')}`
                                        ) : (
                                            'Dates not set'
                                        )}
                                    </div>

                                    <div className="flex items-center text-primary font-bold text-sm tracking-widest uppercase group-hover:gap-2 transition-all">
                                        View Details <ArrowRight size={16} className="ml-1" />
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
