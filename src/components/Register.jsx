import React, { useState } from 'react';
import Button from './UI/Button';
import { useNavigate, Link } from 'react-router-dom';
import { registerSchema } from '../utils/validation';

const Register = () => {
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: ''
    });
    const [errors, setErrors] = useState({});

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
        // Clear error when user starts typing
        if (errors[e.target.name]) {
            setErrors({
                ...errors,
                [e.target.name]: ''
            });
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        // Validate form
        const result = registerSchema.safeParse(formData);
        if (!result.success) {
            const fieldErrors = result.error.flatten().fieldErrors;
            setErrors({
                name: fieldErrors.name ? fieldErrors.name[0] : '',
                email: fieldErrors.email ? fieldErrors.email[0] : '',
                password: fieldErrors.password ? fieldErrors.password[0] : ''
            });
            return;
        }

        setLoading(true);

        // Mock Registration logic
        setTimeout(() => {
            const mockToken = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.mockTokenForRegister";
            const user = { name: formData.name, email: formData.email };
            localStorage.setItem('token', mockToken);
            localStorage.setItem('user', JSON.stringify(user));
            setLoading(false);
            navigate('/dashboard');
        }, 1500);
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-background px-4">
            <div className="w-full max-w-md bg-background border border-primary/10 rounded-xl shadow-2xl p-6 md:p-12 relative overflow-hidden">
                {/* Decorative Elements */}
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-primary to-transparent opacity-50"></div>

                <div className="text-center mb-10">
                    <h1 className="text-3xl font-black uppercase tracking-tighter text-primary mb-2">
                        Register
                    </h1>
                    <p className="text-primary/60 font-medium">
                        Create your account
                    </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="space-y-2">
                        <label className="text-xs uppercase font-bold tracking-widest text-primary/70 ml-1">
                            Full Name
                        </label>
                        <input
                            type="text"
                            name="name"
                            className={`w-full bg-primary/5 border rounded-lg px-4 py-3 text-primary outline-none focus:bg-primary/10 transition-all placeholder:text-primary/30 ${errors.name ? 'border-red-500 focus:border-red-500' : 'border-primary/10 focus:border-primary/40'}`}
                            placeholder="John Doe"
                            value={formData.name}
                            onChange={handleChange}
                        />
                        {errors.name && <p className="text-red-500 text-xs mt-1 ml-1">{errors.name}</p>}
                    </div>

                    <div className="space-y-2">
                        <label className="text-xs uppercase font-bold tracking-widest text-primary/70 ml-1">
                            Email
                        </label>
                        <input
                            type="email"
                            name="email"
                            className={`w-full bg-primary/5 border rounded-lg px-4 py-3 text-primary outline-none focus:bg-primary/10 transition-all placeholder:text-primary/30 ${errors.email ? 'border-red-500 focus:border-red-500' : 'border-primary/10 focus:border-primary/40'}`}
                            placeholder="name@example.com"
                            value={formData.email}
                            onChange={handleChange}
                        />
                        {errors.email && <p className="text-red-500 text-xs mt-1 ml-1">{errors.email}</p>}
                    </div>

                    <div className="space-y-2">
                        <label className="text-xs uppercase font-bold tracking-widest text-primary/70 ml-1">
                            Password
                        </label>
                        <input
                            type="password"
                            name="password"
                            className={`w-full bg-primary/5 border rounded-lg px-4 py-3 text-primary outline-none focus:bg-primary/10 transition-all placeholder:text-primary/30 ${errors.password ? 'border-red-500 focus:border-red-500' : 'border-primary/10 focus:border-primary/40'}`}
                            placeholder="••••••••"
                            value={formData.password}
                            onChange={handleChange}
                        />
                        {errors.password && <p className="text-red-500 text-xs mt-1 ml-1">{errors.password}</p>}
                    </div>

                    <Button
                        variant="primary"
                        className="w-full mt-2"
                        type="submit"
                        disabled={loading}
                    >
                        {loading ? 'Creating Account...' : 'Register'}
                    </Button>
                </form>

                <div className="mt-8 text-center">
                    <p className="text-sm text-primary/60">
                        Already have an account?{' '}
                        <Link to="/login" className="font-bold text-primary hover:text-accent transition-colors">
                            Login
                        </Link>
                    </p>
                </div>
            </div>
        </div>
    );
};

export default Register;
