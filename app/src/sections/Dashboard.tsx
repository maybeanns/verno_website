import { useState, useEffect } from "react";
import { 
  Copy, RefreshCw, CreditCard, ShieldCheck, Zap, 
  Activity, ArrowUpRight, BarChart3, Settings, LogOut, CheckCircle2, Terminal
} from "lucide-react";
import { 
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer 
} from 'recharts';

/** MOCK DATA */
const usageData = [
  { name: 'Mon', usage: 12 },
  { name: 'Tue', usage: 19 },
  { name: 'Wed', usage: 15 },
  { name: 'Thu', usage: 28 },
  { name: 'Fri', usage: 22 },
  { name: 'Sat', usage: 35 },
  { name: 'Sun', usage: 42 }
];

const useUserData = () => {
    const [data, setData] = useState({
        plan: "Pro Plan",
        usage: 850,
        limit: 1000,
        requestsToday: 42,
        timeSaved: "12.5 hrs",
        apiKey: "sk-verno-9f8d7c6b5a412345",
        isLoading: true,
    });

    useEffect(() => {
        setTimeout(() => setData((prev) => ({ ...prev, isLoading: false })), 800);
    }, []);

    const regenerateKey = () => {
        const newKey = "sk-verno-" + Math.random().toString(36).substring(2, 16);
        setData((prev) => ({ ...prev, apiKey: newKey }));
    };

    return { ...data, regenerateKey };
};

const Dashboard = () => {
    const { plan, usage, limit, requestsToday, timeSaved, apiKey, isLoading, regenerateKey } = useUserData();
    const [copied, setCopied] = useState(false);
    const [showKey, setShowKey] = useState(false);

    const handleCopy = () => {
        navigator.clipboard.writeText(apiKey);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    if (isLoading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-[#0a0a0b]">
                <div className="relative w-16 h-16">
                    <div className="absolute inset-0 border-t-2 border-[#8b5cf6] rounded-full animate-spin"></div>
                    <div className="absolute inset-2 border-r-2 border-[#6366f1] rounded-full animate-spin reverse text-transparent"></div>
                </div>
            </div>
        );
    }

    const usagePercent = Math.min((usage / limit) * 100, 100);

    return (
        <div className="min-h-screen bg-[#0a0a0b] text-white selection:bg-purple-500/30 font-sans flex">
            {/* Sidebar */}
            <aside className="w-64 border-r border-white/10 hidden md:flex flex-col">
                <div className="p-6 flex items-center gap-2">
                    <Terminal className="w-6 h-6 text-purple-500" />
                    <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-indigo-400">Verno</span>
                </div>
                <nav className="flex-1 px-4 space-y-2 mt-4">
                    <button className="w-full flex items-center gap-3 px-4 py-2.5 rounded-lg bg-white/5 text-purple-400 font-medium border border-white/5 transition-colors">
                        <Activity className="w-4 h-4" /> Overview
                    </button>
                    <button className="w-full flex items-center gap-3 px-4 py-2.5 rounded-lg text-gray-400 hover:text-gray-200 hover:bg-white/5 transition-colors">
                        <BarChart3 className="w-4 h-4" /> Usage
                    </button>
                    <button className="w-full flex items-center gap-3 px-4 py-2.5 rounded-lg text-gray-400 hover:text-gray-200 hover:bg-white/5 transition-colors">
                        <ShieldCheck className="w-4 h-4" /> API Keys
                    </button>
                    <button className="w-full flex items-center gap-3 px-4 py-2.5 rounded-lg text-gray-400 hover:text-gray-200 hover:bg-white/5 transition-colors">
                        <Settings className="w-4 h-4" /> Settings
                    </button>
                </nav>
                <div className="p-4 border-t border-white/10">
                    <button className="w-full flex items-center gap-3 px-4 py-2 rounded-lg text-gray-400 hover:text-red-400 hover:bg-red-500/10 transition-colors">
                        <LogOut className="w-4 h-4" /> Sign Out
                    </button>
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-1 overflow-y-auto">
                <div className="max-w-5xl mx-auto p-6 lg:p-10 space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
                    
                    {/* Header */}
                    <header className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                        <div>
                            <h1 className="text-3xl font-bold tracking-tight">Welcome back, Developer</h1>
                            <p className="text-gray-400 mt-1">Here's what's happening with your Verno instances today.</p>
                        </div>
                        <div className="flex items-center gap-3 bg-white/5 px-4 py-2 rounded-full border border-white/10 backdrop-blur-md">
                            <span className="flex h-2 w-2 rounded-full bg-green-500 animate-pulse"></span>
                            <span className="text-sm font-medium text-gray-300">All Systems Operational</span>
                        </div>
                    </header>

                    {/* Stats Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div className="bg-[#121214] border border-white/5 rounded-2xl p-6 relative overflow-hidden group hover:border-purple-500/50 transition-colors">
                            <div className="absolute top-0 right-0 w-32 h-32 bg-purple-500/10 blur-3xl rounded-full translate-x-10 -translate-y-10 group-hover:bg-purple-500/20 transition-all"></div>
                            <div className="flex items-center gap-3 mb-2 text-gray-400">
                                <Zap className="w-4 h-4 text-purple-400" />
                                <span className="text-sm font-medium">Fast Requests Today</span>
                            </div>
                            <h3 className="text-3xl font-bold">{requestsToday}</h3>
                            <p className="text-xs text-green-400 mt-2 flex items-center gap-1"><ArrowUpRight className="w-3 h-3"/> +14% from yesterday</p>
                        </div>
                        
                        <div className="bg-[#121214] border border-white/5 rounded-2xl p-6 relative overflow-hidden group hover:border-indigo-500/50 transition-colors">
                            <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/10 blur-3xl rounded-full translate-x-10 -translate-y-10 group-hover:bg-indigo-500/20 transition-all"></div>
                            <div className="flex items-center gap-3 mb-2 text-gray-400">
                                <Activity className="w-4 h-4 text-indigo-400" />
                                <span className="text-sm font-medium">Estimated Time Saved</span>
                            </div>
                            <h3 className="text-3xl font-bold">{timeSaved}</h3>
                            <p className="text-xs text-gray-500 mt-2">Across 3 projects</p>
                        </div>

                        <div className="bg-gradient-to-br from-purple-600 to-indigo-700 rounded-2xl p-6 relative overflow-hidden shadow-lg shadow-purple-900/20">
                            <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-overlay"></div>
                            <div className="relative z-10">
                                <div className="flex items-center justify-between mb-2">
                                    <div className="flex items-center gap-3 text-white/90">
                                        <CreditCard className="w-4 h-4" />
                                        <span className="text-sm font-medium uppercase tracking-wider">{plan}</span>
                                    </div>
                                    <span className="px-2 py-0.5 rounded text-xs font-bold bg-white/20">ACTIVE</span>
                                </div>
                                <h3 className="text-3xl font-bold mt-1 text-white">{usage} <span className="text-lg font-normal text-white/70">/ {limit}</span></h3>
                                <p className="text-xs text-white/80 mt-1">Premium generations remaining</p>
                                
                                <div className="mt-4 h-1.5 w-full bg-black/20 rounded-full overflow-hidden">
                                    <div
                                        className="h-full bg-white rounded-full shadow-[0_0_10px_rgba(255,255,255,0.8)]"
                                        style={{ width: `${usagePercent}%` }}
                                    />
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                        {/* Chart Area */}
                        <div className="lg:col-span-2 bg-[#121214] border border-white/5 rounded-2xl p-6">
                            <div className="flex items-center justify-between mb-6">
                                <h2 className="text-lg font-semibold">Weekly Generations</h2>
                                <select className="bg-white/5 border border-white/10 rounded-md text-sm px-3 py-1.5 outline-none focus:border-purple-500 transition-colors">
                                    <option>Last 7 Days</option>
                                    <option>Last 30 Days</option>
                                </select>
                            </div>
                            <div className="h-[250px] w-full">
                                <ResponsiveContainer width="100%" height="100%">
                                    <AreaChart data={usageData} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
                                        <defs>
                                            <linearGradient id="colorUsage" x1="0" y1="0" x2="0" y2="1">
                                                <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.3}/>
                                                <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0}/>
                                            </linearGradient>
                                        </defs>
                                        <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                                        <XAxis dataKey="name" stroke="rgba(255,255,255,0.2)" fontSize={12} tickLine={false} axisLine={false} />
                                        <YAxis stroke="rgba(255,255,255,0.2)" fontSize={12} tickLine={false} axisLine={false} />
                                        <Tooltip 
                                            contentStyle={{ backgroundColor: '#18181b', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px' }}
                                            itemStyle={{ color: '#fff' }}
                                        />
                                        <Area type="monotone" dataKey="usage" stroke="#8b5cf6" strokeWidth={3} fillOpacity={1} fill="url(#colorUsage)" />
                                    </AreaChart>
                                </ResponsiveContainer>
                            </div>
                        </div>

                        <div className="space-y-6">
                            {/* API Key Section */}
                            <div className="bg-[#121214] border border-white/5 rounded-2xl p-6">
                                <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
                                    <ShieldCheck className="w-5 h-5 text-gray-400" /> Extension Key
                                </h2>
                                <p className="text-xs text-gray-400 mb-4 leading-relaxed">
                                    Paste this key into the Verno VS Code extension settings to link your dashboard.
                                </p>
                                
                                <div className="p-1 border border-white/10 rounded-lg bg-black/40 flex items-center">
                                    <input
                                        type={showKey ? "text" : "password"}
                                        value={apiKey}
                                        readOnly
                                        className="bg-transparent text-gray-300 font-mono text-xs w-full px-3 py-2 outline-none"
                                    />
                                    <button
                                        onClick={() => setShowKey(!showKey)}
                                        className="text-[10px] uppercase tracking-wider font-bold text-gray-500 hover:text-white px-2 transition-colors"
                                    >
                                        {showKey ? "Hide" : "Show"}
                                    </button>
                                </div>
                                
                                <div className="flex gap-2 mt-3">
                                    <button
                                        onClick={handleCopy}
                                        className="flex-1 flex items-center justify-center gap-2 py-2 bg-white/5 hover:bg-white/10 border border-white/5 rounded-lg text-sm font-medium transition-all group"
                                    >
                                        {copied ? <CheckCircle2 className="w-4 h-4 text-green-400" /> : <Copy className="w-4 h-4 text-gray-400 group-hover:text-white" />}
                                        {copied ? "Copied" : "Copy"}
                                    </button>
                                    <button
                                        onClick={regenerateKey}
                                        className="flex items-center justify-center p-2 bg-white/5 hover:bg-white/10 border border-white/5 rounded-lg text-gray-400 hover:text-white transition-all group"
                                        title="Rotate Key"
                                    >
                                        <RefreshCw className="w-4 h-4 group-hover:rotate-180 transition-transform duration-500" />
                                    </button>
                                </div>
                            </div>

                            {/* Integrations */}
                            <div className="bg-[#121214] border border-white/5 rounded-2xl p-6">
                                <h2 className="text-lg font-semibold mb-4 text-white">Integrations</h2>
                                <div className="space-y-3">
                                    <div className="flex items-center justify-between p-3 rounded-lg border border-white/5 bg-white/[0.02]">
                                        <div className="flex items-center gap-3">
                                            <div className="w-8 h-8 rounded bg-blue-500/20 flex items-center justify-center">
                                                <span className="text-blue-400 font-bold text-xs">JIRA</span>
                                            </div>
                                            <div>
                                                <p className="text-sm font-medium">Atlassian Jira</p>
                                                <p className="text-[10px] text-gray-500">Connected</p>
                                            </div>
                                        </div>
                                        <div className="h-2 w-2 rounded-full bg-green-500"></div>
                                    </div>
                                    <div className="flex items-center justify-between p-3 rounded-lg border border-white/5 bg-white/[0.02] opacity-60">
                                        <div className="flex items-center gap-3">
                                            <div className="w-8 h-8 rounded bg-white/5 flex items-center justify-center">
                                                <span className="text-gray-400 font-bold text-xs">GH</span>
                                            </div>
                                            <div>
                                                <p className="text-sm font-medium">GitHub</p>
                                                <p className="text-[10px] text-gray-500">Not configured</p>
                                            </div>
                                        </div>
                                        <button className="text-[10px] font-bold text-gray-400 hover:text-white">CONNECT</button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
};

export default Dashboard;
