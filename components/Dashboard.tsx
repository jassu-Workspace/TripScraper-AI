import React, { useRef, useState } from 'react';
import { TripPlan, DayItinerary } from '../types';
import { 
  MapPin, DollarSign, ExternalLink, Star, TrendingUp, 
  Navigation, ChevronUp, ChevronDown,
  Ticket, AlertTriangle, Printer, Wallet, PieChart as PieIcon, Calendar,
  Plane, Train, Hotel, Utensils, Briefcase, Activity, Clock
} from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, Tooltip as RechartsTooltip, ResponsiveContainer, Cell, PieChart, Pie } from 'recharts';

// Declare html2pdf for TypeScript
declare var html2pdf: any;

interface DashboardProps {
  plan: TripPlan;
  onEdit: () => void;
}

// Helper component for consistent collapsible sections
const CollapsibleSection: React.FC<{
  title: string;
  icon: React.ReactNode;
  defaultOpen?: boolean;
  children: React.ReactNode;
  className?: string;
}> = ({ title, icon, defaultOpen = true, children, className = "" }) => {
  const [isOpen, setIsOpen] = useState(defaultOpen);

  return (
    <div className={`bg-white rounded-2xl border shadow-sm overflow-hidden ${className}`}>
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="w-full p-4 flex justify-between items-center bg-gray-50 hover:bg-gray-100 transition-colors border-b border-gray-100"
      >
        <div className="font-bold text-gray-700 flex items-center gap-2">
          {icon}
          {title}
        </div>
        {isOpen ? <ChevronUp size={18} className="text-gray-400" /> : <ChevronDown size={18} className="text-gray-400" />}
      </button>
      
      <div 
        className={`transition-all duration-300 ease-in-out ${isOpen ? 'max-h-[500px] opacity-100' : 'max-h-0 opacity-0'}`}
      >
        <div className="p-0">
          {children}
        </div>
      </div>
    </div>
  );
};

const getCategoryColor = (cat: string) => {
  switch (cat) {
    case 'TRAVEL': return 'bg-blue-100 text-blue-800 border-blue-200';
    case 'STAY': return 'bg-purple-100 text-purple-800 border-purple-200';
    case 'FOOD': return 'bg-orange-100 text-orange-800 border-orange-200';
    case 'BUSINESS': return 'bg-gray-100 text-gray-800 border-gray-300';
    default: return 'bg-green-100 text-green-800 border-green-200';
  }
};

const getCategoryIcon = (category: string) => {
  switch (category) {
    case 'TRAVEL': return <Plane size={14} />;
    case 'STAY': return <Hotel size={14} />;
    case 'FOOD': return <Utensils size={14} />;
    case 'BUSINESS': return <Briefcase size={14} />;
    case 'ACTIVITY': return <Activity size={14} />;
    default: return <Star size={14} />;
  }
};

const Dashboard: React.FC<DashboardProps> = ({ plan, onEdit }) => {
  const [selectedDay, setSelectedDay] = useState<number>(1);
  const printRef = useRef<HTMLDivElement>(null);

  const currentDay: DayItinerary | undefined = plan.days.find(d => d.day === selectedDay);

  const costData = plan.days.map(d => ({
    name: `Day ${d.day}`,
    cost: d.items.reduce((acc, item) => acc + item.cost, 0)
  }));

  // Calculate category breakdown
  const categoryDataRaw: Record<string, number> = {};
  plan.days.forEach(d => d.items.forEach(i => {
    categoryDataRaw[i.category] = (categoryDataRaw[i.category] || 0) + i.cost;
  }));
  const categoryData = Object.keys(categoryDataRaw).map(k => ({ name: k, value: categoryDataRaw[k] }));
  const COLORS = ['#6366f1', '#a855f7', '#f97316', '#10b981', '#64748b'];

  const handleExportPDF = () => {
    const element = printRef.current;
    if (!element) return;
    
    const opt = {
      margin: 0.5,
      filename: `TripScraper_${plan.destination}.pdf`,
      image: { type: 'jpeg', quality: 0.98 },
      html2canvas: { scale: 2 },
      jsPDF: { unit: 'in', format: 'letter', orientation: 'portrait' }
    };

    html2pdf().set(opt).from(element).save();
  };

  return (
    <div className="min-h-screen p-4 md:p-8 max-w-7xl mx-auto space-y-6" ref={printRef}>
      
      {/* 1. Header Section */}
      <div className="bg-white rounded-2xl p-6 shadow-sm border flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <span className="bg-indigo-100 text-indigo-700 px-3 py-1 rounded-full text-xs font-bold tracking-wide uppercase">
              Confirmed Plan
            </span>
            {plan.warnings && plan.warnings.length > 0 && (
              <span className="bg-amber-100 text-amber-700 px-3 py-1 rounded-full text-xs font-bold tracking-wide uppercase flex items-center gap-1">
                <AlertTriangle size={12} /> Adjusted
              </span>
            )}
          </div>
          <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight">Trip to {plan.destination}</h1>
          <p className="text-gray-500 mt-1 max-w-2xl">{plan.summary}</p>
        </div>
        
        <div className="flex gap-3 no-print w-full md:w-auto">
          <button onClick={handleExportPDF} className="flex-1 md:flex-none px-4 py-2 bg-white border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 flex items-center justify-center gap-2 font-medium transition-all">
            <Printer size={16} /> PDF
          </button>
          <button onClick={onEdit} className="flex-1 md:flex-none px-4 py-2 bg-white border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 font-medium transition-all">
            Edit
          </button>
          <div className="px-6 py-2 bg-indigo-600 rounded-lg text-white font-bold shadow-md flex items-center gap-2">
             <DollarSign size={18} />
             {plan.totalCost.toLocaleString()}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* 2. Main Itinerary Column (Left) */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* Day Navigation */}
          <div className="flex overflow-x-auto gap-3 pb-2 scrollbar-hide no-print sticky top-20 z-20 bg-gray-50/90 backdrop-blur-sm py-2">
            {plan.days.map(day => (
              <button
                key={day.day}
                onClick={() => setSelectedDay(day.day)}
                className={`flex-shrink-0 px-5 py-3 rounded-xl border-2 transition-all duration-200 shadow-sm ${
                  selectedDay === day.day 
                  ? 'bg-indigo-600 text-white border-indigo-600 shadow-indigo-200 scale-105' 
                  : 'bg-white text-gray-600 border-transparent hover:border-gray-200 hover:bg-gray-50'
                }`}
              >
                <div className={`text-xs opacity-80 mb-1 ${selectedDay === day.day ? 'text-indigo-100' : 'text-gray-400'}`}>Day {day.day}</div>
                <div className="font-bold whitespace-nowrap text-lg">{day.date}</div>
              </button>
            ))}
          </div>

          {/* Timeline Items */}
          <div className="bg-white rounded-2xl shadow-sm border p-6 min-h-[500px]">
            <div className="flex items-center justify-between border-b pb-6 mb-8">
              <h2 className="text-2xl font-bold text-gray-800 flex items-center gap-3">
                 <Calendar className="text-indigo-500" />
                 Itinerary
              </h2>
              <span className="text-sm text-gray-500 bg-gray-100 px-3 py-1 rounded-full">
                {currentDay?.items.length} Activities
              </span>
            </div>

            {currentDay ? (
              <div className="space-y-0 relative pl-4">
                {/* Connector Line */}
                <div className="absolute left-[85px] top-4 bottom-4 w-px bg-indigo-200 border-l border-dashed border-indigo-300"></div>

                {currentDay.items.map((item, idx) => (
                  <div key={idx} className="relative flex gap-6 group mb-8 last:mb-0">
                    {/* Time Column */}
                    <div className="w-20 pt-1 flex-shrink-0 text-right z-10">
                      <div className="bg-white inline-block pl-2">
                        <span className="block text-sm font-bold text-indigo-900">{item.time.split('-')[0]}</span>
                        <span className="block text-xs text-gray-400 font-medium">{item.time.split('-')[1]}</span>
                      </div>
                    </div>

                    {/* Timeline Dot */}
                    <div className="absolute left-[80px] top-1.5 w-3 h-3 rounded-full border-2 border-white bg-indigo-600 z-10 shadow-sm ring-4 ring-indigo-50 group-hover:bg-indigo-500 transition-colors"></div>

                    {/* Card */}
                    <div className="flex-1 bg-white border border-gray-100 hover:border-indigo-200 rounded-xl p-5 transition-all hover:shadow-lg shadow-sm group-hover:translate-x-1">
                      <div className="flex justify-between items-start mb-3">
                         <div className={`text-xs px-2.5 py-1 rounded-md border font-bold tracking-wider flex items-center gap-1.5 ${getCategoryColor(item.category)}`}>
                           {getCategoryIcon(item.category)}
                           {item.category}
                         </div>
                         <div className="flex items-center gap-1.5 text-xs text-gray-400 font-medium bg-gray-50 px-2 py-1 rounded-full">
                           <TrendingUp size={12} />
                           {Math.floor(item.confidenceScore * 100)}% Match
                         </div>
                      </div>
                      
                      <h3 className="text-lg font-bold text-gray-900 leading-tight">{item.title}</h3>
                      <p className="text-sm text-gray-600 mt-2 leading-relaxed">{item.description}</p>
                      
                      <div className="mt-4 flex flex-wrap gap-3 text-sm text-gray-500">
                        {item.location && <div className="flex items-center gap-1.5 bg-gray-50 px-3 py-1.5 rounded-lg"><MapPin size={14} className="text-gray-400"/> {item.location}</div>}
                        {item.cost > 0 && <div className="flex items-center gap-1.5 bg-gray-50 px-3 py-1.5 rounded-lg"><DollarSign size={14} className="text-gray-400"/> ${item.cost}</div>}
                        {item.rating && <div className="flex items-center gap-1.5 bg-gray-50 px-3 py-1.5 rounded-lg"><Star size={14} className="text-yellow-400 fill-yellow-400" /> {item.rating}</div>}
                      </div>

                      {/* Source & Actions */}
                      <div className="mt-4 pt-4 border-t border-gray-100 flex justify-between items-center">
                        <div className="text-xs text-gray-400">
                          via <span className="font-medium text-gray-600">{item.sourceName}</span>
                        </div>
                        {item.actionLink && (
                          <a href={item.actionLink} target="_blank" rel="noopener noreferrer" className="no-print text-xs flex items-center gap-1.5 text-white bg-gray-900 px-4 py-2 rounded-lg hover:bg-gray-800 font-medium transition-colors shadow-sm">
                            Book Now <ExternalLink size={12} />
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-20 text-gray-400">No data for this day.</div>
            )}
          </div>
        </div>

        {/* 3. Sidebar Column (Right) */}
        <div className="space-y-6">

            {/* A. Digital Wallet (Collapsible) */}
            <CollapsibleSection title="Trip Wallet" icon={<Wallet size={18} className="text-indigo-600" />}>
               {plan.tickets && plan.tickets.length > 0 ? (
                  <div className="bg-slate-900 text-white p-5 space-y-4">
                        {plan.tickets.map((t, i) => (
                            <div key={i} className="bg-white text-slate-900 rounded-lg overflow-hidden shadow-md group hover:shadow-lg transition-all relative">
                                {/* Ticket Stub Look */}
                                <div className="absolute left-0 top-0 bottom-0 w-2 bg-indigo-500"></div>
                                <div className="absolute right-[-6px] top-[50%] w-3 h-3 bg-slate-900 rounded-full translate-y-[-50%]"></div>
                                <div className="absolute left-[-6px] top-[50%] w-3 h-3 bg-slate-900 rounded-full translate-y-[-50%]"></div>
                                
                                <div className="p-4 pl-6">
                                  <div className="flex justify-between items-start mb-2">
                                    <span className="text-[10px] font-bold uppercase tracking-widest text-indigo-600">{t.type} TICKET</span>
                                    <Ticket size={14} className="text-gray-300" />
                                  </div>
                                  <div className="font-bold text-sm leading-tight mb-2">{t.details}</div>
                                  <div className="bg-gray-100 rounded px-2 py-1 text-xs font-mono text-gray-600 inline-block">
                                    REF: {t.reference}
                                  </div>
                                </div>
                            </div>
                        ))}
                    
                    <button className="w-full mt-2 py-2 text-xs text-indigo-200 hover:text-white border border-indigo-200/20 rounded hover:bg-white/10 transition-colors flex items-center justify-center gap-2">
                         <ExternalLink size={12} /> Sync to Apple Wallet
                    </button>
                  </div>
               ) : (
                 <div className="p-4 text-sm text-gray-500 text-center">No tickets generated.</div>
               )}
            </CollapsibleSection>
          
          {/* B. Map Preview (Collapsible) */}
          <CollapsibleSection title="Destination Map" icon={<Navigation size={18} className="text-indigo-600" />}>
               <div className="relative h-48 bg-gray-100 group">
                  <img 
                    src={`https://picsum.photos/seed/${plan.destination}/600/400`} 
                    alt="Map" 
                    className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity" 
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                  <div className="absolute bottom-4 left-4 text-white">
                     <div className="text-xs font-medium opacity-90">Exploring</div>
                     <div className="font-bold text-lg flex items-center gap-1">
                        <MapPin size={16} className="text-indigo-400" /> {plan.destination}
                     </div>
                  </div>
               </div>
          </CollapsibleSection>

          {/* C. Budget Analytics (Collapsible) */}
          <CollapsibleSection title="Budget Breakdown" icon={<PieIcon size={18} className="text-indigo-600" />}>
             <div className="p-5">
                {/* Daily Bar Chart */}
                <div className="mb-6">
                  <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3">Daily Spend</h4>
                  <div className="h-32 w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={costData} margin={{top: 0, right: 0, bottom: 0, left: 0}}>
                        <XAxis dataKey="name" hide />
                        <YAxis hide />
                        <RechartsTooltip 
                          cursor={{fill: '#f3f4f6'}}
                          contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                          formatter={(value: number) => [`$${value}`, 'Cost']}
                        />
                        <Bar dataKey="cost" radius={[4, 4, 4, 4]}>
                          {costData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={index === selectedDay - 1 ? '#4f46e5' : '#cbd5e1'} />
                          ))}
                        </Bar>
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                {/* Category Pie Chart */}
                <div>
                   <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">By Category</h4>
                   <div className="h-40 w-full flex items-center justify-center">
                      <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                          <Pie
                            data={categoryData}
                            cx="50%"
                            cy="50%"
                            innerRadius={30}
                            outerRadius={50}
                            paddingAngle={5}
                            dataKey="value"
                          >
                            {categoryData.map((entry, index) => (
                              <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                            ))}
                          </Pie>
                          <RechartsTooltip formatter={(value: number) => [`$${value}`, '']} />
                        </PieChart>
                      </ResponsiveContainer>
                      <div className="text-xs space-y-1">
                         {categoryData.map((entry, index) => (
                           <div key={index} className="flex items-center gap-2">
                              <div className="w-2 h-2 rounded-full" style={{backgroundColor: COLORS[index % COLORS.length]}}></div>
                              <span className="text-gray-600">{entry.name}</span>
                           </div>
                         ))}
                      </div>
                   </div>
                </div>
             </div>
          </CollapsibleSection>

        </div>
      </div>
    </div>
  );
};

export default Dashboard;