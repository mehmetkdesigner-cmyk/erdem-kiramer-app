import React, { useState, useEffect } from 'react';
import { 
  User, Lock, ChevronRight, Scissors, Calendar, Users, LogOut, Bell, Menu, 
  CreditCard, Banknote, ChevronDown, ChevronUp, Phone, ArrowLeft, History, 
  FileText, Search, X, FileBarChart, UserCheck, TrendingUp, Wallet, Clock, 
  Percent, Calculator, CheckCircle2, Edit2, Save, RefreshCcw, Sun, Moon, 
  Plus, Trash2, CalendarPlus, LogIn, CalendarClock, 
  UserPlus, StickyNote, ChevronLeft, PieChart, AlertCircle, EyeOff, LayoutDashboard 
} from 'lucide-react';

// --- Global Styles ---
const GlobalStyles = () => (
  <style>
    {`
      @import url('https://fonts.googleapis.com/css2?family=Montserrat:wght@300;400;500;600&family=Playfair+Display:ital,wght@0,400;0,600;1,400&display=swap');
      
      @keyframes fadeIn {
        from { opacity: 0; transform: translateY(10px); }
        to { opacity: 1; transform: translateY(0); }
      }
      
      @keyframes slideUp {
        from { transform: translateY(100%); opacity: 0; }
        to { transform: translateY(0); opacity: 1; }
      }

      .animate-fade-in {
        animation: fadeIn 0.6s ease-out forwards;
      }
      
      .animate-slide-up {
        animation: slideUp 0.4s cubic-bezier(0.16, 1, 0.3, 1) forwards;
      }
      
      .scrollbar-hide::-webkit-scrollbar {
          display: none;
      }
      .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
      }
      
      input[type=number]::-webkit-inner-spin-button, 
      input[type=number]::-webkit-outer-spin-button { 
        -webkit-appearance: none; 
        margin: 0; 
      }
      
      .dark-calendar-picker::-webkit-calendar-picker-indicator {
          filter: invert(1);
          cursor: pointer;
      }
    `}
  </style>
);

// --- Data & Helpers ---
const SERVICE_MENU = {
  "Makyaj": [
    { name: "Makyaj", price: 3250 },
    { name: "Günlük Makyaj", price: 2750 },
    { name: "Kaş", price: 1200 },
    { name: "Dudak Üstü", price: 500 },
    { name: "Kirpik Takma", price: 1500 },
    { name: "Kirpik Boyama", price: 1200 },
    { name: "Kirpik Lifting", price: 4000 },
    { name: "Kaş Boyama", price: 1000 },
    { name: "Yüz Ağda", price: 1500 }
  ],
  "Saç": [
    { name: "Fön", price: 1200 },
    { name: "Maşa", price: 1800 },
    { name: "Kesim", price: 4000 },
    { name: "Kesim (Gökhan & Alper)", price: 5000 },
    { name: "Dip Boya", price: 5000 },
    { name: "Komple Boya", price: 6000 },
    { name: "Dip Açma", price: 8500 },
    { name: "Ön Röfle", price: 13000 },
    { name: "Bütün Röfle", price: 18000 },
    { name: "Renk Değişimi", price: 15000 },
    { name: "Boya Parlatma", price: 3500 },
    { name: "Nem ve Protein Bakım (Olaplex)", price: 3500 },
    { name: "Kısa Bakım", price: 2000 },
    { name: "Perma", price: 8500 },
    { name: "Topuz", price: 3000 },
    { name: "Keratin Botoks", price: 9000 },
    { name: "Keratin Pro", price: 12000 },
    { name: "Brazilian Blowout", price: 15000 },
    { name: "Bant Kaynak (1 Paket)", price: 10000 },
    { name: "Keratin Kaynak (1 Adet)", price: 200 }
  ]
};

const useThemeColors = (darkMode) => ({
    bg: darkMode ? 'bg-black' : 'bg-white',
    text: darkMode ? 'text-white' : 'text-zinc-900',
    textMuted: darkMode ? 'text-zinc-500' : 'text-zinc-500',
    textLight: darkMode ? 'text-zinc-400' : 'text-zinc-600',
    border: darkMode ? 'border-zinc-900' : 'border-zinc-200',
    cardBg: darkMode ? 'bg-zinc-950' : 'bg-zinc-50',
    cardHover: darkMode ? 'hover:border-zinc-700' : 'hover:border-zinc-300',
    inputBg: darkMode ? 'bg-zinc-900' : 'bg-zinc-100',
    inputBorder: darkMode ? 'border-zinc-800' : 'border-zinc-200',
    navBorder: darkMode ? 'border-zinc-900' : 'border-zinc-200',
    navBg: darkMode ? 'bg-black' : 'bg-white',
    highlight: darkMode ? 'text-white' : 'text-black',
    iconBg: darkMode ? 'bg-zinc-900' : 'bg-zinc-200',
    accentRed: 'text-red-700',
    scheduleCard: darkMode ? 'bg-zinc-900' : 'bg-zinc-50',
});

const initialCustomers = [
  { id: 1, name: 'Aslı Enver', phone: '0532 111 22 33', history: [{ date: '15 Kasım 2023', service: 'Dip Boya & Kesim', staff: 'Ersan', note: 'İnoa 6.1 (30g) + 6.0 (10g).' }] },
  { id: 2, name: 'Ayşe Yılmaz', phone: '0533 444 55 66', history: [{ date: '02 Aralık 2023', service: 'Röfle', staff: 'Volkan', note: 'Platin paket.' }] },
  { id: 3, name: 'Beren Saat', phone: '0535 777 88 99', history: [] },
  { id: 4, name: 'Burcu Esmersoy', phone: '0536 999 00 11', history: [] },
  { id: 5, name: 'Cansu Dere', phone: '0537 222 33 44', history: [{ date: '10 Ocak 2024', service: 'Kesim', staff: 'Savaş', note: 'Katlı kesim.' }] },
  { id: 6, name: 'Demet Özdemir', phone: '0538 555 66 77', history: [] },
  { id: 7, name: 'Elçin Sangu', phone: '0539 888 99 00', history: [{ date: '12 Aralık 2023', service: 'Bakır Boya', staff: 'Abdullah', note: 'Igora 7.77.' }]},
  { id: 8, name: 'Hande Erçel', phone: '0541 111 22 33', history: [] },
  { id: 9, name: 'Serenay Sarıkaya', phone: '0542 333 44 55', history: [] },
  { id: 10, name: 'Zeynep Bastık', phone: '0543 666 77 88', history: [] },
].sort((a, b) => a.name.localeCompare(b.name));

const initialDailyTransactions = [
    { id: 101, time: '10:00', customer: 'Ayşe Yılmaz', service: 'Kesim & Boya', staff: 'Ersan', price: 3500, discount: 0, method: 'card' },
    { id: 102, time: '11:30', customer: 'Zeynep Kaya', service: 'Fön', staff: 'Kenan', price: 400, discount: 0, method: 'cash' },
    { id: 103, time: '12:15', customer: 'Merve Boluğur', service: 'Manikür', staff: 'Nazlı', price: 600, discount: 50, method: 'card' },
    { id: 104, time: '13:00', customer: 'Elif Demir', service: 'Dip Boya', staff: 'Savaş', price: 1200, discount: 0, method: 'card' },
    { id: 105, time: '14:45', customer: 'Seda Çelik', service: 'Keratin Bakım', staff: 'Hakan', price: 2000, discount: 0, method: 'cash' },
    { id: 106, time: '16:00', customer: 'Gamze Öztürk', service: 'Kesim', staff: 'Volkan', price: 1000, discount: 400, method: 'card' },
];

const initialActiveTickets = [
    { id: 201, customer: 'Bülent Ersoy', staff: 'Abdullah', startTime: '14:30', services: [{ name: 'Dip Boya', price: 2500 }, { name: 'Fön', price: 1200 }] },
    { id: 202, customer: 'Sibel Can', staff: 'Suna', startTime: '15:15', services: [{ name: 'Manikür', price: 600 }, { name: 'Pedikür', price: 800 }] },
    { id: 203, customer: 'Eda Ece', staff: 'Gökhan', startTime: '16:00', services: [{ name: 'Röfle', price: 4500 }] },
    { id: 204, customer: 'Afra Saraçoğlu', staff: 'Alper', startTime: '16:20', services: [{ name: 'Kaş Tasarım', price: 400 }] },
];

const getTodayDateString = () => new Date().toISOString().split('T')[0];

const initialAppointments = [
    { id: 301, date: getTodayDateString(), time: '10:00', apm: 'AM', name: 'Ayşe Yılmaz', service: 'Kesim & Boya', services: [{ category: 'Saç', name: 'Kesim', price: 4000 }, { category: 'Saç', name: 'Dip Boya', price: 5000 }], staff: 'Ersan' },
    { id: 302, date: getTodayDateString(), time: '11:30', apm: 'AM', name: 'Zeynep Kaya', service: 'Fön', services: [{ category: 'Saç', name: 'Fön', price: 1200 }], staff: 'Kenan' },
    { id: 303, date: getTodayDateString(), time: '13:00', apm: 'PM', name: 'Elif Demir', service: 'Manikür', services: [{ category: 'Makyaj', name: 'Manikür', price: 600 }], staff: 'Nazlı' },
    { id: 304, date: getTodayDateString(), time: '14:30', apm: 'PM', name: 'Seda Çelik', service: 'Boya', services: [{ category: 'Saç', name: 'Komple Boya', price: 6000 }], staff: 'Savaş' },
    { id: 305, date: getTodayDateString(), time: '15:15', apm: 'PM', name: 'Gamze Öztürk', service: 'Kesim', services: [{ category: 'Saç', name: 'Kesim', price: 4000 }], staff: 'Volkan' },
    { id: 306, date: getTodayDateString(), time: '16:00', apm: 'PM', name: 'Beren Saat', service: 'Bakım', services: [{ category: 'Saç', name: 'Kısa Bakım', price: 2000 }], staff: 'Hakan' },
    { id: 307, date: getTodayDateString(), time: '17:00', apm: 'PM', name: 'Hande Erçel', service: 'Makyaj', services: [{ category: 'Makyaj', name: 'Makyaj', price: 3250 }], staff: 'Suna' },
    { id: 308, date: getTodayDateString(), time: '18:30', apm: 'PM', name: 'Serenay S.', service: 'Topuz', services: [{ category: 'Saç', name: 'Topuz', price: 3000 }], staff: 'Abdullah' },
];

const staffList = [
  { 
    id: 1, 
    name: 'Ersan', 
    photo: null, 
    initial: 'E', 
    short: 'Ersan', 
    status: 'active', 
    dailyTotal: '5.500 ₺', 
    monthlyTotal: '145.000 ₺', 
    dailyCount: 3, 
    monthlyCount: 65 
  },
  { 
    id: 2, 
    name: 'Volkan', 
    photo: null, 
    initial: 'V', 
    short: 'Volkan', 
    status: 'active', 
    dailyTotal: '4.200 ₺', 
    monthlyTotal: '110.000 ₺', 
    dailyCount: 4, 
    monthlyCount: 72 
  },
  { 
    id: 3, 
    name: 'Savaş', 
    photo: null, 
    initial: 'S', 
    short: 'Savaş', 
    status: 'active', 
    dailyTotal: '6.800 ₺', 
    monthlyTotal: '155.000 ₺', 
    dailyCount: 2, 
    monthlyCount: 58 
  },
  { 
    id: 4, 
    name: 'Kenan', 
    photo: null, 
    initial: 'K', 
    short: 'Kenan', 
    status: 'active', 
    dailyTotal: '3.900 ₺', 
    monthlyTotal: '95.000 ₺', 
    dailyCount: 3, 
    monthlyCount: 60 
  },
  { 
    id: 5, 
    name: 'Abdullah', 
    photo: null, 
    initial: 'A', 
    short: 'Abdullah', 
    status: 'active', 
    dailyTotal: '7.100 ₺', 
    monthlyTotal: '160.000 ₺', 
    dailyCount: 4, 
    monthlyCount: 70 
  },
  { 
    id: 6, 
    name: 'Hakan', 
    photo: null, 
    initial: 'H', 
    short: 'Hakan', 
    status: 'active', 
    dailyTotal: '5.200 ₺', 
    monthlyTotal: '130.000 ₺', 
    dailyCount: 3, 
    monthlyCount: 55 
  },
  { 
    id: 7, 
    name: 'Nazlı', 
    photo: null, 
    initial: 'N', 
    short: 'Nazlı', 
    status: 'active', 
    dailyTotal: '2.400 ₺', 
    monthlyTotal: '65.000 ₺', 
    dailyCount: 6, 
    monthlyCount: 140 
  },
  { 
    id: 8, 
    name: 'Suna', 
    photo: null, 
    initial: 'S', 
    short: 'Suna', 
    status: 'active', 
    dailyTotal: '2.100 ₺', 
    monthlyTotal: '58.000 ₺', 
    dailyCount: 5, 
    monthlyCount: 125 
  },
  { 
    id: 9, 
    name: 'Gökhan', 
    photo: null, 
    initial: 'G', 
    short: 'Gökhan', 
    status: 'active', 
    dailyTotal: '0 ₺', 
    monthlyTotal: '15.000 ₺', 
    dailyCount: 0, 
    monthlyCount: 20 
  },
  { 
    id: 10, 
    name: 'Alper', 
    photo: null, 
    initial: 'A', 
    short: 'Alper', 
    status: 'inactive', 
    dailyTotal: '0 ₺', 
    monthlyTotal: '12.000 ₺', 
    dailyCount: 0, 
    monthlyCount: 15 
  },
];
const WEEKLY_SCHEDULE = {
    'Pazartesi': { off: ['Suna'], duty: ['Ersan'], in10: ['Nazlı', 'Volkan', 'Savaş', 'Kenan'], in11: ['Abdullah', 'Hakan', 'Gökhan', 'Alper'] },
    'Salı': { off: ['Ersan'], duty: ['Volkan'], in10: ['Nazlı', 'Savaş', 'Kenan', 'Abdullah'], in11: ['Hakan', 'Suna', 'Gökhan', 'Alper'] },
    'Çarşamba': { off: ['Volkan'], duty: ['Savaş'], in10: ['Nazlı', 'Kenan', 'Abdullah', 'Hakan'], in11: ['Suna', 'Ersan', 'Gökhan', 'Alper'] },
    'Perşembe': { off: ['Savaş'], duty: ['Kenan'], in10: ['Nazlı', 'Abdullah', 'Hakan', 'Suna'], in11: ['Ersan', 'Volkan', 'Gökhan', 'Alper'] },
    'Cuma': { off: ['Kenan'], duty: ['Abdullah'], in10: ['Nazlı', 'Hakan', 'Suna', 'Ersan'], in11: ['Volkan', 'Savaş', 'Gökhan', 'Alper'] },
    'Cumartesi': { off: ['Abdullah'], duty: ['Hakan'], in10: ['Nazlı', 'Suna', 'Ersan', 'Volkan'], in11: ['Savaş', 'Kenan', 'Gökhan', 'Alper'] },
    'Pazar': { off: ['Hakan'], duty: ['Ersan'], in10: ['Nazlı', 'Volkan', 'Savaş', 'Kenan'], in11: ['Abdullah', 'Suna', 'Gökhan', 'Alper'] }
};

const DAYS = ['Pazartesi', 'Salı', 'Çarşamba', 'Perşembe', 'Cuma', 'Cumartesi', 'Pazar'];
const initialTotalsValue = initialDailyTransactions.reduce((acc, tx) => {
    acc.daily += tx.price;
    if(tx.method === 'cash') acc.cash += tx.price;
    if(tx.method === 'card') acc.card += tx.price;
    return acc;
}, { daily: 0, cash: 0, card: 0, discount: 450 });

const isTimeArrived = (timeStr) => {
    const now = new Date();
    const currentHour = now.getHours();
    const currentMinute = now.getMinutes();
    const [apptHour, apptMinute] = timeStr.split(':').map(Number);
    if (apptHour < currentHour) return true;
    if (apptHour === currentHour && apptMinute <= currentMinute) return true;
    return false;
};

const generateMockMonthlyData = () => {
    const data = [];
    const today = new Date();
    const year = today.getFullYear();
    const month = today.getMonth(); 
    for(let d = 1; d < today.getDate(); d++) {
        const total = Math.floor(Math.random() * (50000 - 35000 + 1) + 35000);
        const cashRatio = 0.3 + (Math.random() * 0.1);
        const cash = Math.floor(total * cashRatio);
        const card = total - cash;
        data.push({ id: `mock-${d}`, date: new Date(year, month, d).toLocaleDateString('tr-TR', { day: 'numeric', month: 'long' }), total, cash, card });
    }
    return data.reverse();
};

// --- Components ---

const CreateAppointmentModal = ({ onClose, onSave, customers, darkMode, currentUser }) => {
    const [name, setName] = useState('');
    const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
    const [time, setTime] = useState('');
    const [services, setServices] = useState([{ category: 'Saç', name: SERVICE_MENU['Saç'][0].name, price: SERVICE_MENU['Saç'][0].price }]);
    const initialStaff = currentUser && currentUser.type === 'staff' ? currentUser.short : staffList[0].short;
    const [staff, setStaff] = useState(initialStaff);
    const [phone, setPhone] = useState('');
    const [suggestions, setSuggestions] = useState([]);
    const [showSuggestions, setShowSuggestions] = useState(false);
    const theme = useThemeColors(darkMode);
    const isStaffUser = currentUser && currentUser.type === 'staff';

    const getTodayString = () => {
        const today = new Date();
        const year = today.getFullYear();
        const month = String(today.getMonth() + 1).padStart(2, '0');
        const day = String(today.getDate()).padStart(2, '0');
        return `${year}-${month}-${day}`;
    };

    const isToday = date === getTodayString();
    const isExistingCustomer = customers.some(c => c.name.toLowerCase() === name.toLowerCase());

    const handleNameChange = (e) => {
        const value = e.target.value;
        setName(value);
        if (value.length > 1) {
            const filtered = customers.filter(c => c.name.toLowerCase().includes(value.toLowerCase()));
            setSuggestions(filtered);
            setShowSuggestions(filtered.length > 0);
        } else {
            setShowSuggestions(false);
        }
    };

    const handleSelectSuggestion = (customerName) => {
        setName(customerName);
        setShowSuggestions(false);
    };

    const handleAddService = () => setServices([...services, { category: 'Saç', name: SERVICE_MENU['Saç'][0].name, price: SERVICE_MENU['Saç'][0].price }]);

    const handleRemoveService = (index) => {
        if (services.length > 1) {
            const updated = services.filter((_, i) => i !== index);
            setServices(updated);
        }
    };

    const handleServiceChange = (index, field, value) => {
        const updated = [...services];
        updated[index][field] = value;
        if (field === 'category') {
            const firstService = SERVICE_MENU[value][0];
            updated[index].name = firstService.name;
            updated[index].price = firstService.price;
            if (value === 'Makyaj' && !isStaffUser) {
                const nazli = staffList.find(s => s.name === 'Nazlı');
                if (nazli) setStaff(nazli.short);
            }
        } else if (field === 'name') {
            const selectedService = SERVICE_MENU[updated[index].category].find(s => s.name === value);
            if (selectedService) updated[index].price = selectedService.price;
        } else if (field === 'price') {
            updated[index].price = Number(value);
        }
        setServices(updated);
    };

    const handleSave = () => {
        const h = parseInt(time.split(':')[0], 10);
        const ampm = h >= 12 ? 'PM' : 'AM';
        const serviceString = services.map(s => s.name).join(' + ');
        onSave({ name, date, time, apm: ampm, service: serviceString, services, staff, isNew: !isExistingCustomer, phone: !isExistingCustomer ? `+90 ${phone}` : null });
    };

    return (
        <div className={`fixed inset-0 z-[100] flex items-end sm:items-center justify-center sm:p-4 animate-fade-in ${darkMode ? 'bg-black/80' : 'bg-zinc-900/50'} backdrop-blur-sm`}>
            <div className={`${darkMode ? 'bg-zinc-950 border-zinc-800' : 'bg-white border-zinc-200'} border w-full sm:max-w-md rounded-t-3xl sm:rounded-2xl overflow-hidden shadow-2xl flex flex-col max-h-[75vh]`}>
                <div className={`p-3 border-b ${theme.border} flex justify-between items-center shrink-0`}>
                    <h3 className={`${theme.text} font-serif text-base`}>Randevu Oluştur</h3>
                    <button onClick={onClose}><X className={`w-5 h-5 ${theme.textMuted}`} /></button>
                </div>
                <div className="p-4 space-y-4 overflow-y-auto scrollbar-hide">
                    <div className="relative z-20">
                        <label className={`text-[10px] ${theme.textMuted} uppercase tracking-widest block mb-1.5`}>Müşteri Adı</label>
                        <input type="text" value={name} onChange={handleNameChange} className={`w-full ${theme.inputBg} border ${theme.inputBorder} rounded-lg px-3 py-2.5 text-sm ${theme.text} focus:border-red-900 focus:outline-none`} placeholder="Ad Soyad" />
                        {showSuggestions && suggestions.length > 0 && (
                            <ul className={`absolute w-full mt-1 ${theme.cardBg} border ${theme.border} rounded-lg shadow-lg max-h-40 overflow-y-auto z-30`}>
                                {suggestions.map((customer) => (
                                    <li key={customer.id} onClick={() => handleSelectSuggestion(customer.name)} className={`px-4 py-3 hover:${darkMode ? 'bg-zinc-800' : 'bg-zinc-100'} cursor-pointer text-sm ${theme.text} border-b ${theme.border} last:border-0`}>
                                        <div className="font-medium">{customer.name}</div>
                                        <div className={`text-xs ${theme.textMuted}`}>{isStaffUser ? '05** *** ** **' : customer.phone}</div>
                                    </li>
                                ))}
                            </ul>
                        )}
                        {!isExistingCustomer && name.length > 2 && !showSuggestions && (
                            <div className="mt-4 animate-fade-in">
                                <div className="mb-3 flex items-center gap-2 text-green-600 bg-green-900/10 px-3 py-1.5 rounded-lg border border-green-900/20 w-fit"><UserPlus className="w-3 h-3" /><span className="text-[10px] font-medium">Yeni Müşteri Kaydı</span></div>
                                <label className={`text-[10px] ${theme.textMuted} uppercase tracking-widest block mb-1.5`}>Telefon Numarası</label>
                                <div className={`flex items-center gap-2 ${theme.inputBg} border ${theme.inputBorder} rounded-lg px-3 py-2.5`}>
                                    <span className={`${theme.textMuted} text-sm font-medium`}>+90</span>
                                    <input type="tel" value={phone} onChange={(e) => setPhone(e.target.value.replace(/\D/g, '').slice(0, 10))} className={`flex-1 bg-transparent text-sm ${theme.text} focus:outline-none`} placeholder="5XX XXX XX XX" />
                                </div>
                            </div>
                        )}
                    </div>
                    <div>
                         <label className={`text-[10px] ${theme.textMuted} uppercase tracking-widest block mb-1.5`}>Tarih & Saat</label>
                         <div className="flex gap-2">
                             <div className="flex-1 flex gap-2">
                                <input type="date" value={date} onChange={(e) => setDate(e.target.value)} className={`flex-1 ${theme.inputBg} border ${theme.inputBorder} rounded-lg px-3 py-2.5 text-sm ${theme.text} focus:border-red-900 focus:outline-none dark-calendar-picker`} />
                                <button onClick={() => setDate(getTodayString())} className={`px-3 py-2 rounded-lg text-xs font-medium ${isToday ? 'bg-red-800 text-white hover:bg-red-700' : (darkMode ? 'bg-zinc-800 text-white hover:bg-zinc-700' : 'bg-zinc-100 text-zinc-900 hover:bg-zinc-200')} transition-colors whitespace-nowrap`}>Bugün</button>
                             </div>
                             <input type="time" value={time} onChange={(e) => setTime(e.target.value)} className={`w-24 ${theme.inputBg} border ${theme.inputBorder} rounded-lg px-3 py-2.5 text-sm ${theme.text} focus:border-red-900 focus:outline-none`} />
                         </div>
                    </div>
                    <div>
                        <div className="flex justify-between items-center mb-2"><label className={`text-[10px] ${theme.textMuted} uppercase tracking-widest`}>İşlemler</label><button onClick={handleAddService} className="text-red-600 hover:text-red-500 text-[10px] font-medium flex items-center gap-1 bg-red-900/10 px-2 py-1 rounded-full"><Plus className="w-3 h-3" /> Ekle</button></div>
                        <div className="space-y-2">
                             {services.map((srv, idx) => (
                                <div key={idx} className={`p-2.5 rounded-xl border ${theme.border} ${theme.cardBg} relative group shadow-sm`}>
                                    <div className="flex gap-2 mb-2">
                                        <div className="relative flex-1">
                                             <select value={srv.category || 'Saç'} onChange={(e) => handleServiceChange(idx, 'category', e.target.value)} className={`w-full appearance-none ${theme.inputBg} border ${theme.inputBorder} rounded-lg pl-2 pr-6 py-1.5 text-xs font-medium ${theme.text} focus:outline-none`}>
                                                {Object.keys(SERVICE_MENU).map(cat => <option key={cat} value={cat}>{cat}</option>)}
                                            </select>
                                            <ChevronDown className={`w-3 h-3 absolute right-2 top-2 ${theme.textMuted} pointer-events-none`} />
                                        </div>
                                        <button onClick={() => handleRemoveService(idx)} className="text-zinc-500 hover:text-red-500 p-1.5 hover:bg-red-900/10 rounded-lg transition-colors"><Trash2 className="w-3.5 h-3.5" /></button>
                                    </div>
                                    <div className="flex gap-2 items-center">
                                        <div className="relative flex-1">
                                            <select value={srv.name} onChange={(e) => handleServiceChange(idx, 'name', e.target.value)} className={`w-full appearance-none ${theme.inputBg} border ${theme.inputBorder} rounded-lg pl-2 pr-6 py-2 text-xs ${theme.text} focus:outline-none`}>
                                                {SERVICE_MENU[srv.category || 'Saç'].map(m => <option key={m.name} value={m.name}>{m.name}</option>)}
                                            </select>
                                            <ChevronDown className={`w-3 h-3 absolute right-2 top-2.5 ${theme.textMuted} pointer-events-none`} />
                                        </div>
                                        <div className="relative w-20">
                                            <input type="number" value={srv.price} onChange={(e) => handleServiceChange(idx, 'price', e.target.value)} className={`w-full bg-transparent border-b ${theme.border} text-right text-xs py-2 ${theme.accentRed} focus:outline-none font-mono font-bold`} />
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                    <div>
                        <label className={`text-[10px] ${theme.textMuted} uppercase tracking-widest block mb-1.5`}>Personel</label>
                        <div className="relative">
                            <select value={staff} disabled={isStaffUser} onChange={(e) => setStaff(e.target.value)} className={`w-full appearance-none ${theme.inputBg} border ${theme.inputBorder} rounded-xl px-3 py-2.5 text-sm ${theme.text} focus:border-red-900 focus:outline-none ${isStaffUser ? 'opacity-50' : ''}`}>
                                {staffList.filter(s => s.status === 'active').map(s => <option key={s.id} value={s.short}>{s.name}</option>)}
                            </select>
                            <UserCheck className={`w-4 h-4 absolute right-3 top-3 ${theme.textMuted} pointer-events-none`} />
                        </div>
                    </div>
                </div>
                <div className={`p-3 border-t ${theme.border} ${theme.bg} shrink-0 pb-10 sm:pb-4`}> 
                    <button onClick={handleSave} className="w-full bg-red-800 hover:bg-red-700 text-white h-12 rounded-xl font-medium transition-all shadow-lg shadow-red-900/20 active:scale-[0.98] flex items-center justify-center gap-2 text-sm">
                        {isExistingCustomer ? <><CalendarPlus className="w-4 h-4" /> Randevu Oluştur</> : <><UserPlus className="w-4 h-4" /> Müşteriyi Kaydet ve Randevu Oluştur</>}
                    </button>
                </div>
            </div>
        </div>
    );
};

const EditAppointmentModal = ({ appointment, onClose, onSave, darkMode }) => {
    const initialServices = typeof appointment.service === 'string' ? [{ name: appointment.service, price: 0, category: 'Saç' }] : appointment.services || [{ name: '', price: 0, category: 'Saç' }];
    const [services, setServices] = useState(initialServices);
    const [staff, setStaff] = useState(appointment.staff);
    const theme = useThemeColors(darkMode);

    const handleAddService = () => setServices([...services, { category: 'Saç', name: SERVICE_MENU['Saç'][0].name, price: SERVICE_MENU['Saç'][0].price }]);
    const handleRemoveService = (index) => setServices(services.filter((_, i) => i !== index));
    const handleServiceChange = (index, field, value) => {
        const updated = [...services];
        updated[index][field] = value;
        if (field === 'category') {
            const firstService = SERVICE_MENU[value][0];
            updated[index].name = firstService.name;
            updated[index].price = firstService.price;
        } else if (field === 'name') {
            const selectedService = SERVICE_MENU[updated[index].category].find(s => s.name === value);
            if (selectedService) updated[index].price = selectedService.price;
        } else if (field === 'price') {
            updated[index].price = Number(value);
        }
        setServices(updated);
    };
    const totalAmount = services.reduce((sum, s) => sum + Number(s.price), 0);

    return (
        <div className={`fixed inset-0 z-[100] flex items-end sm:items-center justify-center sm:p-4 animate-fade-in ${darkMode ? 'bg-black/80' : 'bg-zinc-900/50'} backdrop-blur-sm`}>
            <div className={`${darkMode ? 'bg-zinc-950 border-zinc-800' : 'bg-white border-zinc-200'} border w-full sm:max-w-md rounded-t-3xl sm:rounded-2xl overflow-hidden shadow-2xl flex flex-col max-h-[75vh]`}>
                <div className={`p-3 border-b ${theme.border} flex justify-between items-center shrink-0`}>
                    <h3 className={`${theme.text} font-serif text-base`}>Randevu Düzenle</h3>
                    <button onClick={onClose}><X className={`w-5 h-5 ${theme.textMuted}`} /></button>
                </div>
                <div className="p-4 space-y-4 overflow-y-auto scrollbar-hide">
                    <div>
                        <label className={`text-[10px] ${theme.textMuted} uppercase tracking-widest block mb-1.5`}>Müşteri</label>
                        <div className={`flex items-center gap-3 ${theme.inputBg} p-2.5 rounded-xl border ${theme.inputBorder}`}>
                             <div className={`w-9 h-9 rounded-full ${darkMode ? 'bg-black' : 'bg-white'} border ${theme.border} flex items-center justify-center font-serif ${theme.text} text-sm`}>{appointment.name.charAt(0)}</div>
                             <div><div className={`${theme.text} font-medium text-sm`}>{appointment.name}</div><div className={`${theme.textMuted} text-[10px] mt-0.5`}>{appointment.time}</div></div>
                        </div>
                    </div>
                    <div>
                        <div className="flex justify-between items-center mb-2"><label className={`text-[10px] ${theme.textMuted} uppercase tracking-widest`}>Yapılacak İşlemler</label><button onClick={handleAddService} className="text-red-600 hover:text-red-500 text-[10px] font-medium flex items-center gap-1 bg-red-900/10 px-2 py-1 rounded-full"><Plus className="w-3 h-3" /> Ekle</button></div>
                        <div className="space-y-2">
                            {services.map((srv, idx) => (
                                <div key={idx} className={`p-2.5 rounded-xl border ${theme.border} ${theme.cardBg} relative group shadow-sm`}>
                                    <div className="flex gap-2 mb-2">
                                        <div className="relative flex-1">
                                             <select value={srv.category || 'Saç'} onChange={(e) => handleServiceChange(idx, 'category', e.target.value)} className={`w-full appearance-none ${theme.inputBg} border ${theme.inputBorder} rounded-lg pl-2 pr-6 py-1.5 text-xs font-medium ${theme.text} focus:outline-none`}>
                                                {Object.keys(SERVICE_MENU).map(cat => <option key={cat} value={cat}>{cat}</option>)}
                                            </select>
                                            <ChevronDown className={`w-3 h-3 absolute right-2 top-2 ${theme.textMuted} pointer-events-none`} />
                                        </div>
                                        <button onClick={() => handleRemoveService(idx)} className="text-zinc-500 hover:text-red-500 p-1.5 hover:bg-red-900/10 rounded-lg transition-colors"><Trash2 className="w-3.5 h-3.5" /></button>
                                    </div>
                                    <div className="flex gap-2 items-center">
                                        <div className="relative flex-1">
                                            <select value={srv.name} onChange={(e) => handleServiceChange(idx, 'name', e.target.value)} className={`w-full appearance-none ${theme.inputBg} border ${theme.inputBorder} rounded-lg pl-2 pr-6 py-2 text-xs ${theme.text} focus:outline-none`}>
                                                {SERVICE_MENU[srv.category || 'Saç'].map(m => <option key={m.name} value={m.name}>{m.name}</option>)}
                                            </select>
                                            <ChevronDown className={`w-3 h-3 absolute right-2 top-2.5 ${theme.textMuted} pointer-events-none`} />
                                        </div>
                                        <div className="relative w-20">
                                            <input type="number" value={srv.price} onChange={(e) => handleServiceChange(idx, 'price', e.target.value)} className={`w-full bg-transparent border-b ${theme.border} text-right text-xs py-2 ${theme.accentRed} focus:outline-none font-mono font-bold`} />
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                        <div className="flex justify-end items-center mt-2 gap-2"><span className={`text-[10px] ${theme.textMuted}`}>Toplam:</span><span className={`${theme.text} font-bold text-sm font-mono`}>{totalAmount} ₺</span></div>
                    </div>
                    <div>
                        <label className={`text-[10px] ${theme.textMuted} uppercase tracking-widest block mb-1.5`}>Personel</label>
                        <div className="relative">
                            <select value={staff} onChange={(e) => setStaff(e.target.value)} className={`w-full appearance-none ${theme.inputBg} border ${theme.inputBorder} rounded-xl px-3 py-2.5 text-sm ${theme.text} focus:border-red-900 focus:outline-none`}>
                                {staffList.filter(s => s.status === 'active').map(s => <option key={s.id} value={s.short}>{s.name}</option>)}
                            </select>
                            <UserCheck className={`w-4 h-4 absolute right-3 top-3 ${theme.textMuted} pointer-events-none`} />
                        </div>
                    </div>
                </div>
                <div className={`p-3 border-t ${theme.border} ${theme.bg} shrink-0 pb-10 sm:pb-4`}> 
                    <button onClick={() => { const serviceString = services.map(s => s.name).join(' + '); onSave({ ...appointment, service: serviceString, services: services, staff }); }} className="w-full bg-red-800 hover:bg-red-700 text-white h-12 rounded-xl font-medium transition-all shadow-lg shadow-red-900/20 active:scale-[0.98] flex items-center justify-center gap-2 text-sm">
                        <Save className="w-4 h-4" /> Kaydet
                    </button>
                </div>
            </div>
        </div>
    );
};

const PaymentScreen = ({ ticket, onBack, onComplete, darkMode }) => {
    const initialServices = ticket.services && ticket.services.length > 0 
        ? ticket.services.map(s => ({ ...s, category: s.category || 'Saç' })) 
        : [{ category: 'Saç', name: SERVICE_MENU['Saç'][0].name, price: SERVICE_MENU['Saç'][0].price }];
    
    const [services, setServices] = useState(initialServices);
    const [discount, setDiscount] = useState("");
    const [paymentMethod, setPaymentMethod] = useState('cash');
    const [staff, setStaff] = useState(ticket.staff);
    const theme = useThemeColors(darkMode);

    const handleAddService = () => setServices([...services, { category: 'Saç', name: SERVICE_MENU['Saç'][0].name, price: SERVICE_MENU['Saç'][0].price }]);
    
    const handleRemoveService = (index) => setServices(services.filter((_, i) => i !== index));
    
    const handleServiceChange = (index, field, value) => {
        const updated = [...services];
        updated[index][field] = value;
        if (field === 'category') {
            const firstService = SERVICE_MENU[value][0];
            updated[index].name = firstService.name;
            updated[index].price = firstService.price;
        } else if (field === 'name') {
            const selectedService = SERVICE_MENU[updated[index].category].find(s => s.name === value);
            if (selectedService) updated[index].price = selectedService.price;
        } else if (field === 'price') {
            updated[index].price = Number(value);
        }
        setServices(updated);
    };

    const subtotal = services.reduce((sum, item) => sum + Number(item.price || 0), 0);
    const discountAmount = Number(discount) || 0;
    const total = subtotal - discountAmount;
    const staffMember = staffList.find(s => s.name === staff || s.short === staff);
    const staffPhoto = staffMember ? staffMember.photo : null;

    return (
        <div className={`flex flex-col h-full ${theme.bg} ${theme.text} animate-fade-in pb-20`}>
             {/* HEADER */}
             <div className={`p-6 border-b ${theme.border} flex items-center gap-4 sticky top-0 ${theme.bg} z-50`}>
                <button onClick={onBack} className={`${theme.textMuted} hover:${theme.text} transition-colors`}>
                    <ArrowLeft className="w-6 h-6" />
                </button>
                <h2 className="font-serif text-xl flex-1 text-center pr-10">Ödeme Al</h2>
            </div>

            <div className="flex-1 overflow-y-auto p-6 scrollbar-hide">
                {/* MÜŞTERİ KARTI */}
                <div className={`${theme.cardBg} border ${theme.border} p-4 rounded-lg mb-6 flex items-center justify-between`}>
                    <div>
                        <h3 className={`font-serif text-lg ${theme.text}`}>{ticket.customer}</h3>
                        <div className="flex items-center gap-2 mt-1">
                            <div className={`relative flex items-center gap-1 text-xs ${theme.textMuted} ${darkMode ? 'bg-zinc-900' : 'bg-zinc-100'} pl-2 pr-1 py-0.5 rounded border ${theme.border}`}>
                                {staffPhoto ? <img src={staffPhoto} alt="" className="w-3 h-3 rounded-full object-cover" /> : <User className="w-3 h-3" />}
                                <select value={staff} onChange={(e) => setStaff(e.target.value)} className={`appearance-none bg-transparent border-none focus:outline-none text-xs font-medium ${theme.text} pr-4 cursor-pointer`} style={{ paddingRight: '1rem' }}>
                                    {staffList.filter(s => s.status === 'active').map(s => <option key={s.id} value={s.short} className="text-black">{s.name}</option>)}
                                </select>
                                <ChevronDown className="w-3 h-3 absolute right-1 pointer-events-none opacity-50" />
                            </div>
                             <span className={`text-xs ${theme.textMuted} flex items-center gap-1`}><Clock className="w-3 h-3" /> {ticket.startTime}</span>
                        </div>
                    </div>
                    <div className={`w-10 h-10 rounded-full ${darkMode ? 'bg-zinc-900' : 'bg-zinc-100'} border ${theme.border} flex items-center justify-center ${theme.textMuted} font-serif`}>
                        {ticket.customer.charAt(0)}
                    </div>
                </div>

                {/* HİZMETLER BÖLÜMÜ (MODERN TASARIM) */}
                <div className="space-y-4 mb-8">
                    <div className="flex justify-between items-center mb-2">
                        <h4 className={`text-xs font-bold tracking-widest uppercase ${theme.textMuted}`}>Hizmetler</h4>
                        <button onClick={handleAddService} className="text-red-600 hover:text-red-500 text-xs flex items-center gap-1 transition-colors">
                            <Plus className="w-3 h-3" /> Ekle
                        </button>
                    </div>
                    
                    <div className="space-y-3">
                        {services.map((service, idx) => (
                            <div key={idx} className={`group relative flex flex-col gap-3 p-4 rounded-2xl border transition-all hover:shadow-lg ${theme.cardBg} ${theme.border} hover:border-gray-500/30`}>
                                
                                {/* Üst Kısım: Kategori ve Sil Butonu */}
                                <div className="flex justify-between items-center">
                                    <div className="relative">
                                        <select
                                            value={service.category || 'Saç'}
                                            onChange={(e) => handleServiceChange(idx, 'category', e.target.value)}
                                            className="appearance-none cursor-pointer bg-blue-500/20 text-blue-300 text-xs font-semibold px-3 py-1 pr-7 rounded-lg outline-none hover:bg-blue-500/30 transition-colors"
                                        >
                                            {Object.keys(SERVICE_MENU).map(cat => <option key={cat} value={cat} className="bg-gray-900 text-white">{cat}</option>)}
                                        </select>
                                        <ChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 w-3 h-3 text-blue-300 opacity-70 pointer-events-none" />
                                    </div>
                                    <button onClick={() => handleRemoveService(idx)} className="w-8 h-8 flex items-center justify-center rounded-full text-gray-500 hover:text-red-500 hover:bg-red-500/10 transition-all">
                                        <Trash2 className="w-4 h-4" />
                                    </button>
                                </div>

                                {/* Alt Kısım: Hizmet Adı ve Fiyat */}
                                <div className="flex items-center gap-3">
                                    <div className="flex-1 relative">
                                        <select 
                                            value={service.name} 
                                            onChange={(e) => handleServiceChange(idx, 'name', e.target.value)} 
                                            className={`w-full appearance-none bg-transparent text-lg font-medium outline-none cursor-pointer py-1 ${theme.text}`}
                                        >
                                            {SERVICE_MENU[service.category || 'Saç'].map(m => <option key={m.name} value={m.name} className="bg-gray-900 text-white">{m.name}</option>)}
                                        </select>
                                    </div>
                                    <div className="w-24 relative">
                                        <input 
                                            type="number" 
                                            value={service.price} 
                                            onChange={(e) => handleServiceChange(idx, 'price', e.target.value)} 
                                            className={`w-full bg-white/5 focus:bg-white/10 text-right font-mono text-lg font-bold text-green-400 rounded-lg px-2 py-1 outline-none transition-all focus:ring-1 focus:ring-green-500/50`} 
                                        />
                                        <span className="absolute right-8 top-1/2 -translate-y-1/2 text-xs text-gray-500 opacity-0 pointer-events-none">₺</span>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* İNDİRİM ALANI */}
                <div className={`mb-8 pt-4 border-t ${theme.border}`}>
                     <div className="flex items-center justify-between gap-4 mb-2">
                        <label className={`text-sm font-medium ${theme.textMuted} uppercase tracking-wider flex items-center gap-2`}>
                            <Percent className="w-4 h-4" /> İndirim (₺)
                        </label>
                        <div className="relative w-32">
                            <input 
                                type="number" 
                                placeholder="0" 
                                value={discount} 
                                onChange={(e) => setDiscount(e.target.value)} 
                                className={`w-full ${theme.inputBg} border ${theme.inputBorder} rounded px-3 py-2 text-right text-red-400 focus:outline-none focus:border-red-700 font-mono`} 
                            />
                        </div>
                     </div>
                </div>

                {/* ÖDEME YÖNTEMİ */}
                <div className="mb-8">
                     <h4 className={`text-sm font-medium ${theme.textMuted} uppercase tracking-wider mb-3`}>Ödeme Yöntemi</h4>
                     <div className="flex gap-3">
                        <button onClick={() => setPaymentMethod('cash')} className={`flex-1 h-14 rounded-lg border flex items-center justify-center gap-2 transition-all ${paymentMethod === 'cash' ? (darkMode ? 'bg-zinc-800 border-white text-white' : 'bg-black text-white border-black') : `bg-transparent ${theme.border} ${theme.textMuted}`}`}>
                            <Banknote className="w-5 h-5" /> Nakit
                        </button>
                        <button onClick={() => setPaymentMethod('card')} className={`flex-1 h-14 rounded-lg border flex items-center justify-center gap-2 transition-all ${paymentMethod === 'card' ? (darkMode ? 'bg-zinc-800 border-white text-white' : 'bg-black text-white border-black') : `bg-transparent ${theme.border} ${theme.textMuted}`}`}>
                            <CreditCard className="w-5 h-5" /> Kredi Kartı
                        </button>
                     </div>
                </div>

                {/* TOPLAM HESAP */}
                <div className={`${darkMode ? 'bg-zinc-900/50' : 'bg-zinc-50'} p-4 rounded-lg border ${theme.border} mb-6`}>
                    <div className={`flex justify-between items-center mb-2 ${theme.textLight} text-sm`}>
                        <span>Ara Toplam</span>
                        <span>{subtotal.toLocaleString('tr-TR')} ₺</span>
                    </div>
                    {discountAmount > 0 && (
                        <div className="flex justify-between items-center mb-2 text-red-400 text-sm">
                            <span>İndirim</span>
                            <span>- {discountAmount.toLocaleString('tr-TR')} ₺</span>
                        </div>
                    )}
                    <div className={`flex justify-between items-center text-xl font-bold ${theme.text} pt-2 border-t ${theme.border} mt-2`}>
                        <span className="font-serif">TOPLAM</span>
                        <span>{total.toLocaleString('tr-TR')} ₺</span>
                    </div>
                </div>
            </div>

            {/* TAMAMLA BUTONU */}
            <div className={`p-4 ${darkMode ? 'bg-black' : 'bg-white'} border-t ${theme.border}`}>
                <button 
                    onClick={() => onComplete({ ticketId: ticket.id, customer: ticket.customer, services: services, discount: discountAmount, total: total, method: paymentMethod, staff: staff })} 
                    className="w-full h-14 bg-red-800 hover:bg-red-700 text-white font-medium rounded-lg flex items-center justify-center gap-2 transition-colors shadow-[0_0_20px_rgba(153,27,27,0.3)]"
                >
                    <CheckCircle2 className="w-5 h-5" /> Ödemeyi Tamamla
                </button>
            </div>
        </div>
    );
};

const ActiveTicketsScreen = ({ tickets, onTicketClick, darkMode }) => {
    const theme = useThemeColors(darkMode);
    return (
    <div className={`flex flex-col h-full ${theme.bg} ${theme.text} animate-fade-in`}>
        <div className={`p-6 sticky top-0 ${darkMode ? 'bg-black/95' : 'bg-white/95'} backdrop-blur z-40 border-b ${theme.border}`}>
             <div className="flex justify-between items-center"><h2 className="font-serif text-2xl">Açık İşlemler</h2><span className="text-xs bg-red-900/20 text-red-500 px-2 py-1 rounded border border-red-900/30 animate-pulse">Canlı</span></div>
        </div>
        <div className="flex-1 overflow-y-auto p-4 pb-24 scrollbar-hide">
            {tickets.length === 0 ? (
                <div className={`flex flex-col items-center justify-center h-64 ${theme.textMuted}`}><Calculator className="w-12 h-12 mb-4 opacity-50" /><p>Açık işlem bulunmuyor.</p></div>
            ) : (
                tickets.map((ticket) => {
                    const staffMember = staffList.find(s => s.name === ticket.staff || s.short === ticket.staff);
                    return (
                    <div key={ticket.id} onClick={() => onTicketClick(ticket)} className={`${theme.cardBg} border ${theme.border} rounded-lg p-5 mb-4 relative overflow-hidden cursor-pointer group ${theme.cardHover} transition-all active:scale-95`}>
                        <div className="absolute top-0 left-0 w-1 h-full bg-green-600"></div>
                        <div className="flex justify-between items-start mb-3">
                            <div>
                                <h3 className={`font-serif text-lg ${theme.text} group-hover:text-red-500 transition-colors`}>{ticket.customer}</h3>
                                <div className="flex items-center gap-2 mt-1">
                                    <span className={`text-[10px] ${theme.textLight} flex items-center gap-1 ${darkMode ? 'bg-zinc-900' : 'bg-white'} px-2 py-0.5 rounded border ${theme.border}`}>
                                        {staffMember?.photo ? <img src={staffMember.photo} alt={staffMember.name} className="w-3 h-3 rounded-full object-cover" /> : <User className="w-3 h-3" />} {ticket.staff}
                                    </span>
                                </div>
                            </div>
                            <span className={`text-xs font-mono ${theme.textMuted} border ${theme.border} px-2 py-1 rounded ${darkMode ? 'bg-zinc-900' : 'bg-white'} flex items-center gap-1`}><Clock className="w-3 h-3" /> {ticket.startTime}</span>
                        </div>
                        <div className="space-y-1">{ticket.services.map((s, i) => <div key={i} className={`flex justify-between text-sm ${theme.textLight}`}><span>{s.name}</span><span className={theme.textMuted}>{s.price} ₺</span></div>)}</div>
                        <div className={`mt-4 pt-3 border-t ${theme.border} flex justify-between items-center`}><span className={`text-xs ${theme.textMuted} uppercase tracking-wider`}>Tahmini Tutar</span><span className={`font-bold ${theme.text}`}>{ticket.services.reduce((a,b) => a + b.price, 0)} ₺</span></div>
                    </div>
                )})
            )}
        </div>
    </div>
    );
};

const MonthlyReportScreen = ({ history, darkMode }) => {
    const theme = useThemeColors(darkMode);
    const monthlyTotal = history.reduce((acc, curr) => acc + curr.total, 0);
    const monthlyCash = history.reduce((acc, curr) => acc + curr.cash, 0);
    const monthlyCard = history.reduce((acc, curr) => acc + curr.card, 0);

    return (
        <div className={`flex flex-col h-full ${theme.bg} ${theme.text} animate-fade-in`}>
            <div className={`p-6 border-b ${theme.border} sticky top-0 ${darkMode ? 'bg-black/95' : 'bg-white/95'} z-40 backdrop-blur`}>
                <div className="flex items-center gap-2"><PieChart className="w-6 h-6 text-red-700" /><h2 className="font-serif text-2xl">Aylık Rapor</h2></div>
                <p className={`text-xs ${theme.textMuted} mt-1`}>{new Date().toLocaleDateString('tr-TR', { month: 'long', year: 'numeric' })}</p>
            </div>
            <div className="flex-1 overflow-y-auto p-4 pb-24 scrollbar-hide">
                <div className="grid grid-cols-2 gap-4 mb-6">
                    <div className={`${theme.cardBg} border ${theme.border} p-4 rounded-xl relative overflow-hidden col-span-2`}>
                        <div className={`absolute top-0 right-0 w-16 h-16 bg-red-900/10 rounded-bl-full -mr-4 -mt-4`}></div>
                        <span className={`text-[10px] ${theme.textMuted} uppercase tracking-wider block mb-1`}>Bu Ay Toplam Ciro</span>
                        <span className="text-3xl font-serif font-bold text-red-600 tracking-tight">{monthlyTotal.toLocaleString('tr-TR')} ₺</span>
                    </div>
                    <div className={`${theme.cardBg} border ${theme.border} p-4 rounded-xl`}>
                        <div className="flex items-center gap-2 mb-2 text-zinc-500"><Banknote className="w-4 h-4" /><span className="text-[10px] uppercase tracking-wider">Nakit</span></div>
                        <span className={`text-lg font-medium ${theme.text}`}>{monthlyCash.toLocaleString('tr-TR')} ₺</span>
                    </div>
                    <div className={`${theme.cardBg} border ${theme.border} p-4 rounded-xl`}>
                        <div className="flex items-center gap-2 mb-2 text-zinc-500"><CreditCard className="w-4 h-4" /><span className="text-[10px] uppercase tracking-wider">Kart</span></div>
                        <span className={`text-lg font-medium ${theme.text}`}>{monthlyCard.toLocaleString('tr-TR')} ₺</span>
                    </div>
                </div>
                <div className="space-y-3">
                    <h4 className={`text-xs uppercase tracking-widest ${theme.textMuted} mb-3 ml-1`}>Günlük Döküm</h4>
                    {history.map((record) => (
                        <div key={record.id} className={`${theme.cardBg} border ${theme.border} p-4 rounded-xl flex items-center justify-between group`}>
                            <div>
                                <span className={`text-sm font-bold ${theme.text} block mb-1 ${record.isToday ? 'text-red-500' : ''}`}>{record.date} {record.isToday && '(Bugün)'}</span>
                                <div className="flex gap-3 text-[10px] text-zinc-500"><span>Nakit: {record.cash.toLocaleString('tr-TR')}</span><span>Kart: {record.card.toLocaleString('tr-TR')}</span></div>
                            </div>
                            <span className={`font-serif font-medium ${theme.text}`}>{record.total.toLocaleString('tr-TR')} ₺</span>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

const DailyReportScreen = ({ transactions, totals, dailyNotes, onAddNote, onDeleteNote, isAdmin, darkMode, onEndOfDay, isDayEnded, activeTicketCount }) => {
    const [isRefreshing, setIsRefreshing] = useState(false);
    const [noteText, setNoteText] = useState("");
    const [showNoteInput, setShowNoteInput] = useState(false);
    const theme = useThemeColors(darkMode);

    const handleRefresh = () => { setIsRefreshing(true); setTimeout(() => setIsRefreshing(false), 1000); };

    return (
    <div className={`flex flex-col h-full ${theme.bg} ${theme.text} animate-fade-in`}>
        <div className={`p-6 border-b ${theme.border} sticky top-0 ${darkMode ? 'bg-black/95' : 'bg-white/95'} z-40 backdrop-blur flex justify-between items-start`}>
            <div><h2 className="font-serif text-2xl">Günlük Rapor</h2><p className={`text-xs ${theme.textMuted} mt-1`}>{new Date().toLocaleDateString('tr-TR', { day: 'numeric', month: 'long', year: 'numeric' })}</p></div>
            <button onClick={handleRefresh} className={`p-2 rounded-full ${darkMode ? 'hover:bg-zinc-900' : 'hover:bg-zinc-100'} ${theme.textMuted} hover:${theme.text} transition-colors`}><RefreshCcw className={`w-5 h-5 ${isRefreshing ? 'animate-spin' : ''}`} /></button>
        </div>
        <div className="flex-1 overflow-y-auto p-4 pb-24 scrollbar-hide">
            <div className="space-y-4">
                {transactions.map((tx, idx) => {
                    const staffMember = staffList.find(s => s.name === tx.staff || s.short === tx.staff);
                    return (
                    <div key={idx} className={`flex items-start gap-4 p-4 border ${theme.border} ${theme.cardBg} rounded-lg`}>
                        <div className="text-center w-12 pt-1"><span className={`block text-sm font-bold ${theme.text}`}>{tx.time}</span></div>
                        <div className={`h-full w-[1px] ${darkMode ? 'bg-zinc-800' : 'bg-zinc-200'} self-stretch min-h-[50px]`}></div>
                        <div className="flex-1">
                             <div className="flex justify-between items-start"><h4 className={`font-medium ${theme.text}`}>{tx.customer}</h4><div className="text-right"><span className="text-sm font-serif text-red-500">{tx.price.toLocaleString('tr-TR')} ₺</span></div></div>
                             <p className={`text-xs ${theme.textLight} mt-0.5`}>{tx.service}</p>
                             {tx.discount > 0 && <div className="mt-1 flex justify-end"><span className="text-[10px] text-red-400 font-medium bg-red-900/10 px-1.5 py-0.5 rounded border border-red-900/20">İndirim: -{tx.discount.toLocaleString('tr-TR')} ₺</span></div>}
                             <div className="mt-3 flex items-center justify-between">
                                <div className={`flex items-center gap-1.5 px-2 py-1 rounded-full ${darkMode ? 'bg-zinc-900' : 'bg-white'} border ${theme.border}`}>
                                    {staffMember?.photo ? <img src={staffMember.photo} alt={staffMember.name} className="w-3 h-3 rounded-full object-cover" /> : <User className={`w-3 h-3 ${theme.textMuted}`} />}
                                    <span className={`text-[10px] ${theme.textMuted} uppercase tracking-wide`}>{tx.staff}</span>
                                </div>
                                <span className={`text-[10px] ${theme.textMuted} uppercase flex items-center gap-1`}>{tx.method === 'cash' ? <Banknote className="w-3 h-3"/> : <CreditCard className="w-3 h-3"/>} {tx.method === 'cash' ? 'Nakit' : 'K. Kartı'}</span>
                             </div>
                        </div>
                    </div>
                )})}
            </div>
            <div className={`mt-8 mb-4 border ${theme.border} rounded-lg p-4 ${theme.cardBg}`}>
                <div className="flex justify-between items-center mb-4"><h4 className={`text-sm font-serif ${theme.text} font-bold flex items-center gap-2`}><StickyNote className="w-4 h-4" /> Günlük Notlar</h4><button onClick={() => setShowNoteInput(!showNoteInput)} className="text-xs text-red-600 flex items-center gap-1 hover:text-red-500 transition-colors"><Plus className="w-3 h-3" /> Not Ekle</button></div>
                {showNoteInput && (
                    <div className="mb-4 flex gap-2 animate-fade-in">
                        <input type="text" value={noteText} onChange={(e) => setNoteText(e.target.value)} placeholder="Örn: 100$ alındı, 4200 TL kasaya eklendi..." className={`flex-1 ${theme.inputBg} border ${theme.border} rounded-lg px-3 py-2 text-sm ${theme.text} focus:border-red-900 focus:outline-none`} />
                        <button onClick={() => { if(noteText.trim()) { onAddNote(noteText); setNoteText(""); setShowNoteInput(false); } }} className="bg-red-800 hover:bg-red-700 text-white px-4 py-2 rounded-lg text-xs font-medium transition-colors">Ekle</button>
                    </div>
                )}
                <div className="space-y-2">
                    {dailyNotes.length > 0 ? dailyNotes.map(note => (
                            <div key={note.id} className={`p-3 rounded-lg border ${theme.border} ${darkMode ? 'bg-black/50' : 'bg-white'} flex justify-between items-start group`}>
                                <div className="flex-1 pr-4"><p className={`text-sm ${theme.text} font-light leading-relaxed`}>{note.text}</p><span className={`text-[10px] ${theme.textMuted} mt-1 block`}>{note.time}</span></div>
                                <button onClick={() => onDeleteNote(note.id)} className="text-zinc-500 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity"><Trash2 className="w-3.5 h-3.5" /></button>
                            </div>
                        )) : !showNoteInput && <p className={`text-xs ${theme.textMuted} italic text-center py-2`}>Henüz not eklenmemiş.</p>
                    }
                </div>
            </div>
            <div className={`mt-6 p-4 border-t ${theme.border} ${darkMode ? 'bg-zinc-900/30' : 'bg-zinc-50'} rounded-lg`}>
                <div className={`flex justify-between items-center text-sm font-serif ${theme.textMuted} mb-1`}><span>Toplam İşlem:</span><span>{transactions.length}</span></div>
                 <div className={`flex justify-between items-center text-sm font-serif ${theme.textMuted} mb-2`}><span>Toplam İndirim:</span><span className="text-red-400">- {totals.discount.toLocaleString('tr-TR')} ₺</span></div>
                <div className={`flex justify-between items-center text-xl font-serif ${theme.text} pt-2 border-t ${theme.border}`}><span>Günlük Ciro:</span><span className="text-red-600 font-bold">{totals.daily.toLocaleString('tr-TR')} ₺</span></div>
                {activeTicketCount > 0 && <div className="mt-4 flex items-center justify-center gap-2 p-2 bg-red-900/10 border border-red-900/20 rounded-lg text-red-500 text-xs text-center"><AlertCircle className="w-4 h-4" /><span>Gün sonu alabilmek için {activeTicketCount} adet açık işlemi kapatmalısınız.</span></div>}
                <button onClick={onEndOfDay} disabled={isDayEnded || activeTicketCount > 0} className={`w-full mt-2 h-12 rounded-lg font-medium transition-all flex items-center justify-center gap-2 ${isDayEnded || activeTicketCount > 0 ? 'bg-zinc-800 text-zinc-500 cursor-not-allowed border border-zinc-700' : 'bg-red-800 hover:bg-red-700 text-white shadow-lg shadow-red-900/20 active:scale-[0.98]'}`}>
                    {isDayEnded ? <><CheckCircle2 className="w-4 h-4" /> Gün Sonu Alındı</> : <><Save className="w-4 h-4" /> Gün Sonu Al</>}
                </button>
            </div>
        </div>
    </div>
    );
};

const StaffDetailScreen = ({ staff, onBack, darkMode }) => {
    const [reportType, setReportType] = useState('daily'); 
    const theme = useThemeColors(darkMode);
    return (
        <div className={`flex flex-col h-full ${theme.bg} ${theme.text} animate-fade-in`}>
             <div className={`p-6 border-b ${theme.border} flex items-center gap-4 sticky top-0 ${theme.bg} z-50`}>
                <button onClick={onBack} className={`${theme.textMuted} hover:${theme.text} transition-colors`}><ArrowLeft className="w-6 h-6" /></button>
                <h2 className="font-serif text-xl flex-1 text-center pr-10">Personel Detayı</h2>
            </div>
            <div className="flex-1 overflow-y-auto p-6 pb-24 scrollbar-hide">
                <div className="text-center mb-8">
                    <div className={`w-24 h-24 rounded-full border-2 ${theme.border} ${theme.cardBg} mx-auto flex items-center justify-center text-3xl font-serif ${theme.textMuted} mb-4 overflow-hidden`}>{staff.photo ? <img src={staff.photo} alt={staff.name} className="w-full h-full object-cover" /> : staff.initial}</div>
                    <h3 className="text-2xl font-serif mb-1">{staff.name}</h3>
                </div>
                <div className={`flex ${darkMode ? 'bg-zinc-900' : 'bg-zinc-100'} p-1 rounded-lg mb-8`}>
                    <button onClick={() => setReportType('daily')} className={`flex-1 py-2 text-xs font-medium uppercase tracking-wider transition-all rounded-md ${reportType === 'daily' ? `${darkMode ? 'bg-zinc-800 text-white' : 'bg-white text-black shadow'}` : `${theme.textMuted} hover:${theme.textLight}`}`}>Günlük Rapor</button>
                    <button onClick={() => setReportType('monthly')} className={`flex-1 py-2 text-xs font-medium uppercase tracking-wider transition-all rounded-md ${reportType === 'monthly' ? `${darkMode ? 'bg-zinc-800 text-white' : 'bg-white text-black shadow'}` : `${theme.textMuted} hover:${theme.textLight}`}`}>Aylık Rapor</button>
                </div>
                <div className="grid grid-cols-2 gap-4 mb-6">
                    <div className={`${theme.cardBg} border ${theme.border} p-4 rounded-lg`}><Wallet className={`w-5 h-5 ${theme.textMuted} mb-2`} /><span className="text-2xl font-serif block mt-1">{reportType === 'daily' ? staff.dailyTotal : staff.monthlyTotal}</span><span className={`text-[10px] ${theme.textMuted} uppercase`}>Toplam Ciro</span></div>
                    <div className={`${theme.cardBg} border ${theme.border} p-4 rounded-lg`}><Scissors className={`w-5 h-5 ${theme.textMuted} mb-2`} /><span className="text-2xl font-serif block mt-1">{reportType === 'daily' ? staff.dailyCount : staff.monthlyCount}</span><span className={`text-[10px] ${theme.textMuted} uppercase`}>İşlem Sayısı</span></div>
                </div>
                <div className={`${theme.cardBg} border ${theme.border} p-6 rounded-lg flex flex-col items-center justify-center text-center h-48`}><TrendingUp className={`w-8 h-8 ${theme.textMuted} mb-3`} /><p className={`text-sm ${theme.textLight}`}>Performans Grafiği</p><p className={`text-[10px] ${theme.textMuted} mt-1`}>Veriler bu alanda grafik olarak gösterilecektir.</p></div>
            </div>
        </div>
    );
};

const StaffListScreen = ({ darkMode, selectedStaff, setSelectedStaff }) => {
    const theme = useThemeColors(darkMode);
    if (selectedStaff) return <StaffDetailScreen staff={selectedStaff} onBack={() => setSelectedStaff(null)} darkMode={darkMode} />;
    return (
        <div className={`flex flex-col h-full ${theme.bg} ${theme.text} animate-fade-in`}>
            <div className={`p-6 sticky top-0 ${darkMode ? 'bg-black/95' : 'bg-white/95'} backdrop-blur z-40 border-b ${theme.border}`}><h2 className="font-serif text-2xl">Personel Listesi</h2></div>
            <div className="flex-1 overflow-y-auto p-4 pb-24 scrollbar-hide">
                <div className="grid grid-cols-2 gap-4">
                    {staffList.map((staff) => (
                        <div key={staff.id} onClick={() => setSelectedStaff(staff)} className={`${theme.cardBg} border ${theme.border} p-4 flex flex-col items-center justify-center gap-3 ${theme.cardHover} cursor-pointer transition-all active:scale-95 group relative overflow-hidden`}>
                            {staff.status === 'active' && <div className="absolute top-2 right-2 w-2 h-2 bg-green-500 rounded-full animate-pulse shadow-[0_0_8px_rgba(34,197,94,0.5)]"></div>}
                            <div className={`w-16 h-16 rounded-full ${darkMode ? 'bg-black' : 'bg-zinc-100'} border ${theme.border} flex items-center justify-center text-xl font-serif ${theme.textMuted} group-hover:${theme.text} transition-colors overflow-hidden`}>{staff.photo ? <img src={staff.photo} alt={staff.name} className="w-full h-full object-cover" /> : staff.initial}</div>
                            <div className="text-center"><h4 className={`font-medium text-sm ${theme.text}`}>{staff.name}</h4></div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

const WorkScheduleScreen = ({ darkMode }) => {
    const [selectedDay, setSelectedDay] = useState(DAYS[(new Date().getDay() + 6) % 7]); 
    const theme = useThemeColors(darkMode);
    const getScheduleForDay = (day) => WEEKLY_SCHEDULE[day] || { off: [], duty: [], in10: [], in11: [] };
    const schedule = getScheduleForDay(selectedDay);

    return (
        <div className={`flex flex-col h-full ${theme.bg} ${theme.text} animate-fade-in`}>
            <div className={`p-6 border-b ${theme.border} flex items-center gap-4 sticky top-0 ${theme.bg} z-50`}><h2 className="font-serif text-2xl flex-1">Çalışma Programı</h2></div>
            <div className="flex-1 overflow-y-auto p-4 pb-24 scrollbar-hide">
                <div className="flex overflow-x-auto gap-2 pb-4 scrollbar-hide mb-2">
                    {DAYS.map((day) => (<button key={day} onClick={() => setSelectedDay(day)} className={`px-4 py-2 rounded-full text-xs font-medium whitespace-nowrap transition-colors ${selectedDay === day ? 'bg-red-800 text-white' : `${theme.cardBg} ${theme.textMuted} border ${theme.border}`}`}>{day}</button>))}
                </div>
                <div className="grid grid-cols-2 gap-4">
                    <div className={`${theme.scheduleCard} border ${theme.border} p-4 rounded-xl flex flex-col gap-2`}>
                        <div className="flex items-center gap-2 text-green-600 mb-1"><Clock className="w-4 h-4" /><span className="text-xs font-bold uppercase tracking-wider">10:00 Giriş</span></div>
                        {schedule.in10.map((name, i) => <div key={i} className={`text-sm ${theme.text} py-1 border-b ${theme.border} last:border-0`}>{name}</div>)}
                    </div>
                    <div className={`${theme.scheduleCard} border ${theme.border} p-4 rounded-xl flex flex-col gap-2`}>
                        <div className="flex items-center gap-2 text-blue-500 mb-1"><Clock className="w-4 h-4" /><span className="text-xs font-bold uppercase tracking-wider">11:00 Giriş</span></div>
                        {schedule.in11.map((name, i) => <div key={i} className={`text-sm ${theme.text} py-1 border-b ${theme.border} last:border-0`}>{name}</div>)}
                    </div>
                    <div className={`${theme.scheduleCard} border ${theme.border} p-4 rounded-xl flex flex-col gap-2 border-l-4 border-l-orange-500`}>
                        <div className="flex items-center gap-2 text-orange-500 mb-1"><Moon className="w-4 h-4" /><span className="text-xs font-bold uppercase tracking-wider">Nöbetçi</span></div>
                        {schedule.duty.map((name, i) => <div key={i} className={`text-sm ${theme.text} font-medium`}>{name}</div>)}
                    </div>
                     <div className={`${theme.scheduleCard} border ${theme.border} p-4 rounded-xl flex flex-col gap-2 border-l-4 border-l-zinc-500`}>
                        <div className="flex items-center gap-2 text-zinc-500 mb-1"><LogOut className="w-4 h-4" /><span className="text-xs font-bold uppercase tracking-wider">İzinli</span></div>
                        {schedule.off.map((name, i) => <div key={i} className={`text-sm ${theme.textMuted} line-through`}>{name}</div>)}
                    </div>
                </div>
            </div>
        </div>
    );
};

const CustomersScreen = ({ customers, darkMode, currentUser, onAddCustomerNote }) => {
  const [selectedCustomer, setSelectedCustomer] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [isAddingNote, setIsAddingNote] = useState(false);
  const [noteText, setNoteText] = useState("");
  const filteredCustomers = customers.filter(c => c.name.toLowerCase().includes(searchTerm.toLowerCase()));
  const theme = useThemeColors(darkMode);
  const isAdmin = currentUser?.type === 'admin';

  if (selectedCustomer) {
    return (
      <div className={`flex flex-col h-full ${theme.bg} ${theme.text} animate-fade-in relative`}>
        {isAddingNote && (
            <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 animate-fade-in">
                <div className={`${theme.cardBg} border ${theme.border} w-full max-w-sm rounded-2xl p-4 shadow-2xl`}>
                    <h3 className={`font-serif text-lg mb-4 ${theme.text}`}>Not Ekle</h3>
                    <textarea 
                        value={noteText}
                        onChange={(e) => setNoteText(e.target.value)}
                        className={`w-full h-32 ${theme.inputBg} border ${theme.inputBorder} rounded-xl p-3 text-sm ${theme.text} focus:border-red-900 focus:outline-none resize-none mb-4`}
                        placeholder="Notunuzu buraya girin..."
                    />
                    <div className="flex gap-3">
                        <button onClick={() => setIsAddingNote(false)} className={`flex-1 py-3 rounded-xl border ${theme.border} ${theme.textMuted} hover:${theme.text}`}>İptal</button>
                        <button 
                            onClick={() => {
                                onAddCustomerNote(selectedCustomer.id, noteText);
                                setIsAddingNote(false);
                                setNoteText("");
                            }} 
                            className="flex-1 py-3 rounded-xl bg-red-800 text-white hover:bg-red-700"
                        >
                            Kaydet
                        </button>
                    </div>
                </div>
            </div>
        )}
        <div className={`p-6 border-b ${theme.border} flex items-center gap-4 sticky top-0 ${theme.bg} z-50`}>
          <button onClick={() => setSelectedCustomer(null)} className={`${theme.textMuted} hover:${theme.text} transition-colors`}><ArrowLeft className="w-6 h-6" /></button>
          <h2 className="font-serif text-xl flex-1 text-center pr-10">Müşteri Kartı</h2>
        </div>
        <div className="flex-1 overflow-y-auto p-6 pb-24 scrollbar-hide">
          <div className="text-center mb-8">
            <div className={`w-20 h-20 rounded-full ${darkMode ? 'bg-zinc-900' : 'bg-zinc-100'} border ${theme.border} mx-auto flex items-center justify-center text-2xl font-serif ${theme.textMuted} mb-4`}>{selectedCustomer.name.charAt(0)}</div>
            <h3 className="text-2xl font-serif mb-2">{selectedCustomer.name}</h3>
            <div className={`inline-flex items-center gap-2 ${theme.textMuted} text-sm px-4 py-2 border ${theme.border} rounded-full`}><Phone className="w-4 h-4" />{isAdmin ? <a href={`tel:${selectedCustomer.phone}`} className="hover:text-red-600 transition-colors">{selectedCustomer.phone}</a> : '05** *** ** **'}</div>
          </div>
          <div className="mb-6">
            <h4 className="font-serif text-lg mb-4 flex items-center gap-2"><History className="w-5 h-5 text-red-700" />Geçmiş İşlemler & Notlar</h4>
            <div className="space-y-4">
              {selectedCustomer.history.length > 0 ? (selectedCustomer.history.map((record, idx) => (
                  <div key={idx} className={`${theme.cardBg} border ${theme.border} p-5 relative overflow-hidden group ${theme.cardHover} transition-colors`}>
                     <div className={`absolute top-0 left-0 w-1 h-full ${darkMode ? 'bg-zinc-800' : 'bg-zinc-300'} group-hover:bg-red-800 transition-colors`}></div>
                    <div className="flex justify-between items-start mb-3">
                      <div><span className={`font-medium ${theme.text} block`}>{record.service}</span><div className="flex items-center gap-2 mt-1"><span className={`text-[10px] ${theme.textMuted} flex items-center gap-1 ${darkMode ? 'bg-zinc-900' : 'bg-zinc-200'} px-2 py-0.5 rounded-full border ${theme.border}`}><User className="w-3 h-3" /> {record.staff}</span></div></div>
                      <span className={`text-xs ${theme.textMuted} font-mono border ${theme.border} px-2 py-1 rounded`}>{record.date}</span>
                    </div>
                    <div className="flex gap-3"><FileText className={`w-4 h-4 ${theme.textLight} mt-1 flex-shrink-0`} /><p className={`text-sm ${theme.textLight} leading-relaxed font-light`}>{record.note}</p></div>
                  </div>
                ))) : (<div className={`text-center py-10 border border-dashed ${theme.border} rounded-lg`}><p className={`${theme.textMuted} text-sm`}>Kayıtlı işlem geçmişi bulunamadı.</p></div>)}
            </div>
          </div>
          <button onClick={() => setIsAddingNote(true)} className={`w-full h-12 border border-dashed ${theme.border} ${theme.textMuted} hover:${theme.text} hover:${darkMode ? 'border-white' : 'border-black'} transition-all text-sm uppercase tracking-widest flex items-center justify-center gap-2`}>+ Not Ekle</button>
        </div>
      </div>
    );
  }
  return (
    <div className={`flex flex-col h-full ${theme.bg} ${theme.text} animate-fade-in`}>
      <div className={`p-6 sticky top-0 ${darkMode ? 'bg-black/95' : 'bg-white/95'} backdrop-blur z-40 border-b ${theme.border} space-y-4`}>
        <h2 className="font-serif text-2xl">Müşteriler</h2>
        <div className="relative group"><Search className={`absolute left-3 top-3 w-5 h-5 ${theme.textMuted} group-focus-within:${theme.text} transition-colors`} /><input type="text" placeholder="Müşteri Ara..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} className={`w-full ${theme.inputBg} border ${theme.border} rounded-lg py-2.5 pl-10 ${theme.text} focus:outline-none focus:border-red-900 transition-colors placeholder-zinc-500 text-sm`} /></div>
      </div>
      <div className="flex-1 overflow-y-auto p-2 pb-24 scrollbar-hide">
        {filteredCustomers.map((customer) => (
          <div key={customer.id} onClick={() => setSelectedCustomer(customer)} className={`flex items-center justify-between p-4 border-b ${theme.border} hover:${darkMode ? 'bg-zinc-900/50' : 'bg-zinc-50'} cursor-pointer group transition-colors`}>
            <div className="flex items-center gap-4"><div className={`w-10 h-10 rounded-full ${theme.cardBg} border ${theme.border} flex items-center justify-center ${theme.textMuted} font-serif group-hover:border-zinc-600 group-hover:${theme.text} transition-colors`}>{customer.name.charAt(0)}</div><div><h4 className={`font-medium ${theme.text} group-hover:${theme.text} transition-colors`}>{customer.name}</h4><p className={`text-xs ${theme.textMuted}`}>{isAdmin ? customer.phone : '05** *** ** **'}</p></div></div>
            <ChevronRight className={`w-5 h-5 ${theme.textMuted} group-hover:${theme.text} transition-colors`} />
          </div>
        ))}
      </div>
      {isAdmin && <div className="absolute bottom-20 right-6 z-40"><button className="w-14 h-14 bg-red-800 rounded-full flex items-center justify-center shadow-lg hover:bg-red-700 transition-colors text-white"><span className="text-2xl font-light pb-1">+</span></button></div>}
    </div>
  );
};

const AgendaScreen = ({ appointments, onAddAppointment, darkMode }) => {
    const [selectedDate, setSelectedDate] = useState(null); 
    const theme = useThemeColors(darkMode);
    const getDaysInMonth = (year, month) => new Date(year, month + 1, 0).getDate();
    const getFirstDayOfMonth = (year, month) => { const day = new Date(year, month, 1).getDay(); return day === 0 ? 6 : day - 1; };
    const monthNames = ["Ocak", "Şubat", "Mart", "Nisan", "Mayıs", "Haziran", "Temmuz", "Ağustos", "Eylül", "Ekim", "Kasım", "Aralık"];
    const now = new Date();
    const currentYear = now.getFullYear();
    const currentMonth = now.getMonth();

    const handleDateClick = (year, month, day) => {
        const selected = new Date(year, month, day);
        const offset = selected.getTimezoneOffset();
        const localDate = new Date(selected.getTime() - (offset*60*1000));
        setSelectedDate(localDate.toISOString().split('T')[0]);
    };

    const isSameDate = (d1Str, d2Str) => d1Str === d2Str;
    const selectedAppointments = selectedDate ? appointments.filter(app => isSameDate(app.date, selectedDate)) : [];

    const renderMonth = (monthOffset) => {
        const targetDate = new Date(currentYear, currentMonth + monthOffset, 1);
        const year = targetDate.getFullYear();
        const month = targetDate.getMonth();
        const daysInMonth = getDaysInMonth(year, month);
        const firstDay = getFirstDayOfMonth(year, month);
        const calendarDays = [];
        for (let i = 0; i < firstDay; i++) calendarDays.push(null);
        for (let i = 1; i <= daysInMonth; i++) calendarDays.push(i);

        return (
            <div key={monthOffset} className="mb-8 last:mb-0">
                <h3 className={`font-serif text-md font-medium ${theme.text} mb-3 pl-3 border-l-4 border-red-800 flex items-center justify-between`}>
                    <span>{monthNames[month]} {year}</span>
                    {monthOffset === 0 && <span className="text-[10px] bg-red-900/20 text-red-500 px-2 py-0.5 rounded-full uppercase tracking-wider font-bold">Bu Ay</span>}
                </h3>
                <div className="grid grid-cols-7 gap-1 text-center">
                    {['Pzt', 'Sal', 'Çar', 'Per', 'Cum', 'Cmt', 'Paz'].map(day => (<div key={day} className={`text-[10px] uppercase font-bold ${theme.textMuted} py-1`}>{day}</div>))}
                    {calendarDays.map((day, index) => {
                        if (!day) return <div key={index}></div>;
                        const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
                        const hasAppointment = appointments.some(app => app.date === dateStr);
                        const isToday = dateStr === getTodayDateString();
                        return (
                            <div key={index} onClick={() => handleDateClick(year, month, day)} className={`aspect-square flex flex-col items-center justify-center rounded-lg cursor-pointer transition-all relative ${isToday ? `border border-red-600` : ''} ${hasAppointment ? 'bg-red-900/20 text-red-600 font-bold' : `hover:${theme.cardBg} ${theme.text}`}`}>
                                <span className="text-sm">{day}</span>
                                {hasAppointment && <span className="w-1 h-1 rounded-full mt-1 bg-red-600"></span>}
                            </div>
                        );
                    })}
                </div>
            </div>
        );
    };

    return (
        <div className={`flex flex-col h-full ${theme.bg} ${theme.text} animate-fade-in`}>
            <div className={`p-6 border-b ${theme.border} flex items-center justify-between sticky top-0 ${theme.bg} z-50 shadow-sm`}>
                <div className="flex items-center gap-4">{selectedDate ? (<button onClick={() => setSelectedDate(null)} className={`flex items-center gap-2 ${theme.textMuted} hover:${theme.text} transition-colors`}><ArrowLeft className="w-5 h-5" /><span className="text-sm font-medium">Geri</span></button>) : (<h2 className="font-serif text-2xl">Ajanda</h2>)}</div>
                <button onClick={() => onAddAppointment(true)} className="text-xs bg-red-900/20 text-red-600 px-3 py-1.5 rounded-full border border-red-900/30 flex items-center gap-1 hover:bg-red-900/30 transition-colors"><Plus className="w-3 h-3" /> Randevu</button>
            </div>
            <div className="flex-1 overflow-y-auto p-4 pb-24 scrollbar-hide">
                {!selectedDate ? (
                    <div className="space-y-6">{renderMonth(-1)}{renderMonth(0)}{renderMonth(1)}{renderMonth(2)}</div>
                ) : (
                    <div className="animate-fade-in">
                        <h3 className={`text-xs uppercase tracking-widest ${theme.textMuted} mb-4 flex items-center gap-2`}><Calendar className="w-4 h-4" /> Seçili Tarih: <span className={`${theme.text} font-bold`}>{new Date(selectedDate).toLocaleDateString('tr-TR', { day: 'numeric', month: 'long', year: 'numeric', weekday: 'long' })}</span></h3>
                        {selectedAppointments.length > 0 ? (
                            <div className="space-y-3">
                                {selectedAppointments.sort((a, b) => a.time.localeCompare(b.time)).map((app) => (
                                    <div key={app.id} className={`${theme.cardBg} border ${theme.border} p-4 rounded-xl flex items-center gap-4 shadow-sm`}>
                                        <div className="text-center min-w-[3rem]"><span className={`block font-bold text-sm ${theme.text}`}>{app.time}</span></div>
                                        <div className={`w-[1px] h-8 ${theme.border} bg-zinc-800`}></div>
                                        <div className="flex-1"><h4 className={`font-serif text-sm ${theme.text}`}>{app.name}</h4><div className="flex items-center gap-2 mt-0.5"><span className={`text-[10px] ${theme.textMuted}`}>{app.service}</span><span className={`text-[10px] ${theme.textLight} bg-zinc-800/50 px-1.5 py-0.5 rounded border border-zinc-700/50`}>{app.staff}</span></div></div>
                                    </div>
                                ))}
                            </div>
                        ) : (<div className={`text-center py-12 border border-dashed ${theme.border} rounded-xl bg-zinc-50/5 flex flex-col items-center justify-center gap-2`}><CalendarClock className={`w-8 h-8 ${theme.textMuted} opacity-50`} /><p className={`text-sm ${theme.textMuted}`}>Bu tarihte planlanmış randevu yok.</p></div>)}
                    </div>
                )}
            </div>
        </div>
    );
};

const DashboardHome = ({ isAdmin, showCiroDetails, setShowCiroDetails, showAllAppointments, setShowAllAppointments, appointments, displayedAppointments, activeStaff, totals, onUpdateAppointment, onAddAppointment, onCustomerArrived, darkMode, toggleTheme, onStaffClick, customers, currentUser, onMyProfileClick }) => {
    const [editingAppointment, setEditingAppointment] = useState(null);
    const [isCreatingAppointment, setIsCreatingAppointment] = useState(false);
    const theme = useThemeColors(darkMode);

    const handleSaveAppointment = (updatedAppointment) => {
        onUpdateAppointment(updatedAppointment);
        setEditingAppointment(null);
    };

    const handleCreateAppointment = (newAppointment) => {
        onAddAppointment(newAppointment);
        setIsCreatingAppointment(false);
    };
    
    const sortedActiveStaff = [...activeStaff].sort((a, b) => a.sortOrder - b.sortOrder);
    const staffDaily = currentUser && currentUser.dailyTotal ? currentUser.dailyTotal : '0 ₺';
    
    // Calculate today's appointment count based on user role
    const todayStr = getTodayDateString();
    const todayCount = appointments.filter(a => {
        const isToday = a.date === todayStr;
        if (!isToday) return false;
        if (isAdmin) return true; // Admin sees all
        // Staff sees only their own
        return a.staff === currentUser?.short || a.staff === currentUser?.name;
    }).length;

    return (
    <>
      {editingAppointment && (
          <EditAppointmentModal 
            appointment={editingAppointment} 
            onClose={() => setEditingAppointment(null)} 
            onSave={handleSaveAppointment} 
            darkMode={darkMode}
          />
      )}
      {isCreatingAppointment && (
          <CreateAppointmentModal 
            onClose={() => setIsCreatingAppointment(false)}
            onSave={handleCreateAppointment}
            darkMode={darkMode}
            customers={customers}
            currentUser={currentUser}
          />
      )}
      <div className={`flex flex-col h-full ${theme.bg} ${theme.text} animate-fade-in`}>
        <div className="flex-1 overflow-y-auto p-6 space-y-8 scrollbar-hide pb-24">
            <div className="flex justify-between items-start">
                <div>
                <p className={`${theme.textMuted} text-xs uppercase tracking-widest mb-1`}>{new Date().toLocaleDateString('tr-TR', { weekday: 'long', day: 'numeric', month: 'long' })}</p>
                <h2 className="text-xl font-light font-serif">{isAdmin ? 'Yönetici Girişi' : <>Merhaba, <span className="font-medium">{currentUser ? currentUser.name : 'Personel'}</span></>}</h2>
                </div>
                <button onClick={toggleTheme} className={`p-2 rounded-full ${theme.cardBg} border ${theme.border} ${theme.textMuted} hover:${theme.text}`}>{darkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}</button>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
                <div className={`${theme.cardBg} border ${theme.border} p-4 flex flex-col justify-between h-32 relative overflow-hidden`}>
                    <div className={`absolute top-0 right-0 w-8 h-8 ${darkMode ? 'bg-zinc-900' : 'bg-zinc-200'} rounded-bl-3xl`}></div>
                    <Calendar className={`w-6 h-6 ${theme.text} mb-2`} />
                    <div>
                        <span className="text-2xl font-serif block">{todayCount}</span>
                        <span className={`text-[10px] ${theme.textMuted} uppercase tracking-wider`}>Bugünkü Randevu</span>
                    </div>
                </div>
                
                {isAdmin ? (
                    <div onClick={() => setShowCiroDetails(!showCiroDetails)} className={`${theme.cardBg} border ${theme.border} p-4 flex flex-col justify-between h-32 relative overflow-hidden cursor-pointer ${theme.cardHover} active:scale-95 transition-all duration-300`}>
                        <div className={`absolute top-0 right-0 w-8 h-8 ${darkMode ? 'bg-zinc-900' : 'bg-zinc-200'} rounded-bl-3xl`}></div>
                        {showCiroDetails ? (
                             <div className="flex flex-col justify-center h-full space-y-2 animate-fade-in">
                                 <div className="flex justify-between items-center text-sm"><div className={`flex items-center gap-1 ${theme.textMuted}`}><Banknote className="w-3 h-3" /><span className="text-[10px] uppercase">Nakit</span></div><span className={`${theme.text} font-medium`}>{totals.cash.toLocaleString('tr-TR')}₺</span></div>
                                 <div className="flex justify-between items-center text-sm"><div className={`flex items-center gap-1 ${theme.textMuted}`}><CreditCard className="w-3 h-3" /><span className="text-[10px] uppercase">Kart</span></div><span className={`${theme.text} font-medium`}>{totals.card.toLocaleString('tr-TR')}₺</span></div>
                                 <div className={`pt-2 border-t ${theme.border} flex justify-between items-center text-xs`}><span className={theme.textLight}>Toplam</span><span className="text-red-700 font-bold">{totals.daily.toLocaleString('tr-TR')}₺</span></div>
                             </div>
                        ) : (
                            <>
                                <div className="w-7 h-7 flex items-center justify-center rounded-full border border-red-900/50 text-red-700 font-serif font-bold text-sm bg-red-900/10">₺</div>
                                <div><span className="text-xl font-serif block tracking-tight">{totals.daily.toLocaleString('tr-TR')} TL</span><span className={`text-[10px] ${theme.textMuted} uppercase tracking-wider flex items-center gap-1`}>Günlük Ciro <ChevronRight className={`w-3 h-3 ${theme.text}`} /></span></div>
                            </>
                        )}
                    </div>
                ) : (
                    <div onClick={onMyProfileClick} className={`${theme.cardBg} border ${theme.border} p-4 flex flex-col justify-between h-32 relative overflow-hidden cursor-pointer hover:opacity-80 transition-opacity`}>
                         <div className={`absolute top-0 right-0 w-8 h-8 ${darkMode ? 'bg-zinc-900' : 'bg-zinc-200'} rounded-bl-3xl`}></div>
                         <Wallet className={`w-6 h-6 ${theme.text} mb-2`} />
                         <div><span className="text-lg font-serif block">{staffDaily}</span><span className={`text-[10px] ${theme.textMuted} uppercase tracking-wider`}>Kişisel Ciro (Gün)</span></div>
                    </div>
                )}
            </div>
            
            <div>
            <div className="flex justify-between items-end mb-4">
                <h3 className="font-serif text-lg">Yaklaşan Randevular</h3>
                <div className="flex items-center gap-3">
                    <button onClick={() => setIsCreatingAppointment(true)} className="text-xs bg-red-900/20 text-red-600 px-3 py-1.5 rounded-full border border-red-900/30 flex items-center gap-1 hover:bg-red-900/30 transition-colors"><Plus className="w-3 h-3" /> Randevu Oluştur</button>
                    <button onClick={() => setShowAllAppointments(!showAllAppointments)} className="text-xs text-zinc-500 hover:text-zinc-300 transition-colors flex items-center gap-1">{showAllAppointments ? 'Gizle' : 'Tümünü Gör'} {showAllAppointments ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />}</button>
                </div>
            </div>
            <div className="space-y-3">
                {displayedAppointments.length > 0 ? displayedAppointments.map((item, index) => {
                    const isArrived = isTimeArrived(item.time);
                    return (
                    <div key={index} className={`flex items-center gap-4 py-4 border-b ${theme.border} animate-fade-in group px-2 -mx-2 rounded-lg relative transition-colors ${isArrived ? 'animate-pulse-red' : (isAdmin ? `cursor-pointer hover:${darkMode ? 'bg-zinc-900/50' : 'bg-zinc-50'}` : '')}`} style={{ animationDelay: `${index * 50}ms` }}>
                        <div className="text-center w-12"><span className={`block text-sm font-bold ${theme.text}`}>{item.time}</span></div>
                        <div className={`h-10 w-[1px] ${darkMode ? 'bg-zinc-800' : 'bg-zinc-300'}`}></div>
                        <div className={`flex-1 ${isAdmin ? 'cursor-pointer' : ''}`} onClick={() => isAdmin && setEditingAppointment(item)}>
                            <h4 className="text-sm font-medium">{item.name}</h4>
                            <div className="flex items-center gap-2"><p className={`text-xs ${theme.textMuted}`}>{item.service}</p>{isAdmin && <Edit2 className={`w-3 h-3 ${theme.textMuted} opacity-0 group-hover:opacity-100 transition-opacity`} />}</div>
                        </div>
                        <div className="flex items-center gap-2">
                             {(isAdmin || (currentUser && (currentUser.name === item.staff || currentUser.short === item.staff))) && (
                                <div className={`w-8 h-8 rounded-full ${darkMode ? 'bg-zinc-900' : 'bg-zinc-100'} flex items-center justify-center text-xs ${theme.textLight} border ${theme.border} overflow-hidden`}>{staffList.find(s => s.name === item.staff || s.short === item.staff)?.photo ? <img src={staffList.find(s => s.name === item.staff || s.short === item.staff).photo} alt={item.staff} className="w-full h-full object-cover" /> : item.staff}</div>
                             )}
                            {isAdmin && (<button onClick={(e) => { e.stopPropagation(); onCustomerArrived(item); }} className="w-8 h-8 rounded-full bg-green-900/20 border border-green-900/30 flex items-center justify-center text-green-600 hover:bg-green-900/40 hover:text-green-500 transition-colors" title="Müşteri Geldi"><LogIn className="w-4 h-4" /></button>)}
                        </div>
                    </div>
                )}) : <p className={`text-xs ${theme.textMuted} text-center py-4`}>Bugün için başka randevu bulunmuyor.</p>}
            </div>
            </div>
            {isAdmin && (<div className={`p-5 ${darkMode ? 'bg-zinc-900/40' : 'bg-zinc-50'} border ${theme.border} mt-4`}><div className="mb-4"><h3 className="font-serif text-lg">Personel Durumu</h3></div><div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide">{sortedActiveStaff.map((staff, i) => (<div key={i} onClick={() => onStaffClick(staff)} className={`flex-shrink-0 text-center group cursor-pointer ${staff.shift === 'İzinli' ? 'opacity-50 grayscale' : ''}`}><div className={`w-14 h-14 rounded-full border-2 ${theme.border} ${theme.bg} flex items-center justify-center text-sm font-serif mb-2 relative transition-all duration-300 group-hover:border-red-800 overflow-hidden`}>{staff.photo ? <img src={staff.photo} alt={staff.name} className="w-full h-full object-cover" /> : staff.initial}</div><span className={`text-[10px] ${theme.textMuted} group-hover:${theme.text} transition-colors uppercase tracking-wider block font-bold`}>{staff.name}</span><span className={`text-[9px] ${theme.textMuted} mt-0.5 block`}>{staff.shift}</span></div>))}</div></div>)}
        </div>
      </div>
    </>
    );
};

const Dashboard = ({ type, onLogout, darkMode, toggleTheme, currentUser }) => {
  const isAdmin = type === 'admin';
  const [showCiroDetails, setShowCiroDetails] = useState(false);
  const [showAllAppointments, setShowAllAppointments] = useState(false);
  const [activeTab, setActiveTab] = useState('home'); 
  const [isMenuOpen, setIsMenuOpen] = useState(false); 
  const [selectedActiveTicket, setSelectedActiveTicket] = useState(null);
  const [selectedStaff, setSelectedStaff] = useState(null); 
  const [dailyNotes, setDailyNotes] = useState([]); 
  const [isCreatingAppointment, setIsCreatingAppointment] = useState(false); 
  
  // Lifted state for Monthly Report
  const [monthlyHistory, setMonthlyHistory] = useState(generateMockMonthlyData());
  const [isDayEnded, setIsDayEnded] = useState(false);

  const theme = useThemeColors(darkMode);

  const [transactions, setTransactions] = useState(initialDailyTransactions);
  const [activeTickets, setActiveTickets] = useState(initialActiveTickets);
  const [appointments, setAppointments] = useState(initialAppointments);
  const [customers, setCustomers] = useState(initialCustomers); 
  
  const [totals, setTotals] = useState(initialTotalsValue);

  const todayIndex = (new Date().getDay() + 6) % 7; 
  const todayName = DAYS[todayIndex];
  const todaySchedule = WEEKLY_SCHEDULE[todayName];
  
  const activeStaff = staffList.map(s => {
      let shift = '10:00 Giriş';
      let sortOrder = 1;

      if (todaySchedule.duty.includes(s.name)) {
          shift = 'Nöbetçi';
          sortOrder = 2; 
      } else if (todaySchedule.in11.includes(s.name)) {
          shift = '11:00 Giriş';
          sortOrder = 3;
      } else if (todaySchedule.off.includes(s.name)) {
          shift = 'İzinli';
          sortOrder = 4;
      } else {
           shift = '10:00 Giriş';
           sortOrder = 1;
      }
      return { ...s, shift, sortOrder };
  });

  const todaysAppointments = appointments.filter(a => a.date === getTodayDateString());
  let userAppointments = todaysAppointments;
  if (!isAdmin && currentUser) {
      userAppointments = todaysAppointments.filter(app => app.staff === currentUser.short || app.staff === currentUser.name);
  }
  const displayedAppointments = showAllAppointments ? userAppointments : userAppointments.slice(0, 3);

  const handleMenuClick = (tab) => {
      setActiveTab(tab);
      setIsMenuOpen(false);
      setSelectedActiveTicket(null);
      if (tab === 'staff-list') setSelectedStaff(null);
  };

  const handleTicketClick = (ticket) => {
      setSelectedActiveTicket(ticket);
  };

  const handleStaffClick = (staff) => {
      setSelectedStaff(staff);
      setActiveTab('staff-list');
  };

  const handleAddNote = (note) => {
      const newNote = {
          id: Date.now(),
          text: note,
          time: new Date().toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit' })
      };
      setDailyNotes(prev => [newNote, ...prev]);
  };

  const handleDeleteNote = (id) => {
      setDailyNotes(prev => prev.filter(note => note.id !== id));
  };
  
  // ADDED: Handler to add note to customer history
  const handleAddCustomerNote = (customerId, noteText) => {
      const staffName = currentUser ? (currentUser.name || 'Personel') : 'Personel';
      setCustomers(prevCustomers => prevCustomers.map(c => {
        if (c.id === customerId) {
            return {
                ...c,
                history: [{
                    date: new Date().toLocaleDateString('tr-TR', { day: 'numeric', month: 'long', year: 'numeric' }),
                    service: 'Genel Not',
                    staff: staffName,
                    note: noteText
                }, ...c.history]
            };
        }
        return c;
      }));
  };

  const handlePaymentComplete = (paymentData) => {
      setActiveTickets(prev => prev.filter(t => t.id !== paymentData.ticketId));

      const newTransaction = {
          id: Date.now(),
          time: new Date().toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit' }),
          customer: paymentData.customer,
          service: paymentData.services.map(s => s.name).join(', '),
          staff: paymentData.staff,
          price: paymentData.total,
          discount: paymentData.discount, 
          method: paymentData.method
      };
      setTransactions(prev => [newTransaction, ...prev]);

      setTotals(prev => ({
          daily: prev.daily + paymentData.total,
          cash: prev.cash + (paymentData.method === 'cash' ? paymentData.total : 0),
          card: prev.card + (paymentData.method === 'card' ? paymentData.total : 0),
          discount: prev.discount + paymentData.discount
      }));

      // Update Customer History
      setCustomers(prevCustomers => prevCustomers.map(c => {
        if (c.name === paymentData.customer) {
            return {
                ...c,
                history: [{
                    date: new Date().toLocaleDateString('tr-TR', { day: 'numeric', month: 'long', year: 'numeric' }),
                    service: paymentData.services.map(s => s.name).join(', '),
                    staff: paymentData.staff,
                    note: `Toplam: ${paymentData.total}₺`
                }, ...c.history]
            };
        }
        return c;
      }));

      setSelectedActiveTicket(null);
      setActiveTab('daily-report');
  };

  const handleEndOfDay = () => {
    if (isDayEnded) return;

    const todayRecord = {
        id: `today-${Date.now()}`,
        date: new Date().toLocaleDateString('tr-TR', { day: 'numeric', month: 'long' }),
        total: totals.daily,
        cash: totals.cash,
        card: totals.card,
        isToday: true
    };

    setMonthlyHistory(prev => [todayRecord, ...prev]);
    setIsDayEnded(true);
  };

  const updateAppointment = (updatedApp) => {
      setAppointments(prev => prev.map(app => app.id === updatedApp.id ? updatedApp : app));
  };

  const addAppointment = (newApp) => {
      const id = Math.max(...appointments.map(a => a.id)) + 1;
      setAppointments(prev => [{ id, ...newApp }, ...prev]);
      
      if (newApp.isNew) {
          const newCustomer = {
              id: Math.max(...customers.map(c => c.id)) + 1,
              name: newApp.name,
              phone: newApp.phone, 
              history: []
          };
          setCustomers(prev => [...prev, newCustomer].sort((a, b) => a.name.localeCompare(b.name)));
      }
      setIsCreatingAppointment(false);
  };

  const handleCustomerArrived = (appointment) => {
    setAppointments(prev => prev.filter(a => a.id !== appointment.id));
    
    const services = appointment.services || [{ name: appointment.service, price: 0, category: 'Saç' }];
    
    const newTicket = {
        id: Date.now(),
        customer: appointment.name,
        staff: appointment.staff,
        startTime: new Date().toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit' }),
        services: services
    };
    
    setActiveTickets(prev => [newTicket, ...prev]);
    setActiveTab('active-tickets');
  };

  let content;
  if (selectedActiveTicket) {
      content = <PaymentScreen ticket={selectedActiveTicket} onBack={() => setSelectedActiveTicket(null)} onComplete={handlePaymentComplete} darkMode={darkMode} />;
  } else {
      switch(activeTab) {
          case 'home':
              content = <DashboardHome 
                isAdmin={isAdmin}
                currentUser={currentUser}
                showCiroDetails={showCiroDetails}
                setShowCiroDetails={setShowCiroDetails}
                showAllAppointments={showAllAppointments}
                setShowAllAppointments={setShowAllAppointments}
                appointments={appointments}
                displayedAppointments={displayedAppointments}
                activeStaff={activeStaff}
                totals={totals}
                onUpdateAppointment={updateAppointment}
                onAddAppointment={addAppointment}
                onCustomerArrived={handleCustomerArrived}
                onStaffClick={handleStaffClick}
                onMyProfileClick={() => setActiveTab('my-profile')}
                darkMode={darkMode}
                toggleTheme={toggleTheme}
                customers={customers}
            />;
            break;
          case 'customers':
              content = <CustomersScreen 
                            customers={customers} 
                            darkMode={darkMode} 
                            currentUser={currentUser} 
                            onAddCustomerNote={handleAddCustomerNote}
                        />;
              break;
          case 'daily-report':
              content = <DailyReportScreen 
                  transactions={transactions} 
                  totals={totals} 
                  dailyNotes={dailyNotes}
                  onAddNote={handleAddNote}
                  onDeleteNote={handleDeleteNote}
                  isAdmin={isAdmin} 
                  darkMode={darkMode}
                  onEndOfDay={handleEndOfDay}
                  isDayEnded={isDayEnded}
                  activeTicketCount={activeTickets.length} // Pass Active Ticket Count
              />;
              break;
          case 'monthly-report':
              content = <MonthlyReportScreen history={monthlyHistory} darkMode={darkMode} />;
              break;
          case 'staff-list':
              content = <StaffListScreen darkMode={darkMode} selectedStaff={selectedStaff} setSelectedStaff={setSelectedStaff} />;
              break;
          case 'active-tickets':
              content = <ActiveTicketsScreen tickets={activeTickets} onTicketClick={handleTicketClick} darkMode={darkMode} />;
              break;
          case 'work-schedule':
              content = <WorkScheduleScreen darkMode={darkMode} />;
              break;
          case 'agenda':
              content = <AgendaScreen 
                  appointments={appointments} 
                  onAddAppointment={() => setIsCreatingAppointment(true)}
                  darkMode={darkMode} 
              />;
              break;
          case 'my-profile': 
              content = <StaffDetailScreen staff={currentUser} onBack={() => setActiveTab('home')} darkMode={darkMode} />; 
              break;
          default:
              content = <DashboardHome 
                isAdmin={isAdmin}
                currentUser={currentUser}
                showCiroDetails={showCiroDetails}
                setShowCiroDetails={setShowCiroDetails}
                showAllAppointments={showAllAppointments}
                setShowAllAppointments={setShowAllAppointments}
                appointments={appointments}
                displayedAppointments={displayedAppointments}
                activeStaff={activeStaff}
                totals={totals}
                onUpdateAppointment={updateAppointment}
                onAddAppointment={addAppointment}
                onCustomerArrived={handleCustomerArrived}
                onStaffClick={handleStaffClick}
                darkMode={darkMode}
                toggleTheme={toggleTheme}
                customers={customers}
            />;
      }
  }

  return (
    <div className={`flex flex-col h-full ${theme.bg} ${theme.text} animate-fade-in relative`}>
      {isCreatingAppointment && (
          <CreateAppointmentModal 
            onClose={() => setIsCreatingAppointment(false)}
            onSave={addAppointment}
            darkMode={darkMode}
            customers={customers}
            currentUser={currentUser}
          />
      )}

      {activeTab === 'home' && !selectedActiveTicket && (
        <div className={`h-20 border-b ${theme.border} flex items-center justify-between px-6 ${darkMode ? 'bg-black/80' : 'bg-white/80'} backdrop-blur-md sticky top-0 z-50`}>
            <h3 className="font-serif text-xl tracking-tight">{isAdmin ? 'ERDEM KIRAMER' : 'Profilim'}</h3>
            <div className="flex items-center gap-4"><Bell className={`w-5 h-5 ${theme.textMuted}`} /><button onClick={onLogout}><LogOut className="w-5 h-5 text-red-700" /></button></div>
        </div>
      )}

      <div className="flex-1 overflow-hidden relative">
          {content}
      </div>

      {isMenuOpen && (
          <div className={`absolute inset-0 ${darkMode ? 'bg-black/95' : 'bg-white/95'} backdrop-blur-md z-50 flex flex-col items-center justify-center p-8 animate-slide-up`}>
              <button 
                onClick={() => setIsMenuOpen(false)}
                className={`absolute top-6 right-6 ${theme.textMuted} hover:${theme.text}`}
              >
                  <X className="w-8 h-8" />
              </button>

              <div className="w-full max-w-xs space-y-4">
                  <h3 className={`font-serif text-2xl text-center mb-6 border-b ${theme.border} pb-4`}>Menü</h3>
                  
                  <button onClick={() => handleMenuClick('home')} className="w-full flex items-center gap-4 text-left group">
                      <div className={`w-12 h-12 ${theme.iconBg} rounded-lg flex items-center justify-center ${theme.textMuted} group-hover:bg-red-900 group-hover:text-white transition-colors`}>
                          <Menu className="w-6 h-6" />
                      </div>
                      <span className="text-lg font-light group-hover:pl-2 transition-all">Anasayfa</span>
                  </button>

                  {isAdmin && (
                    <>
                        <button onClick={() => handleMenuClick('active-tickets')} className="w-full flex items-center gap-4 text-left group">
                            <div className={`w-12 h-12 ${theme.iconBg} rounded-lg flex items-center justify-center ${theme.textMuted} group-hover:bg-red-900 group-hover:text-white transition-colors`}>
                                <Calculator className="w-6 h-6" />
                            </div>
                            <span className="text-lg font-light group-hover:pl-2 transition-all">Açık İşlemler</span>
                        </button>

                        <button onClick={() => handleMenuClick('daily-report')} className="w-full flex items-center gap-4 text-left group">
                            <div className={`w-12 h-12 ${theme.iconBg} rounded-lg flex items-center justify-center ${theme.textMuted} group-hover:bg-red-900 group-hover:text-white transition-colors`}>
                                <FileBarChart className="w-6 h-6" />
                            </div>
                            <span className="text-lg font-light group-hover:pl-2 transition-all">Günlük Rapor</span>
                        </button>

                         <button onClick={() => handleMenuClick('monthly-report')} className="w-full flex items-center gap-4 text-left group">
                            <div className={`w-12 h-12 ${theme.iconBg} rounded-lg flex items-center justify-center ${theme.textMuted} group-hover:bg-red-900 group-hover:text-white transition-colors`}>
                                <PieChart className="w-6 h-6" />
                            </div>
                            <span className="text-lg font-light group-hover:pl-2 transition-all">Aylık Rapor</span>
                        </button>
                    </>
                  )}

                  <button onClick={() => handleMenuClick('work-schedule')} className="w-full flex items-center gap-4 text-left group">
                      <div className={`w-12 h-12 ${theme.iconBg} rounded-lg flex items-center justify-center ${theme.textMuted} group-hover:bg-red-900 group-hover:text-white transition-colors`}>
                          <CalendarClock className="w-6 h-6" />
                      </div>
                      <span className="text-lg font-light group-hover:pl-2 transition-all">Çalışma Programı</span>
                  </button>

                  {isAdmin ? (
                      <button onClick={() => handleMenuClick('staff-list')} className="w-full flex items-center gap-4 text-left group">
                          <div className={`w-12 h-12 ${theme.iconBg} rounded-lg flex items-center justify-center ${theme.textMuted} group-hover:bg-red-900 group-hover:text-white transition-colors`}>
                              <UserCheck className="w-6 h-6" />
                          </div>
                          <span className="text-lg font-light group-hover:pl-2 transition-all">Personel Yönetimi</span>
                      </button>
                  ) : (
                      <button onClick={() => handleMenuClick('my-profile')} className="w-full flex items-center gap-4 text-left group">
                          <div className={`w-12 h-12 ${theme.iconBg} rounded-lg flex items-center justify-center ${theme.textMuted} group-hover:bg-red-900 group-hover:text-white transition-colors`}>
                              <User className="w-6 h-6" />
                          </div>
                          <span className="text-lg font-light group-hover:pl-2 transition-all">Profilim</span>
                      </button>
                  )}
              </div>
          </div>
      )}
      
      <div className={`h-16 ${theme.navBg} border-t ${theme.navBorder} flex items-center justify-around ${theme.textMuted} absolute bottom-0 w-full z-40`}>
        {isAdmin ? (
            <button onClick={() => setActiveTab('agenda')} className={`flex flex-col items-center gap-1 transition-colors ${activeTab === 'agenda' ? theme.text : `hover:${theme.text}`}`}>
              <Calendar className="w-5 h-5" /><span className="text-[9px] uppercase tracking-wider">Ajanda</span>
            </button>
        ) : (
            /* Spacer to keep FAB centered for staff */
            <div className="w-10" />
        )}
        
        <button 
            onClick={() => setIsMenuOpen(!isMenuOpen)} 
            className={`flex flex-col items-center gap-1 transition-colors -mt-6 ${isMenuOpen ? theme.text : `hover:${theme.text}`}`}
        >
             <div className={`w-14 h-14 rounded-full border ${theme.border} ${theme.cardBg} flex items-center justify-center transition-all ${isMenuOpen ? 'border-red-600 bg-red-900/20 rotate-45' : (activeTab === 'home' ? 'border-red-900 text-red-900 shadow-[0_0_15px_rgba(153,27,27,0.3)]' : theme.textMuted)}`}>
                {isMenuOpen ? <span className="font-serif text-xl">+</span> : <span className={`font-serif text-xl ${activeTab === 'home' ? 'text-red-700' : ''}`}>EK</span>}
             </div>
        </button>

        <button onClick={() => setActiveTab('customers')} className={`flex flex-col items-center gap-1 transition-colors ${activeTab === 'customers' ? theme.text : `hover:${theme.text}`}`}>
          <Users className="w-5 h-5" /><span className="text-[9px] uppercase tracking-wider">Müşteriler</span>
        </button>
      </div>
    </div>
  );
};

const LandingScreen = ({ onSelectType, darkMode }) => {
    const theme = useThemeColors(darkMode);
    return (
    <div className={`flex flex-col h-full ${theme.bg} ${theme.text} relative overflow-hidden animate-fade-in`}>
      <div className="absolute top-0 left-0 w-1 h-32 bg-red-700"></div>
      <div className="flex-1 flex flex-col justify-center items-center px-8 z-10">
        <div className="text-center mb-16">
          <h1 className="font-serif text-5xl tracking-tighter mb-2">ERDEM<br />KIRAMER</h1>
          <div className="flex items-center justify-center gap-2">
            <div className={`h-[1px] w-8 ${darkMode ? 'bg-zinc-700' : 'bg-zinc-300'}`}></div>
            <p className={`font-light ${theme.textMuted} text-sm tracking-widest uppercase`}>İstinyePark</p>
            <div className={`h-[1px] w-8 ${darkMode ? 'bg-zinc-700' : 'bg-zinc-300'}`}></div>
          </div>
        </div>
        <div className="w-full space-y-6">
          <button onClick={() => onSelectType('admin')} className={`group w-full border ${theme.border} hover:${darkMode ? 'border-white' : 'border-black'} transition-all duration-500 h-16 flex items-center justify-between px-6 ${theme.cardBg} backdrop-blur-sm`}>
            <div className="flex items-center gap-4">
              <div className="w-1 h-1 bg-red-600 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"></div>
              <span className="font-serif text-xl">Yönetici Girişi</span>
            </div>
            <ChevronRight className={`w-5 h-5 ${theme.textMuted} group-hover:${theme.text} transition-colors`} />
          </button>
          <button onClick={() => onSelectType('staff')} className={`group w-full border ${theme.border} hover:${darkMode ? 'border-white' : 'border-black'} transition-all duration-500 h-16 flex items-center justify-between px-6 ${theme.cardBg} backdrop-blur-sm`}>
             <div className="flex items-center gap-4">
              <div className={`w-1 h-1 ${darkMode ? 'bg-zinc-500' : 'bg-zinc-400'} rounded-full opacity-0 group-hover:opacity-100 transition-opacity`}></div>
              <span className="font-serif text-xl">Personel Girişi</span>
            </div>
            <ChevronRight className={`w-5 h-5 ${theme.textMuted} group-hover:${theme.text} transition-colors`} />
          </button>
        </div>
      </div>
      <div className="pb-8 text-center"><p className={`text-[10px] ${theme.textMuted} tracking-widest uppercase`}>Est. 1968</p></div>
    </div>
    );
};

const LoginScreen = ({ type, onBack, onLogin, darkMode }) => {
    const theme = useThemeColors(darkMode);
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');

    const handleLogin = () => {
        setError('');
        if (type === 'admin') {
             if (username === 'admin' && password === '1111') {
                onLogin({ type: 'admin', name: 'Yönetici' });
             } else {
                 setError('Hatalı kullanıcı adı veya şifre.');
             }
        } else {
             // Staff login logic
            if (password === '1111') {
                const staff = staffList.find(s => 
                    s.name.toLowerCase() === username.toLowerCase() || 
                    s.short.toLowerCase() === username.toLowerCase()
                );
                
                if (staff) {
                    onLogin({ type: 'staff', ...staff });
                } else {
                    setError('Personel bulunamadı.');
                }
            } else {
                setError('Hatalı şifre.');
            }
        }
    };

    return (
    <div className={`flex flex-col h-full ${theme.bg} ${theme.text} px-8 pt-20 relative animate-fade-in`}>
      <button onClick={onBack} className={`absolute top-8 left-6 ${theme.textMuted} hover:${theme.text} transition-colors text-sm uppercase tracking-widest flex items-center gap-2`}><ChevronRight className="w-4 h-4 rotate-180" /> Geri</button>
      <div className="mb-12"><span className="text-red-700 text-xs font-bold tracking-widest uppercase block mb-2">{type === 'admin' ? 'Yönetim Paneli' : 'Personel Ekranı'}</span><h2 className="font-serif text-4xl">Giriş Yap</h2></div>
      
      {error && (
        <div className="mb-6 p-3 bg-red-900/20 border border-red-900/50 rounded-lg flex items-center gap-2 text-red-500 text-sm">
            <AlertCircle className="w-4 h-4" />
            {error}
        </div>
      )}

      <div className="space-y-8">
        <div className="space-y-6">
          <div className="relative group">
              <User className={`absolute left-0 bottom-3 w-5 h-5 ${theme.textMuted} group-focus-within:${theme.text} transition-colors`} />
              <input 
                type="text" 
                placeholder="Kullanıcı Adı" 
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className={`w-full bg-transparent border-b ${theme.border} py-3 pl-8 ${theme.text} focus:outline-none focus:border-red-700 transition-colors font-light placeholder-zinc-500`} 
              />
          </div>
          <div className="relative group">
              <Lock className={`absolute left-0 bottom-3 w-5 h-5 ${theme.textMuted} group-focus-within:${theme.text} transition-colors`} />
              <input 
                type="password" 
                placeholder="Şifre" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className={`w-full bg-transparent border-b ${theme.border} py-3 pl-8 ${theme.text} focus:outline-none focus:border-red-700 transition-colors font-light placeholder-zinc-500`} 
              />
          </div>
        </div>
        <button onClick={handleLogin} className={`w-full ${darkMode ? 'bg-white text-black hover:bg-zinc-200' : 'bg-black text-white hover:bg-zinc-800'} font-medium h-14 mt-8 transition-colors flex items-center justify-center gap-2`}><span>GİRİŞ YAP</span><ChevronRight className="w-4 h-4" /></button>
      </div>
    </div>
    );
};

export default function App() {
  const [currentView, setCurrentView] = useState('landing');
  const [userType, setUserType] = useState(null); // 'admin' or 'staff' initially for login flow
  const [currentUser, setCurrentUser] = useState(null); // Full user object after login
  const [darkMode, setDarkMode] = useState(true);

  const toggleTheme = () => setDarkMode(!darkMode);

  const handleSelectType = (type) => { setUserType(type); setCurrentView(type === 'admin' ? 'adminLogin' : 'staffLogin'); };
  
  const handleLoginSuccess = (user) => { 
      setCurrentUser(user);
      setCurrentView('dashboard'); 
  };
  
  const handleLogout = () => { 
      setCurrentView('landing'); 
      setUserType(null); 
      setCurrentUser(null);
  };
  
  const handleBack = () => { setCurrentView('landing'); setUserType(null); }

  return (
    <div className={`min-h-screen ${darkMode ? 'bg-zinc-900' : 'bg-gray-100'} flex items-center justify-center font-montserrat`}>
      <GlobalStyles />
      <div className={`w-full max-w-[400px] h-[100dvh] max-h-[900px] ${darkMode ? 'bg-black' : 'bg-white'} shadow-2xl overflow-hidden relative border-x ${darkMode ? 'border-zinc-800' : 'border-zinc-200'}`}>
        {currentView === 'landing' && <LandingScreen onSelectType={handleSelectType} darkMode={darkMode} />}
        {(currentView === 'adminLogin' || currentView === 'staffLogin') && <LoginScreen type={userType} onBack={handleBack} onLogin={handleLoginSuccess} darkMode={darkMode} />}
        {currentView === 'dashboard' && <Dashboard type={userType} currentUser={currentUser} onLogout={handleLogout} darkMode={darkMode} toggleTheme={toggleTheme} />}
      </div>
    </div>
  );
}