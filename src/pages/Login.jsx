import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import clsx from 'clsx';
import { PlayArrow, MusicNote } from '@mui/icons-material';

const Login = () => {
    const [step, setStep] = useState('mobile'); // 'mobile' or 'otp'
    const [mobile, setMobile] = useState('');
    const [otp, setOtp] = useState(['', '', '', '']);
    const { login } = useAuth();
    const navigate = useNavigate();

    const handleSendOtp = (e) => {
        e.preventDefault();
        if (mobile.length !== 10) {
            alert("Please enter a valid 10-digit mobile number");
            return;
        }
        // Simulate API call
        setTimeout(() => {
            alert(`OTP sent to ${mobile}. Use 1234`);
            setStep('otp');
        }, 500);
    };

    const handleVerifyOtp = (e) => {
        e.preventDefault();
        const enteredOtp = otp.join('');
        if (enteredOtp === '1234') {
            login(mobile);
            navigate('/'); // Redirect to Home
        } else {
            alert("Invalid OTP. Please try again.");
        }
    };

    const handleOtpChange = (element, index) => {
        if (isNaN(element.value)) return;

        const newOtp = [...otp];
        newOtp[index] = element.value;
        setOtp(newOtp);

        // Auto-focus next input
        if (element.nextSibling && element.value) {
            element.nextSibling.focus();
        }
    };

    return (
        <div className="min-h-screen relative flex items-center justify-center overflow-hidden bg-gray-900">

            {/* --- BACKGROUND ANIMATION --- */}
            <div className="absolute inset-0 z-0">
                <div className="absolute top-[-20%] left-[-10%] w-[600px] h-[600px] bg-purple-600 rounded-full blur-[150px] opacity-40 animate-pulse"></div>
                <div className="absolute bottom-[-10%] right-[-10%] w-[500px] h-[500px] bg-cyan-500 rounded-full blur-[150px] opacity-30"></div>
                {/* Grid Overlay */}
                <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20"></div>
            </div>

            {/* --- GLASS CARD --- */}
            <div className="relative z-10 w-full max-w-md p-6 mx-4">
                <div className="bg-white/10 backdrop-blur-2xl border border-white/20 rounded-3xl p-8 shadow-2xl relative overflow-hidden">

                    {/* Glow Effect */}
                    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-1 bg-gradient-to-r from-transparent via-cyan-400 to-transparent opacity-70"></div>

                    {/* --- LOGO SECTION --- */}
                    <div className="text-center mb-10">
                        <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-tr from-purple-600 to-cyan-400 shadow-lg shadow-purple-500/30 mb-4 animate-bounce-slow">
                            <MusicNote className="text-white text-4xl" />
                        </div>
                        <h1 className="text-3xl font-black text-white tracking-tight">
                            MyMusic
                        </h1>
                        <p className="text-gray-400 text-sm mt-1">Feel the Beat, Anywhere.</p>
                    </div>

                    {/* --- STEP 1: MOBILE INPUT --- */}
                    {step === 'mobile' && (
                        <form onSubmit={handleSendOtp} className="space-y-6 animate-fade-in">
                            <div className="space-y-2">
                                <label className="text-gray-300 text-sm font-medium ml-1">Mobile Number</label>
                                <div className="flex items-center gap-3 bg-black/20 border border-white/10 rounded-xl px-4 py-3 focus-within:ring-2 focus-within:ring-purple-500/50 transition-all">
                                    <span className="text-gray-400 font-bold">+91</span>
                                    <div className="w-[1px] h-5 bg-gray-600"></div>
                                    <input
                                        type="tel"
                                        placeholder="98765 43210"
                                        maxLength="10"
                                        className="bg-transparent border-none outline-none text-white w-full font-bold tracking-widest placeholder-gray-600"
                                        value={mobile}
                                        onChange={(e) => setMobile(e.target.value.replace(/\D/g, ''))} // Only numbers
                                        autoFocus
                                    />
                                </div>
                            </div>

                            <button
                                type="submit"
                                className="w-full bg-gradient-to-r from-purple-600 to-cyan-500 hover:from-purple-500 hover:to-cyan-400 text-white font-bold py-3.5 rounded-xl shadow-lg shadow-purple-500/25 transition-all active:scale-[0.98] flex items-center justify-center gap-2 group"
                            >
                                Send OTP
                                <span className="group-hover:translate-x-1 transition-transform">→</span>
                            </button>

                            <p className="text-center text-xs text-gray-500 mt-4">
                                By continuing, you agree to our Terms & Policy.
                            </p>
                        </form>
                    )}

                    {/* --- STEP 2: OTP INPUT --- */}
                    {step === 'otp' && (
                        <form onSubmit={handleVerifyOtp} className="space-y-6 animate-fade-in">
                            <div className="text-center mb-2">
                                <p className="text-gray-300 text-sm">Enter the code sent to</p>
                                <p className="text-cyan-400 font-bold tracking-wider">+91 {mobile}</p>
                            </div>

                            <div className="flex justify-center gap-3">
                                {otp.map((data, index) => (
                                    <input
                                        key={index}
                                        type="text"
                                        maxLength="1"
                                        className="w-12 h-14 bg-black/30 border border-white/10 rounded-xl text-center text-white text-2xl font-bold focus:border-cyan-400 focus:outline-none focus:ring-1 focus:ring-cyan-500/50 transition-all caret-cyan-400"
                                        value={data}
                                        onChange={(e) => handleOtpChange(e.target, index)}
                                        onFocus={(e) => e.target.select()}
                                    />
                                ))}
                            </div>

                            <button
                                type="submit"
                                className="w-full bg-white text-gray-900 font-bold py-3.5 rounded-xl shadow-lg hover:bg-gray-100 transition-all active:scale-[0.98]"
                            >
                                Verify & Login
                            </button>

                            <button
                                type="button"
                                onClick={() => setStep('mobile')}
                                className="w-full text-sm text-gray-400 hover:text-white transition-colors"
                            >
                                Edit Mobile Number
                            </button>
                        </form>
                    )}

                </div>
            </div>

            {/* --- FOOTER CREDIT --- */}
            <div className="absolute bottom-4 text-gray-600 text-xs font-medium">
                © 2026 MyMusic Inc.
            </div>

        </div>
    );
};

export default Login;
