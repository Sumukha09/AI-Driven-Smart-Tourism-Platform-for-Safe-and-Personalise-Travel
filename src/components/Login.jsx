import React, { useState } from 'react';
import Button from './UI/Button';
import { useNavigate, Link } from 'react-router-dom';

const Login = () => {
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);
    const [formData, setFormData] = useState({
        email: '',
        password: ''
    });

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setLoading(true);

        // Mock JWT Authentication logic
        setTimeout(() => {
            const mockToken = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.mockTokenForDemoPurpose";
            localStorage.setItem('token', mockToken);

            // Mock fetching user or using existing
            const existingUser = JSON.parse(localStorage.getItem('user'));
            if (!existingUser || existingUser.email !== formData.email) {
                const nameFromEmail = formData.email.split('@')[0];
                const displayName = nameFromEmail.charAt(0).toUpperCase() + nameFromEmail.slice(1);
                localStorage.setItem('user', JSON.stringify({ name: displayName, email: formData.email }));
            }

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
                        Login
                    </h1>
                    <p className="text-primary/60 font-medium">
                        Welcome back
                    </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="space-y-2">
                        <label className="text-xs uppercase font-bold tracking-widest text-primary/70 ml-1">
                            Email
                        </label>
                        <input
                            type="email"
                            name="email"
                            required
                            className="w-full bg-primary/5 border border-primary/10 rounded-lg px-4 py-3 text-primary outline-none focus:border-primary/40 focus:bg-primary/10 transition-all placeholder:text-primary/30"
                            placeholder="name@example.com"
                            value={formData.email}
                            onChange={handleChange}
                        />
                    </div>

                    <div className="space-y-2">
                        <div className="flex justify-between items-center ml-1">
                            <label className="text-xs uppercase font-bold tracking-widest text-primary/70">
                                Password
                            </label>
                            <Link to="/forgot-password" className="text-xs font-bold text-accent hover:underline">
                                Forgot password?
                            </Link>
                        </div>
                        <input
                            type="password"
                            name="password"
                            required
                            className="w-full bg-primary/5 border border-primary/10 rounded-lg px-4 py-3 text-primary outline-none focus:border-primary/40 focus:bg-primary/10 transition-all placeholder:text-primary/30"
                            placeholder="••••••••"
                            value={formData.password}
                            onChange={handleChange}
                        />
                    </div>

                    <Button
                        variant="primary"
                        className="w-full mt-2"
                        type="submit"
                        disabled={loading}
                    >
                        {loading ? 'Logging In...' : 'Log In'}
                    </Button>
                </form>

                <div className="mt-8 text-center">
                    <p className="text-sm text-primary/60">
                        Don't have an account?{' '}
                        <Link to="/register" className="font-bold text-primary hover:text-accent transition-colors">
                            Register
                        </Link>
                    </p>
                </div>
            </div>
        </div>
    );
};

export default Login;
