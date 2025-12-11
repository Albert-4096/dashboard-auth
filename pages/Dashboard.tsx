import React from 'react';
import { useAuth } from '../context/AuthContext';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts';
import { ArrowUpRight, TrendingUp, DollarSign, Activity, Calendar } from 'lucide-react';

const data = [
  { name: 'Jan', value: 4000, growth: 2400 },
  { name: 'Feb', value: 3000, growth: 1398 },
  { name: 'Mar', value: 2000, growth: 9800 },
  { name: 'Apr', value: 2780, growth: 3908 },
  { name: 'May', value: 1890, growth: 4800 },
  { name: 'Jun', value: 2390, growth: 3800 },
  { name: 'Jul', value: 3490, growth: 4300 },
];

export const Dashboard = () => {
  const { user } = useAuth();

  return (
    <div className="bg-stone-50 min-h-full pb-20">
      {/* Top Banner / Welcome Section */}
      <div className="bg-forest-900 text-white pt-10 pb-24 px-4 sm:px-6 lg:px-8 shadow-xl">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-forest-200 font-medium mb-2 uppercase tracking-wider text-xs sm:text-sm">Executive Overview</p>
          <h1 className="text-3xl sm:text-4xl font-bold text-white mb-2">
            Welcome back, <span className="text-forest-300">{user?.email}</span>
          </h1>
          <p className="text-forest-200/80 max-w-2xl mx-auto">
            Here are your latest insights for today. Performance metrics are looking strong.
          </p>
        </div>
      </div>

      {/* Dashboard Content Container - Negative Margin to overlap Banner */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 -mt-12">
        
        {/* Main Widget: Founder Insights */}
        <div className="bg-white rounded-2xl shadow-xl shadow-forest-900/5 overflow-hidden border border-stone-100 mb-8">
          <div className="p-6 border-b border-gray-100 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div>
              <h2 className="text-xl font-bold text-earth-900 flex items-center gap-2">
                <Activity className="text-forest-600" size={20} />
                Founder Insights
              </h2>
              <p className="text-sm text-gray-500 mt-1">Real-time revenue & growth analysis</p>
            </div>
            <div className="flex gap-2">
               <span className="px-3 py-1 bg-forest-50 text-forest-700 text-xs font-semibold rounded-full border border-forest-100">Live Data</span>
               <span className="px-3 py-1 bg-gray-50 text-gray-600 text-xs font-semibold rounded-full border border-gray-100 flex items-center gap-1"><Calendar size={12}/> This Month</span>
            </div>
          </div>
          
          <div className="p-6 grid lg:grid-cols-3 gap-8">
            {/* Chart Section */}
            <div className="lg:col-span-2 h-64 sm:h-80">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={data} margin={{ top: 10, right: 0, left: -20, bottom: 0 }}>
                  <defs>
                    <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#228B22" stopOpacity={0.1}/>
                      <stop offset="95%" stopColor="#228B22" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#9ca3af', fontSize: 12}} />
                  <YAxis axisLine={false} tickLine={false} tick={{fill: '#9ca3af', fontSize: 12}} />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#fff', border: 'none', borderRadius: '8px', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                    cursor={{ stroke: '#228B22', strokeWidth: 1, strokeDasharray: '5 5' }}
                  />
                  <Area type="monotone" dataKey="value" stroke="#228B22" strokeWidth={3} fillOpacity={1} fill="url(#colorValue)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>

            {/* Key Metrics Side Panel */}
            <div className="flex flex-col justify-center space-y-6">
              <div className="p-4 rounded-xl bg-stone-50 border border-stone-100">
                <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-gray-500 font-medium">Total Revenue</span>
                    <DollarSign size={16} className="text-terracotta-500" />
                </div>
                <div className="text-2xl font-bold text-earth-900">$124,500</div>
                <div className="flex items-center text-xs font-medium text-forest-600 mt-1">
                    <ArrowUpRight size={14} className="mr-1"/> +12.5% vs last month
                </div>
              </div>

              <div className="p-4 rounded-xl bg-stone-50 border border-stone-100">
                <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-gray-500 font-medium">Active Users</span>
                    <TrendingUp size={16} className="text-teal-600" />
                </div>
                <div className="text-2xl font-bold text-earth-900">8,432</div>
                <div className="flex items-center text-xs font-medium text-forest-600 mt-1">
                    <ArrowUpRight size={14} className="mr-1"/> +5.2% new signups
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Secondary Widgets Row */}
        <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-white p-6 rounded-xl shadow-md border border-gray-100">
                <h3 className="font-semibold text-earth-900 mb-4">System Status</h3>
                <div className="flex items-center justify-between py-2 border-b border-gray-50">
                    <span className="text-sm text-gray-600">API Uptime</span>
                    <span className="text-sm font-medium text-forest-600">99.99%</span>
                </div>
                <div className="flex items-center justify-between py-2 border-b border-gray-50">
                    <span className="text-sm text-gray-600">Database Latency</span>
                    <span className="text-sm font-medium text-forest-600">24ms</span>
                </div>
                <div className="flex items-center justify-between py-2">
                    <span className="text-sm text-gray-600">Auth Services</span>
                    <span className="text-sm font-medium text-forest-600">Operational</span>
                </div>
            </div>

            <div className="bg-gradient-to-br from-forest-800 to-forest-900 p-6 rounded-xl shadow-md text-white">
                <h3 className="font-semibold text-white mb-2">Pro Tip</h3>
                <p className="text-forest-100 text-sm mb-4 leading-relaxed">
                    "Consistent iteration beats delayed perfection. Use this dashboard to track daily improvements rather than waiting for monthly reports."
                </p>
                <button className="text-xs bg-white/10 hover:bg-white/20 text-white px-3 py-1.5 rounded transition-colors">
                    View More Tips
                </button>
            </div>
        </div>
      </div>
    </div>
  );
};