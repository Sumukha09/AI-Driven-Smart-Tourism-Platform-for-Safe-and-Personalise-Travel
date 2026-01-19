import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { MapPin, Calendar, ArrowLeft, Shield, AlertTriangle, Phone, Stethoscope, Building, Utensils, CheckCircle2, RefreshCw } from 'lucide-react';
import { format } from 'date-fns';
import Button from './UI/Button';
import { generateTravelPlan } from '../utils/api';

const SectionCard = ({ title, icon: Icon, children, className = "" }) => (
    <div className={`bg-primary/5 border border-primary/10 rounded-2xl p-6 ${className}`}>
        <div className="flex items-center gap-3 mb-4">
            <div className="bg-accent/10 p-2 rounded-lg text-accent">
                <Icon size={24} />
            </div>
            <h3 className="text-xl font-bold uppercase tracking-wide text-primary">{title}</h3>
        </div>
        {children}
    </div>
);

const TripDetails = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [trip, setTrip] = useState(null);
    const [parsedPlan, setParsedPlan] = useState(null);
    const [isRegenerating, setIsRegenerating] = useState(false);

    useEffect(() => {
        const storedTrips = JSON.parse(localStorage.getItem('allTrips') || '[]');
        const foundTrip = storedTrips.find(t => t.id.toString() === id);

        if (foundTrip) {
            setTrip(foundTrip);
            if (foundTrip.generatedPlan) {
                parseItinerary(foundTrip.generatedPlan);
            }
        } else {
            navigate('/dashboard');
        }
    }, [id, navigate]);

    // Parser for JSON output
    // Parser for text output with fallback
    const parseItinerary = (text) => {
        try {
            // Check if it's JSON (in case user has old trip data with JSON format)
            if (text.trim().startsWith('{')) {
                const data = JSON.parse(text);
                setParsedPlan({
                    overview: data.trip_overview?.summary || '',
                    itinerary: data.itinerary?.map(day => ({ title: day.title, activities: day.activities })) || [],
                    food: data.food_recommendations || [],
                    safety: Object.values(data.safety_insights || {}).filter(Boolean),
                    emergency: Object.values(data.emergency_info || {}).filter(Boolean),
                    checklist: data.checklist || [],
                    raw: null
                });
                return;
            }

            // Parse Text Format
            const sections = {
                overview: '',
                itinerary: [],
                food: [],
                safety: [],
                emergency: [],
                checklist: []
            };

            const extractSection = (header) => {
                const regex = new RegExp(`\\d\\.\\s*${header}[\\s\\S]*?(?=\\d\\.|$)`, 'i');
                const match = text.match(regex);
                return match ? match[0].replace(new RegExp(`^\\d\\.\\s*${header}`, 'i'), '').trim() : '';
            };

            // 1. Trip Overview
            const overviewText = extractSection('Trip Overview');
            sections.overview = overviewText.split(/2\./)[0].trim(); // Safety net

            // 2. Day-by-Day Itinerary
            const itineraryText = extractSection('Day-by-Day Itinerary');
            const dayMatches = itineraryText.matchAll(/Day\s*\d+:?[\s\S]*?(?=Day\s*\d+:?|$)/g);
            for (const match of dayMatches) {
                const dayContent = match[0].trim();
                const lines = dayContent.split('\n');
                const title = lines[0].trim();
                const activities = lines.slice(1).map(l => l.trim().replace(/^-\s*/, '')).filter(Boolean);
                sections.itinerary.push({ title, activities });
            }

            // 3. Food Recommendations
            const foodText = extractSection('Food Recommendations');
            sections.food = foodText.split('\n').filter(l => l.trim().startsWith('-')).map(l => l.trim().slice(1).trim());

            // 4. Safety Insights
            const safetyText = extractSection('Safety Insights');
            sections.safety = safetyText.split('\n').filter(l => l.trim().startsWith('-')).map(l => l.trim().slice(1).trim());

            // 5. Emergency Information
            const emergencyText = extractSection('Emergency Information');
            sections.emergency = emergencyText.split('\n').filter(l => l.trim().startsWith('-')).map(l => l.trim().slice(1).trim());

            // 6. Travel Checklist
            const checkText = extractSection('Travel Checklist');
            sections.checklist = checkText.split('\n').filter(l => l.trim().startsWith('-')).map(l => l.trim().slice(1).trim());

            setParsedPlan(sections);

        } catch (e) {
            console.error("Parsing error", e);
            // Fallback for raw text display
            setParsedPlan({
                overview: "Could not parse trip details.",
                itinerary: [],
                food: [],
                safety: [],
                emergency: [],
                checklist: [],
                raw: text
            });
        }
    };

    const handleRegenerate = async () => {
        setIsRegenerating(true);
        try {
            const response = await generateTravelPlan(trip);
            const newGeneratedPlan = response.data.travelPlan;

            // Update local state
            const updatedTrip = { ...trip, generatedPlan: newGeneratedPlan, generatedAt: new Date().toISOString() };
            setTrip(updatedTrip);
            parseItinerary(newGeneratedPlan);

            // Update LocalStorage
            const storedTrips = JSON.parse(localStorage.getItem('allTrips') || '[]');
            const newStoredTrips = storedTrips.map(t => t.id === trip.id ? updatedTrip : t);
            localStorage.setItem('allTrips', JSON.stringify(newStoredTrips));

        } catch (error) {
            console.error("Failed to regenerate trip:", error);
            alert("Failed to regenerate trip. Please try again.");
        } finally {
            setIsRegenerating(false);
        }
    };

    if (!trip) return null;

    return (
        <div className="min-h-screen bg-background pt-24 pb-12 px-6 md:px-12">
            <div className="max-w-6xl mx-auto">
                {/* Back Navigation & Stats */}
                <div className="flex justify-between items-center mb-8">
                    <button
                        onClick={() => navigate('/dashboard')}
                        className="flex items-center text-primary/60 hover:text-accent transition-colors font-medium"
                    >
                        <ArrowLeft size={20} className="mr-2" /> Back to Dashboard
                    </button>

                    <Button
                        variant="outline"
                        onClick={handleRegenerate}
                        disabled={isRegenerating}
                        className="group"
                    >
                        <RefreshCw size={16} className={`mr-2 group-hover:text-accent ${isRegenerating ? 'animate-spin' : ''}`} />
                        {isRegenerating ? 'Regenerating...' : 'Regenerate Trip'}
                    </Button>
                </div>

                {/* Header */}
                <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-12 animate-in fade-in slide-in-from-bottom-4">
                    <div>
                        <div className="flex items-center gap-3 mb-2">
                            <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${trip.status === 'Planned' ? 'bg-accent/20 text-accent' : 'bg-green-500/20 text-green-500'
                                }`}>
                                {trip.status}
                            </span>
                            <span className="text-primary/40 text-sm font-bold uppercase tracking-widest">{trip.tripType} Trip</span>
                        </div>
                        <h1 className="text-4xl md:text-6xl font-black uppercase tracking-tighter text-primary mb-4">
                            {trip.destination}
                        </h1>
                        <div className="flex items-center gap-2 text-primary/60 font-medium text-lg">
                            <Calendar size={20} />
                            {trip.startDate && trip.endDate &&
                                `${format(new Date(trip.startDate), 'MMM d, yyyy')} - ${format(new Date(trip.endDate), 'MMM d, yyyy')}`
                            }
                        </div>
                    </div>
                </div>

                {/* Main Content Grid */}
                <div className={`grid grid-cols-1 lg:grid-cols-3 gap-8 ${isRegenerating ? 'opacity-50 pointer-events-none grayscale' : ''} transition-all duration-500`}>

                    {/* Left Column: Itinerary (2/3 width) */}
                    <div className="lg:col-span-2 space-y-8">

                        {/* Overview Card */}
                        <div className="bg-gradient-to-br from-primary/5 to-primary/10 rounded-2xl p-8 border border-primary/10">
                            <h2 className="text-2xl font-bold uppercase tracking-tight text-primary mb-4">Trip Overview</h2>
                            <div className="prose prose-invert text-primary/80 whitespace-pre-line leading-relaxed">
                                {parsedPlan?.overview || trip.generatedPlan?.split('1. Trip Overview')[1]?.split('2. Day-by-Day')[0] || "No overview available."}
                            </div>
                        </div>

                        {/* Itinerary Timeline */}
                        <div>
                            <h2 className="text-2xl font-bold uppercase tracking-tight text-primary mb-6 flex items-center gap-3">
                                <span className="w-3 h-3 rounded-full bg-accent"></span>
                                Daily Itinerary
                            </h2>
                            <div className="space-y-6">
                                {parsedPlan?.itinerary?.map((day, idx) => (
                                    <div key={idx} className="bg-surface border border-primary/10 rounded-xl p-6 hover:border-accent/50 transition-colors">
                                        <h3 className="text-lg font-bold text-accent mb-4 border-b border-white/5 pb-2">{day.title}</h3>
                                        <ul className="space-y-3">
                                            {day.activities.map((act, actIdx) => (
                                                <li key={actIdx} className="flex items-start gap-3 text-primary/80">
                                                    <span className="w-1.5 h-1.5 bg-primary/40 rounded-full mt-2 flex-shrink-0"></span>
                                                    <span>{act}</span>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                )) || (
                                        <div className="bg-surface p-6 rounded-xl border border-primary/10">
                                            <p className="text-primary/60 italic">Itinerary parsing unavailable. Displaying raw text below.</p>
                                        </div>
                                    )}
                            </div>
                        </div>

                        {/* Fallback Raw Text if parsing fails completely */}
                        {parsedPlan?.raw && (
                            <div className="bg-black/20 p-6 rounded-xl font-mono text-xs text-primary/60 whitespace-pre-wrap">
                                {parsedPlan.raw}
                            </div>
                        )}
                    </div>

                    {/* Right Column: Info & Safety (1/3 width) */}
                    <div className="space-y-6">

                        {/* Safety Insights */}
                        <SectionCard title="Safety Insights" icon={Shield} className="bg-blue-500/5 border-blue-500/10">
                            <ul className="space-y-3">
                                {parsedPlan?.safety?.map((item, idx) => (
                                    <li key={idx} className="flex items-start gap-3 text-sm text-primary/80">
                                        <AlertTriangle size={14} className="mt-1 text-blue-400 shrink-0" />
                                        <span>{item}</span>
                                    </li>
                                )) || <p className="text-sm text-primary/60">No safety info available.</p>}
                            </ul>
                        </SectionCard>

                        {/* Emergency Info */}
                        <SectionCard title="Emergency Info" icon={Phone} className="bg-red-500/5 border-red-500/10">
                            <ul className="space-y-3">
                                {parsedPlan?.emergency?.map((item, idx) => (
                                    <li key={idx} className="flex items-start gap-3 text-sm text-primary/80">
                                        <Stethoscope size={14} className="mt-1 text-red-400 shrink-0" />
                                        <span>{item}</span>
                                    </li>
                                )) || <p className="text-sm text-primary/60">No emergency info available.</p>}
                            </ul>
                        </SectionCard>

                        {/* Food */}
                        <SectionCard title="Local Eats" icon={Utensils} className="bg-orange-500/5 border-orange-500/10">
                            <ul className="space-y-2">
                                {parsedPlan?.food?.map((item, idx) => (
                                    <li key={idx} className="flex items-start gap-2 text-sm text-primary/80">
                                        <span className="text-orange-400">•</span>
                                        <span>{item}</span>
                                    </li>
                                )) || <p className="text-sm text-primary/60">No food recommendations.</p>}
                            </ul>
                        </SectionCard>

                        {/* Checklist */}
                        <SectionCard title="Pack Checklist" icon={CheckCircle2} className="bg-green-500/5 border-green-500/10">
                            <div className="space-y-3">
                                {parsedPlan?.checklist?.map((item, idx) => (
                                    <label key={idx} className="flex items-start gap-3 text-sm text-primary/80 cursor-pointer group">
                                        <input type="checkbox" className="mt-1 rounded border-primary/30 bg-primary/10 checked:bg-green-500 checked:border-green-500 transition-colors" />
                                        <span className="group-hover:text-primary transition-colors">{item}</span>
                                    </label>
                                )) || <p className="text-sm text-primary/60">No checklist items.</p>}
                            </div>
                        </SectionCard>

                    </div>
                </div>
            </div>
        </div>
    );
};

export default TripDetails;
