import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Calendar, Check, Plane, DollarSign, Activity, Home, Shield, Sparkles, Coins, Wallet, Gem, Coffee, Footprints, Zap, Building2, Palmtree, Tent, ShieldCheck, ShieldAlert, Landmark, Waves, Mountain, ShoppingBag, Utensils, Scroll, Cpu } from 'lucide-react';
import Button from './UI/Button';
import { Label, Input, Select, Textarea, RadioCard, CheckboxCard } from './UI/Form';
import DatePicker from './UI/DatePicker';

// Components defined OUTSIDE to prevent re-rendering/focus loss
const Step1 = ({ formData, updateFormData }) => (
    <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-300">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
                <Label>Trip Name</Label>
                <Input
                    placeholder="e.g. Summer in Italy"
                    value={formData.tripName}
                    onChange={(e) => updateFormData('tripName', e.target.value)}
                />
            </div>
            <div>
                <Label>Destination</Label>
                <Input
                    placeholder="City, Country"
                    value={formData.destination}
                    onChange={(e) => updateFormData('destination', e.target.value)}
                />
            </div>

            <div>
                <Label>Start Date</Label>
                <DatePicker
                    date={formData.startDate}
                    setDate={(date) => updateFormData('startDate', date)}
                    placeholder="Pick start date"
                />
            </div>
            <div>
                <Label>End Date</Label>
                <DatePicker
                    date={formData.endDate}
                    setDate={(date) => updateFormData('endDate', date)}
                    placeholder="Pick end date"
                />
            </div>
        </div>

        <div>
            <Label>Trip Type</Label>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-2">
                {['Solo', 'Friends', 'Family', 'Couple'].map(type => (
                    <RadioCard
                        key={type}
                        label={type}
                        value={type}
                        selected={formData.tripType}
                        onChange={(val) => updateFormData('tripType', val)}
                    />
                ))}
            </div>
        </div>
    </div>
);

const Step2 = ({ formData, updateFormData }) => {
    const budgetOptions = [
        { label: 'Low', value: 'Low', icon: Coins, desc: 'Cost-conscious' },
        { label: 'Medium', value: 'Medium', icon: Wallet, desc: 'Balanced spending' },
        { label: 'Luxury', value: 'Luxury', icon: Gem, desc: 'High-end experience' }
    ];

    const paceOptions = [
        { label: 'Slow', value: 'Slow', icon: Coffee, desc: 'Relaxed & easy' },
        { label: 'Balanced', value: 'Balanced', icon: Footprints, desc: 'Moderate activity' },
        { label: 'Fast', value: 'Fast', icon: Zap, desc: 'Packed schedule' }
    ];

    return (
        <div className="space-y-8 animate-in fade-in slide-in-from-right-4 duration-300">
            <div>
                <Label>Budget Range</Label>
                <div className="grid grid-cols-3 gap-4 mt-2">
                    {budgetOptions.map(opt => (
                        <div
                            key={opt.value}
                            onClick={() => updateFormData('budget', opt.value)}
                            className={`cursor-pointer border rounded-xl p-4 flex flex-col items-center justify-center gap-2 transition-all duration-300 group ${formData.budget === opt.value
                                ? 'bg-accent border-accent text-background shadow-xl shadow-accent/20 scale-[1.02]'
                                : 'bg-primary/5 border-primary/10 text-primary/60 hover:bg-primary/10 hover:border-primary/30'
                                }`}
                        >
                            <opt.icon size={28} strokeWidth={1.5} />
                            <div className="text-center">
                                <span className="block text-sm font-bold uppercase tracking-wider">{opt.label}</span>
                                <span className={`text-[10px] uppercase tracking-widest opacity-60 ${formData.budget === opt.value ? 'text-background' : 'text-primary'}`}>
                                    {opt.desc}
                                </span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            <div>
                <Label>Travel Style</Label>
                <Select
                    placeholder="Select Travel Style"
                    value={formData.travelStyle}
                    onChange={(e) => updateFormData('travelStyle', e.target.value)}
                    options={[
                        { value: 'Adventure', label: 'Adventure' },
                        { value: 'Relaxation', label: 'Relaxation' },
                        { value: 'Culture', label: 'Culture' },
                        { value: 'Food', label: 'Food' },
                        { value: 'Nature', label: 'Nature' },
                        { value: 'Nightlife', label: 'Nightlife' },
                    ]}
                />
            </div>

            <div>
                <Label>Pace</Label>
                <div className="grid grid-cols-3 gap-4 mt-2">
                    {paceOptions.map(opt => (
                        <div
                            key={opt.value}
                            onClick={() => updateFormData('pace', opt.value)}
                            className={`cursor-pointer border rounded-xl p-4 flex flex-col items-center justify-center gap-2 transition-all duration-300 group ${formData.pace === opt.value
                                ? 'bg-accent border-accent text-background shadow-xl shadow-accent/20 scale-[1.02]'
                                : 'bg-primary/5 border-primary/10 text-primary/60 hover:bg-primary/10 hover:border-primary/30'
                                }`}
                        >
                            <opt.icon size={28} strokeWidth={1.5} />
                            <div className="text-center">
                                <span className="block text-sm font-bold uppercase tracking-wider">{opt.label}</span>
                                <span className={`text-[10px] uppercase tracking-widest opacity-60 ${formData.pace === opt.value ? 'text-background' : 'text-primary'}`}>
                                    {opt.desc}
                                </span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

const Step3 = ({ formData, updateFormData }) => {
    const accommodationOptions = [
        { label: 'Hostel', value: 'Hostel', icon: Tent, desc: 'Social & Budget' },
        { label: 'Hotel', value: 'Hotel', icon: Building2, desc: 'Comfort & Service' },
        { label: 'Resort', value: 'Resort', icon: Palmtree, desc: 'Luxury & Relax' },
        { label: 'Airbnb', value: 'Airbnb', icon: Home, desc: 'Local Living' },
    ];

    return (
        <div className="space-y-8 animate-in fade-in slide-in-from-right-4 duration-300">
            <div>
                <Label>Preferred Accommodation</Label>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-2">
                    {accommodationOptions.map(opt => (
                        <div
                            key={opt.value}
                            onClick={() => updateFormData('accommodation', opt.value)}
                            className={`cursor-pointer border rounded-xl p-4 flex flex-col items-center justify-center gap-2 transition-all duration-300 group ${formData.accommodation === opt.value
                                ? 'bg-accent border-accent text-background shadow-xl shadow-accent/20 scale-[1.02]'
                                : 'bg-primary/5 border-primary/10 text-primary/60 hover:bg-primary/10 hover:border-primary/30'
                                }`}
                        >
                            <opt.icon size={28} strokeWidth={1.5} />
                            <div className="text-center">
                                <span className="block text-sm font-bold uppercase tracking-wider">{opt.label}</span>
                                <span className={`text-[10px] uppercase tracking-widest opacity-60 ${formData.accommodation === opt.value ? 'text-background' : 'text-primary'}`}>
                                    {opt.desc}
                                </span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            <div>
                <Label>Transport Preference</Label>
                <Select
                    placeholder="Select Transport"
                    value={formData.transport}
                    onChange={(e) => updateFormData('transport', e.target.value)}
                    options={[
                        { value: 'Public Transport', label: 'Public Transport' },
                        { value: 'Rental Car', label: 'Rental Car' },
                        { value: 'Taxi / Ride Share', label: 'Taxi / Ride Share' },
                        { value: 'Walking', label: 'Walking' },
                    ]}
                />
            </div>
        </div>
    );
};

const Step4 = ({ formData, updateFormData }) => {
    const safetyOptions = [
        { label: 'Low risk', value: 'Low risk', icon: ShieldCheck, desc: 'Safe & Secure' },
        { label: 'Normal', value: 'Normal', icon: Shield, desc: 'Standard Precautions' },
        { label: 'Adventure', value: 'Adventure friendly', icon: ShieldAlert, desc: 'Off the beaten path' }
    ];

    return (
        <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-300">
            <div>
                <Label>Health Conditions (Optional)</Label>
                <Textarea
                    placeholder="Any allergies or conditions we should know about?"
                    value={formData.healthConditions}
                    onChange={(e) => updateFormData('healthConditions', e.target.value)}
                />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                    <Label>Emergency Contact Name</Label>
                    <Input
                        placeholder="Contact Name"
                        value={formData.emergencyName}
                        onChange={(e) => updateFormData('emergencyName', e.target.value)}
                    />
                </div>
                <div>
                    <Label>Emergency Contact Number</Label>
                    <Input
                        placeholder="Phone Number"
                        value={formData.emergencyNumber}
                        onChange={(e) => updateFormData('emergencyNumber', e.target.value)}
                    />
                </div>
            </div>

            <div>
                <Label>Safety Preference</Label>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-2">
                    {safetyOptions.map(opt => (
                        <div
                            key={opt.value}
                            onClick={() => updateFormData('safetyPreference', opt.value)}
                            className={`cursor-pointer border rounded-xl p-4 flex flex-col items-center justify-center gap-2 transition-all duration-300 group ${formData.safetyPreference === opt.value
                                ? 'bg-accent border-accent text-background shadow-xl shadow-accent/20 scale-[1.02]'
                                : 'bg-primary/5 border-primary/10 text-primary/60 hover:bg-primary/10 hover:border-primary/30'
                                }`}
                        >
                            <opt.icon size={28} strokeWidth={1.5} />
                            <div className="text-center">
                                <span className="block text-sm font-bold uppercase tracking-wider">{opt.label}</span>
                                <span className={`text-[10px] uppercase tracking-widest opacity-60 ${formData.safetyPreference === opt.value ? 'text-background' : 'text-primary'}`}>
                                    {opt.desc}
                                </span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

const Step5 = ({ formData, updateFormData, toggleInterest }) => {
    const interestOptions = [
        { label: 'Museums', value: 'Museums', icon: Landmark },
        { label: 'Beaches', value: 'Beaches', icon: Waves },
        { label: 'Mountains', value: 'Mountains', icon: Mountain },
        { label: 'Shopping', value: 'Shopping', icon: ShoppingBag },
        { label: 'Local Food', value: 'Local Food', icon: Utensils },
        { label: 'History', value: 'History', icon: Scroll },
        { label: 'Technology', value: 'Technology', icon: Cpu },
    ];

    return (
        <div className="space-y-8 animate-in fade-in slide-in-from-right-4 duration-300">
            <div>
                <Label>Interests</Label>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-2">
                    {interestOptions.map(opt => {
                        const isSelected = formData.interests.includes(opt.value);
                        return (
                            <div
                                key={opt.value}
                                onClick={() => toggleInterest(opt.value)}
                                className={`cursor-pointer border rounded-xl p-4 flex flex-col items-center justify-center gap-2 transition-all duration-300 group ${isSelected
                                    ? 'bg-accent border-accent text-background shadow-xl shadow-accent/20 scale-[1.02]'
                                    : 'bg-primary/5 border-primary/10 text-primary/60 hover:bg-primary/10 hover:border-primary/30'
                                    }`}
                            >
                                <opt.icon size={28} strokeWidth={1.5} />
                                <span className="text-sm font-bold uppercase tracking-wider text-center">{opt.label}</span>
                            </div>
                        );
                    })}
                </div>
            </div>

            <div>
                <Label>Special Requests</Label>
                <Textarea
                    placeholder="Any other details for your perfect trip..."
                    value={formData.specialRequests}
                    onChange={(e) => updateFormData('specialRequests', e.target.value)}
                />
            </div>
        </div>
    );
};

const Step6 = ({ formData }) => (
    <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-300">
        <h3 className="text-xl font-bold text-accent mb-4">Trip Summary</h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-primary/5 p-4 rounded-lg border border-primary/10">
                <span className="text-xs font-bold text-primary/50 uppercase tracking-widest block mb-1">Trip Name</span>
                <p className="text-lg font-bold">{formData.tripName || 'Untitled Trip'}</p>
            </div>
            <div className="bg-primary/5 p-4 rounded-lg border border-primary/10">
                <span className="text-xs font-bold text-primary/50 uppercase tracking-widest block mb-1">Destination</span>
                <p className="text-lg font-bold">{formData.destination || 'Not selected'}</p>
            </div>
            <div className="bg-primary/5 p-4 rounded-lg border border-primary/10">
                <span className="text-xs font-bold text-primary/50 uppercase tracking-widest block mb-1">Dates</span>
                <p className="text-lg font-bold">
                    {formData.startDate && formData.endDate
                        ? `${formData.startDate instanceof Date ? formData.startDate.toLocaleDateString() : formData.startDate} to ${formData.endDate instanceof Date ? formData.endDate.toLocaleDateString() : formData.endDate}`
                        : 'Dates not set'}
                </p>
            </div>
            <div className="bg-primary/5 p-4 rounded-lg border border-primary/10">
                <span className="text-xs font-bold text-primary/50 uppercase tracking-widest block mb-1">Type</span>
                <p className="text-lg font-bold">{formData.tripType || '-'}</p>
            </div>
        </div>

        <div className="bg-primary/5 p-6 rounded-lg border border-primary/10 mt-6">
            <span className="text-xs font-bold text-primary/50 uppercase tracking-widest block mb-4">Preferences Snapshot</span>
            <div className="flex flex-wrap gap-2">
                {formData.budget && <span className="bg-accent/20 text-accent px-3 py-1 rounded-full text-xs font-bold uppercase">{formData.budget} Budget</span>}
                {formData.pace && <span className="bg-primary/20 text-primary px-3 py-1 rounded-full text-xs font-bold uppercase">{formData.pace} Pace</span>}
                {formData.safetyPreference && <span className="bg-green-500/20 text-green-500 px-3 py-1 rounded-full text-xs font-bold uppercase">{formData.safetyPreference}</span>}
            </div>
            {formData.interests.length > 0 && (
                <div className="mt-4">
                    <span className="text-xs font-bold text-primary/50 uppercase tracking-widest block mb-2">Interests</span>
                    <div className="flex flex-wrap gap-2">
                        {formData.interests.map(i => (
                            <span key={i} className="bg-primary/10 px-2 py-1 rounded-md text-xs">{i}</span>
                        ))}
                    </div>
                </div>
            )}
        </div>
    </div>
);

import { generateTravelPlan } from '../utils/api';
import { Loader2 } from 'lucide-react';

const CreateTrip = () => {
    const navigate = useNavigate();
    const [step, setStep] = useState(1);
    const [isLoading, setIsLoading] = useState(false);
    const [formData, setFormData] = useState({
        // Step 1
        tripName: '',
        destination: '',
        startDate: '',
        endDate: '',
        tripType: '', // Solo, Friends, Family, Couple
        // Step 2
        budget: '', // Low, Medium, Luxury
        travelStyle: '', // Adventure, Relaxation, etc.
        pace: '', // Slow, Balanced, Fast
        // Step 3
        accommodation: '', // Hostel, Hotel, etc.
        transport: '', // Public, Rental, etc.
        // Step 4
        healthConditions: '',
        emergencyName: '',
        emergencyNumber: '',
        safetyPreference: '', // Low risk, Normal, Adventure
        // Step 5
        interests: [], // Array
        specialRequests: ''
    });

    const updateFormData = (key, value) => {
        setFormData(prev => ({ ...prev, [key]: value }));
    };

    const toggleInterest = (interest) => {
        setFormData(prev => {
            const current = prev.interests;
            if (current.includes(interest)) {
                return { ...prev, interests: current.filter(i => i !== interest) };
            } else {
                return { ...prev, interests: [...current, interest] };
            }
        });
    };

    const nextStep = () => setStep(prev => prev + 1);
    const prevStep = () => setStep(prev => prev - 1);

    const handleSubmit = async () => {
        setIsLoading(true);
        try {
            // Call Gemini API
            const response = await generateTravelPlan(formData);

            const newTrip = {
                id: Date.now(),
                ...formData,
                status: 'Planned',
                generatedPlan: response.data.travelPlan, // Store the AI generated plan
                generatedAt: response.data.generatedAt
            };

            const existingTrips = JSON.parse(localStorage.getItem('allTrips') || '[]');
            const updatedTrips = [...existingTrips, newTrip];
            localStorage.setItem('allTrips', JSON.stringify(updatedTrips));

            console.log("Trip Created & Saved:", newTrip);
            navigate('/dashboard');
        } catch (error) {
            console.error("Failed to generate trip:", error);
            alert("Failed to generate trip plan. Please try again.");
        } finally {
            setIsLoading(false);
        }
    };

    if (isLoading) {
        return (
            <div className="min-h-screen bg-background flex flex-col items-center justify-center p-4">
                <div className="text-center space-y-6 animate-in fade-in zoom-in duration-500">
                    <div className="relative">
                        <div className="w-24 h-24 rounded-full border-4 border-primary/10 border-t-accent animate-spin mx-auto"></div>
                        <div className="absolute inset-0 flex items-center justify-center">
                            <Plane className="text-accent animate-pulse" size={32} />
                        </div>
                    </div>
                    <div>
                        <h2 className="text-2xl font-black text-primary uppercase tracking-tight mb-2">
                            Curating your trip...
                        </h2>
                        <p className="text-primary/60 font-medium">
                            Our AI is finding the best spots in {formData.destination}
                        </p>
                    </div>
                </div>
            </div>
        );
    }

    // Main Render
    return (
        <div className="min-h-screen bg-background pt-24 pb-12 px-4 flex items-center justify-center">
            <div className="w-full max-w-4xl bg-surface border border-primary/10 clip-corner p-1 relative">
                <div className="bg-background w-full h-full p-6 md:p-12 relative overflow-hidden" style={{ clipPath: 'polygon(20px 0, 100% 0, 100% calc(100% - 20px), calc(100% - 20px) 100%, 0 100%, 0 20px)' }}>

                    {/* Header */}
                    <div className="mb-8">
                        <div className="flex items-center justify-between mb-4">
                            <h1 className="text-2xl md:text-4xl font-black uppercase tracking-tighter text-primary">
                                Create New Trip
                            </h1>
                            <span className="text-4xl font-black text-primary/10">0{step}</span>
                        </div>

                        {/* Progress Bar */}
                        <div className="w-full h-1 bg-primary/10 rounded-full overflow-hidden">
                            <div
                                className="h-full bg-accent transition-all duration-500 ease-out"
                                style={{ width: `${(step / 6) * 100}%` }}
                            ></div>
                        </div>
                        <div className="flex justify-between mt-2 text-[10px] font-bold uppercase tracking-widest text-primary/40">
                            <span>Basic Info</span>
                            <span>Review</span>
                        </div>
                    </div>

                    {/* Step Content */}
                    <div className="min-h-[300px]">
                        {step === 1 && <Step1 formData={formData} updateFormData={updateFormData} />}
                        {step === 2 && <Step2 formData={formData} updateFormData={updateFormData} />}
                        {step === 3 && <Step3 formData={formData} updateFormData={updateFormData} />}
                        {step === 4 && <Step4 formData={formData} updateFormData={updateFormData} />}
                        {step === 5 && <Step5 formData={formData} updateFormData={updateFormData} toggleInterest={toggleInterest} />}
                        {step === 6 && <Step6 formData={formData} />}
                    </div>

                    {/* Navigation Buttons */}
                    <div className="flex justify-between mt-12 pt-6 border-t border-primary/10">
                        {step > 1 ? (
                            <Button variant="outline" onClick={prevStep} className="px-6">
                                <ArrowLeft size={16} className="mr-2" /> Back
                            </Button>
                        ) : (
                            <Button variant="ghost" onClick={() => navigate('/dashboard')} className="px-6 text-primary/50 hover:text-red-500">
                                Cancel
                            </Button>
                        )}

                        {step < 6 ? (
                            <Button variant="primary" onClick={nextStep} className="px-8">
                                Next <ArrowRight size={16} className="ml-2" />
                            </Button>
                        ) : (
                            <Button variant="primary" onClick={handleSubmit} className="px-8 bg-accent text-white hover:bg-accent/90">
                                Create Trip <Check size={16} className="ml-2" />
                            </Button>
                        )}
                    </div>

                </div>
            </div>
        </div>
    );
};

export default CreateTrip;
