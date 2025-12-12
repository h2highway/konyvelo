import React, { useState } from 'react';
import { CreditCard, Users, Briefcase, CheckCircle, AlertTriangle, Wallet, Sparkles, Loader2, Send, Lock, PiggyBank, ArrowDownRight, UserPlus, CalendarCheck, LogOut, KeyRound } from 'lucide-react';

// --- TÍPUS DEFINÍCIÓK ---

interface LoginScreenProps {
  onLogin: () => void;
}

interface DashboardProps {
  onLogout: () => void;
}

interface TabButtonProps {
  id: string;
  label: string;
  active: string;
  onClick: (id: string) => void;
  color: string;
  icon?: React.ReactNode;
  disabled?: boolean;
}

interface SzepItemProps {
  label: string;
  amount: number;
  acc: string;
  checked: boolean;
  onToggle: () => void;
}

interface TaxRowProps {
  title: string;
  amount?: number;
  acc: string;
  checked: boolean;
  onToggle: () => void;
  tag?: string | boolean | null;
}

interface JobData {
  active: boolean;
  gross?: number;
  net?: number;
  comment?: string;
  acc?: string;
  color?: string;
  alert?: string;
  title?: string;
}

// Külön definiáljuk a NAV adatokat, hogy bővíthető legyen
interface NavData {
  szja?: number;
  tb?: number;
  szocho?: number;
  total?: number;
  deadline?: string;
  note?: string;
  szochoAcc?: string;
  // Előrejelzés specifikus mezők (opcionálisak)
  szochoOriginal?: number;
  szochoPayable?: number;
  deducted?: number;
}

interface MonthData {
  isHistoric: boolean;
  jobs: Record<string, JobData>;
  nav: NavData;
  szep: {
    szallas: number;
    aktiv: number;
  };
}

// --- BELÉPŐ KÉPERNYŐ KOMPONENS ---
const LoginScreen: React.FC<LoginScreenProps> = ({ onLogin }) => {
  const [inputPin, setInputPin] = useState('');
  const [error, setError] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (inputPin === '2903') {
      onLogin();
    } else {
      setError(true);
      setInputPin('');
      setTimeout(() => setError(false), 2000);
    }
  };

  return (
    <div className="min-h-screen bg-slate-900 flex flex-col items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl p-8 w-full max-w-sm text-center border-4 border-slate-800">
        <div className="bg-indigo-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
          <Lock className="w-8 h-8 text-indigo-600" />
        </div>
        <h1 className="text-2xl font-bold text-slate-800 mb-2">Biztonságos Belépés</h1>
        <p className="text-slate-500 mb-6 text-sm">H2 Highway Pénzügyi Műszerfal</p>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <input
              type="password"
              inputMode="numeric"
              maxLength={4}
              placeholder="PIN Kód"
              className={`w-full text-center text-2xl tracking-widest font-bold py-3 border-2 rounded-xl outline-none focus:border-indigo-500 transition-colors ${error ? 'border-red-500 bg-red-50 text-red-600' : 'border-slate-200 bg-slate-50 text-slate-800'}`}
              value={inputPin}
              onChange={(e) => setInputPin(e.target.value)}
              autoFocus
            />
          </div>
          <button 
            type="submit" 
            className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 rounded-xl transition-all active:scale-95 flex items-center justify-center gap-2"
          >
            <KeyRound className="w-5 h-5"/> Belépés
          </button>
        </form>
        {error && <p className="text-red-500 text-xs font-bold mt-4 animate-pulse">Hibás PIN kód!</p>}
      </div>
      <p className="text-slate-500 text-xs mt-8">Védett rendszer &copy; 2025</p>
    </div>
  );
};

// --- FŐ ALKALMAZÁS KOMPONENS (DASHBOARD) ---
const Dashboard: React.FC<DashboardProps> = ({ onLogout }) => {
  // --- ÁLLAPOTOK ---
  const [activeTab, setActiveTab] = useState<string>('40h'); 
  const [month, setMonth] = useState<string>('2025-11');
  const [checks, setChecks] = useState<Record<string, boolean>>({
    'nav1': month === '2025-11'
  }); 
  
  // AI Állapotok
  const [aiSummary, setAiSummary] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [chatInput, setChatInput] = useState('');
  const [chatResponse, setChatResponse] = useState('');
  const [isChatting, setIsChatting] = useState(false);

  // API Kulcs
  const apiKey = ""; 

  // Céges adatok
  const TAX_ID = "28728829-2-13"; 
  
  // Bankszámlák
  const ACC_UNICREDIT = "10918001-00000019-08890009";
  const ACC_ERSTE = "11600006-30000006-11761287";
  const ACC_OTP_AKOS = "11600006-00000002-02476465"; 

  // NAV Számlák
  const NAV_ACC = {
    szja: "10032000-06055950", 
    tb: "10032000-06055819",   
    szocho: "10032000-06055912", 
  };

  // Túlfizetések rögzítése
  const OVERPAYMENTS = {
    szocho: 70499 // Novemberi túlfizetés
  };

  // --- ADATBÁZIS ---
  const DATABASE: Record<string, MonthData> = {
    '2025-10': {
      isHistoric: true,
      jobs: {
        '5h': { active: true, gross: 31709, net: 21087, comment: "Tört hónap (Okt 9-től)", acc: ACC_UNICREDIT, color: "emerald" },
        '40h': { active: false, comment: "Még nem élő jogviszony", color: "indigo" },
        'social': { active: false, comment: "Csak 2026-tól", color: "purple" }
      },
      nav: { szja: 5000, tb: 6000, szocho: 7000, total: 18000, deadline: "2025.11.12" }, 
      szep: { szallas: 0, aktiv: 0 }
    },
    '2025-11': {
      isHistoric: true,
      jobs: {
        '5h': { active: true, gross: 43600, net: 28994, comment: "Teljes hónap", acc: ACC_UNICREDIT, color: "emerald" },
        '40h': { active: true, gross: 480000, net: 467700, comment: "Tört hónap (Nov 19-től)", alert: "Családi kedv. érvényesítve", acc: ACC_ERSTE, color: "indigo" },
        'social': { active: false, comment: "Csak 2026-tól", color: "purple" }
      },
      nav: {
        szja: 6000,
        tb: 20000,
        szocho: 0, 
        total: 26000,
        deadline: "2025.12.12", 
        note: "Figyelem: Véletlen SZOCHO utalás történt (70.499 Ft), ami túlfizetés!"
      },
      szep: { szallas: 14800, aktiv: 3900 }
    },
    '2025-12': {
      isHistoric: false, 
      jobs: {
        '5h': { active: true, gross: 43600, acc: ACC_UNICREDIT, color: "emerald" },
        '40h': { active: true, gross: 1200000, acc: ACC_ERSTE, color: "indigo" },
        'social': { active: false, comment: "Csak 2026-tól", color: "purple" }
      },
      nav: { deadline: "2026.01.12" }, 
      szep: { szallas: 38200, aktiv: 10200 }
    },
    '2026-01': {
      isHistoric: false, 
      jobs: {
        '5h': { active: true, gross: 43600, acc: ACC_UNICREDIT, color: "emerald" },
        '40h': { active: true, gross: 1200000, acc: ACC_ERSTE, color: "indigo" },
        'social': { 
            active: true, 
            gross: 902000, 
            acc: ACC_OTP_AKOS, 
            comment: "Új belépő! (Szerződés szerint)", 
            title: "Social Media Menedzser",
            color: "purple"
        }
      },
      nav: { deadline: "2026.02.12" }, 
      szep: { szallas: 38200, aktiv: 10200 } 
    }
  };

  // --- LOGIKA ---
  const currentData = DATABASE[month];
  const currentJobData = currentData.jobs[activeTab];

  // Kalkuláció
  const calculateForecast = () => {
    if (currentData.isHistoric) return null;

    const gross = currentJobData.gross || 0;
    const isFamilyFriendly = activeTab === '40h'; 
    
    // Adók
    let tb = Math.round(gross * 0.185);
    let szja = Math.round(gross * 0.15);
    let szocho = Math.round(gross * 0.13);
    
    // Családi kedvezmény
    if (isFamilyFriendly) {
        const benefit = 99000;
        const szjaDeduction = Math.min(szja, benefit);
        szja -= szjaDeduction;
        const remainingBenefit = benefit - szjaDeduction;
        tb -= Math.min(tb, remainingBenefit);
    }

    const net = gross - tb - szja;
    
    // SZÉP kártya
    const hasSzepCard = activeTab === '40h';
    const szepTotal = (hasSzepCard ? currentData.szep.szallas + currentData.szep.aktiv : 0);
    const szepSzocho = Math.round(szepTotal * 0.13);
    const szepSzja = Math.round(szepTotal * 0.15);
    
    const totalSzochoLiability = szocho + szepSzocho;
    
    // Túlfizetés levonás
    let deductible = 0;
    if (month === '2025-12' && activeTab === '40h') {
        deductible = OVERPAYMENTS.szocho;
    }

    const szochoPayable = Math.max(0, totalSzochoLiability - deductible);

    return {
        net: net,
        nav: {
            szja: szja + szepSzja,
            tb: tb,
            // Hozzáadva a 'szocho' mezőt is a kompatibilitás miatt
            szocho: szochoPayable,
            szochoOriginal: totalSzochoLiability,
            szochoPayable: szochoPayable,
            deducted: deductible
        } as NavData
    };
  };

  const forecast = calculateForecast();

  // Megjelenítendő értékek
  const displayValues = {
    net: (currentData.isHistoric && currentJobData.net) ? currentJobData.net : forecast?.net || 0,
    nav: (currentData.isHistoric && currentData.nav.total) ? currentData.nav : forecast?.nav,
    gross: currentJobData?.gross || 0
  };

  const toggleCheck = (id: string) => setChecks(prev => ({ ...prev, [id]: !prev[id] }));

  // --- GEMINI API ---
  const generateAnalysis = async () => {
    setIsGenerating(true);
    setAiSummary('');
    try {
      const prompt = `Szerepelj könyvelőként. H2 Highway Kft, ${month}. ${activeTab} pozíció. Bruttó: ${displayValues.gross}. NAV: ${month === '2025-11' ? 'Túlfizetés történt.' : 'Rendes elszámolás.'} Új belépő Ákos (2026.01.01). Említsd a határidőt (${currentData.nav.deadline}).`;
      
      const response = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-09-2025:generateContent?key=${apiKey}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }] }),
        }
      );
      const data = await response.json();
      setAiSummary(data.candidates?.[0]?.content?.parts?.[0]?.text || "Hiba.");
    } catch (e) { setAiSummary("Hiba történt."); } 
    finally { setIsGenerating(false); }
  };

  const askAccountant = async () => {
    if (!chatInput) return;
    setIsChatting(true);
    try {
      const response = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-09-2025:generateContent?key=${apiKey}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ contents: [{ parts: [{ text: `Válaszolj röviden, szakértőként magyarul: "${chatInput}"` }] }] }),
        }
      );
      const data = await response.json();
      setChatResponse(data.candidates?.[0]?.content?.parts?.[0]?.text || "Hiba.");
    } catch (e) { setChatResponse("Hiba történt."); }
    finally { setIsChatting(false); }
  };

  // --- STYLE ---
  const getThemeColors = (color: string | undefined, isActive: boolean | undefined) => {
      if (!isActive) return { bg: 'bg-slate-100', border: 'border-slate-200', text: 'text-slate-500', btn: 'bg-slate-200', active: 'bg-slate-300' };
      switch(color) {
          case 'indigo': return { bg: 'bg-indigo-50', border: 'border-indigo-200', text: 'text-indigo-900', btn: 'bg-indigo-600 hover:bg-indigo-700', active: 'bg-indigo-700' };
          case 'emerald': return { bg: 'bg-emerald-50', border: 'border-emerald-200', text: 'text-emerald-900', btn: 'bg-emerald-600 hover:bg-emerald-700', active: 'bg-emerald-700' };
          case 'purple': return { bg: 'bg-purple-50', border: 'border-purple-200', text: 'text-purple-900', btn: 'bg-purple-600 hover:bg-purple-700', active: 'bg-purple-700' };
          default: return { bg: 'bg-slate-50', border: 'border-slate-200', text: 'text-slate-900', btn: 'bg-slate-600', active: 'bg-slate-700' };
      }
  };

  const theme = getThemeColors(currentJobData?.color, currentJobData?.active);

  return (
    <div className="p-4 bg-slate-50 min-h-screen font-sans text-slate-800 flex flex-col items-center">
      
      {/* HEADER */}
      <div className="w-full max-w-3xl bg-white rounded-xl shadow-sm border border-slate-200 p-4 mb-4">
        <div className="flex justify-between items-center mb-4">
          <h1 className="text-xl font-bold flex items-center gap-2 text-slate-800">
            <Wallet className="w-6 h-6 text-slate-600"/> Pénzügyi Műszerfal
          </h1>
          <div className="flex gap-2 items-center">
             <button onClick={onLogout} className="text-xs font-bold text-red-500 hover:text-red-700 flex items-center gap-1 bg-red-50 px-2 py-1 rounded hover:bg-red-100 transition-colors">
                <LogOut className="w-3 h-3"/> Kilépés
             </button>
          </div>
        </div>
        
        <div className="flex gap-4 items-center mb-4 bg-slate-50 p-2 rounded-lg border border-slate-200">
             <span className="text-xs font-bold text-slate-500 uppercase">Időszak:</span>
             <select value={month} onChange={(e) => {setMonth(e.target.value); setChecks({}); setAiSummary('');}} className="bg-white rounded px-2 py-1 text-sm font-bold border border-slate-300 cursor-pointer hover:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-200 transition-all flex-1">
                <option value="2025-10">2025. Október (Múlt)</option>
                <option value="2025-11">2025. November (Aktuális)</option>
                <option value="2025-12">2025. December (Terv)</option>
                <option value="2026-01">2026. Január (Új év)</option>
             </select>
        </div>

        <div className="flex gap-2 overflow-x-auto pb-1">
           <TabButton id="5h" label="5 órás (Grafikus)" active={activeTab} onClick={setActiveTab} color="emerald" disabled={!DATABASE[month].jobs['5h'].active} />
           <TabButton id="40h" label="40 órás (Ügyvezető)" active={activeTab} onClick={setActiveTab} color="indigo" disabled={!DATABASE[month].jobs['40h'].active} />
           <TabButton id="social" label="Social (Ákos)" active={activeTab} onClick={setActiveTab} color="purple" icon={<UserPlus className="w-3 h-3"/>} disabled={!DATABASE[month].jobs['social'].active} />
        </div>
      </div>

      {/* SZOCHO FIGYELMEZTETÉS */}
      {OVERPAYMENTS.szocho > 0 && month !== '2026-01' && (
          <div className="w-full max-w-3xl bg-emerald-50 border border-emerald-200 rounded-xl p-3 mb-4 flex items-start gap-3 animate-fade-in">
              <PiggyBank className="w-5 h-5 text-emerald-600 mt-0.5" />
              <div>
                  <h4 className="font-bold text-sm text-emerald-800">SZOCHO Túlfizetés: {OVERPAYMENTS.szocho.toLocaleString()} Ft</h4>
                  <p className="text-xs text-emerald-700">
                      {month === '2025-11' ? "Novemberben véletlen utalás történt. A NAV folyószámlán jóváírásra került." : 
                       month === '2025-12' ? "A túlfizetés ebben a hónapban automatikusan levonásra kerül az Ügyvezetői járulékból." :
                       "A túlfizetés már rendezésre került."}
                  </p>
              </div>
          </div>
      )}

      <div className="w-full max-w-3xl grid grid-cols-1 md:grid-cols-2 gap-4">

        {/* BAL OSZLOP */}
        <div className="space-y-4">
          {currentJobData && currentJobData.active ? (
            <div className="bg-white rounded-xl shadow border border-slate-200 overflow-hidden">
                <div className={`px-4 py-2 border-b flex justify-between items-center ${theme.bg} ${theme.border} ${theme.text}`}>
                <h3 className="font-bold flex gap-2 items-center"><CreditCard className="w-4 h-4"/> Nettó Bér</h3>
                <span className="text-[10px] bg-white px-2 py-1 rounded font-bold opacity-80">10-e</span>
                </div>
                <div className={`p-4 transition-opacity ${checks['wage'] ? 'opacity-40' : ''}`}>
                <div className="text-3xl font-bold text-slate-800 mb-1">
                    {displayValues.net ? `${displayValues.net.toLocaleString()} Ft` : 'N/A'}
                </div>
                <div className="text-xs text-slate-500 mb-3 space-y-1">
                    <p className="font-bold text-slate-700">{currentJobData.title || (activeTab === 'social' ? 'Social Media Menedzser' : 'Alkalmazott')}</p>
                    <p>Bruttó: {displayValues.gross.toLocaleString()} Ft</p>
                    {currentJobData.comment && <p className="text-amber-600 font-bold flex items-center gap-1"><AlertTriangle className="w-3 h-3"/> {currentJobData.comment}</p>}
                    {currentJobData.alert && <p className="text-emerald-600 font-bold flex items-center gap-1"><Users className="w-3 h-3"/> {currentJobData.alert}</p>}
                </div>
                <div className="bg-slate-50 p-2 rounded border border-slate-200 mb-3">
                    <div className="text-[10px] text-slate-400 font-bold uppercase">Utalás ide:</div>
                    <div className="font-mono font-bold text-slate-700 select-all">{currentJobData.acc}</div>
                </div>
                <button onClick={() => toggleCheck('wage')} className={`w-full py-2 rounded font-bold text-sm text-white flex justify-center gap-2 ${checks['wage'] ? 'bg-slate-400' : theme.btn}`}>
                    {checks['wage'] ? <><CheckCircle className="w-4 h-4"/> Rögzítve</> : 'Utalás Rögzítése'}
                </button>
                </div>
            </div>
          ) : (
            <div className="bg-slate-100 rounded-xl border border-slate-200 p-8 flex flex-col items-center text-slate-400 justify-center h-full min-h-[200px]">
                <Lock className="w-8 h-8 mb-2 opacity-50"/>
                <p className="font-bold text-center text-sm">Ez a pozíció ebben a hónapban<br/>még nem aktív.</p>
                {currentJobData?.comment && <p className="text-xs mt-2 bg-white px-2 py-1 rounded border text-slate-500">{currentJobData.comment}</p>}
            </div>
          )}

          {/* SZÉP Kártya csak akkor látszik, ha van juttatás */}
          {(currentData.szep.szallas > 0 || currentData.szep.aktiv > 0) && activeTab === '40h' && (
             <div className="bg-white rounded-xl shadow border border-slate-200 overflow-hidden">
               <div className="bg-sky-50 px-4 py-2 border-b border-sky-200 flex justify-between items-center text-sky-900 font-bold">
                 <h3 className="flex gap-2 items-center"><CreditCard className="w-4 h-4"/> SZÉP Kártya</h3>
                 <span className="text-[10px] bg-white px-2 py-1 rounded">10-e</span>
               </div>
               <div className="p-4 space-y-2">
                 <SzepItem label="Szállás" amount={currentData.szep.szallas} acc="20080004-99910000-44641278" checked={checks['sz1']} onToggle={() => toggleCheck('sz1')} />
                 <SzepItem label="Aktív" amount={currentData.szep.aktiv} acc="20080004-99912000-44641270" checked={checks['sz2']} onToggle={() => toggleCheck('sz2')} />
               </div>
             </div>
          )}
        </div>

        {/* JOBB OSZLOP: NAV UTALÁSOK */}
        <div className="space-y-4">
          <div className="bg-white rounded-xl shadow border border-slate-200 overflow-hidden">
            <div className="bg-slate-50 px-4 py-2 border-b border-slate-200 flex justify-between items-center font-bold text-slate-700">
               <h3 className="flex gap-2 items-center"><Briefcase className="w-4 h-4"/> Céges NAV Utalások</h3>
               <span className="text-[10px] bg-red-50 text-red-600 px-2 py-1 rounded border border-red-100 flex items-center gap-1">
                   <CalendarCheck className="w-3 h-3"/> Határidő: {currentData.nav.deadline || "12-e"}
               </span>
            </div>
            <div className="p-4 space-y-2">
              <div className="text-[10px] text-center bg-amber-50 text-amber-800 p-1 rounded border border-amber-100 mb-2">
                  Közlemény: <strong>{TAX_ID}</strong> <span className="opacity-70">(Cég Összesített)</span>
              </div>
              
              {/* SZOCHO SOR - LOGIKA */}
              {month === '2025-11' ? (
                  // November: Jelezzük a túlfizetést
                  <div className={`p-2 rounded border bg-emerald-50 border-emerald-200`}>
                    <div className="flex justify-between mb-1">
                        <span className="text-xs font-bold text-slate-700">SZOCHO (Túlfizetés)</span>
                        <span className="text-xs font-bold text-emerald-600">+{OVERPAYMENTS.szocho.toLocaleString()} Ft</span>
                    </div>
                    <div className="text-[10px] text-emerald-700 italic">Befizetve. Decemberben levonható.</div>
                  </div>
              ) : month === '2025-12' && displayValues.nav && displayValues.nav.szochoPayable !== undefined ? (
                  // December: Számítás levonással
                  <div className={`p-2 rounded border ${checks['nav1'] ? 'bg-slate-50 border-slate-200 opacity-50' : 'bg-white border-slate-200'}`}>
                    <div className="flex justify-between mb-1">
                        <span className="text-xs font-bold text-slate-700">SZOCHO (13%)</span>
                        <div className="text-right">
                            {displayValues.nav.deducted !== undefined && displayValues.nav.deducted > 0 && (
                                <div className="text-[9px] text-emerald-600 line-through decoration-emerald-600">{displayValues.nav.szochoOriginal?.toLocaleString()} Ft</div>
                            )}
                            <span className="text-xs font-bold text-slate-800">{displayValues.nav.szochoPayable.toLocaleString()} Ft</span>
                        </div>
                    </div>
                    {displayValues.nav.deducted !== undefined && displayValues.nav.deducted > 0 && (
                         <div className="text-[9px] text-emerald-600 font-bold flex items-center gap-1 mb-1">
                            <ArrowDownRight className="w-3 h-3"/> Nov. túlfizetés levonva: -{displayValues.nav.deducted.toLocaleString()}
                         </div>
                    )}
                    <div className="text-[10px] font-mono text-slate-400 select-all mb-1">{NAV_ACC.szocho}</div>
                    <button onClick={() => toggleCheck('nav1')} className={`w-full py-1 rounded text-[10px] font-bold ${checks['nav1'] ? 'bg-slate-200 text-slate-500' : 'bg-slate-800 text-white'}`}>
                        {checks['nav1'] ? 'Rendezve' : 'Utalva jelölés'}
                    </button>
                  </div>
              ) : (
                 // Október / 2026 Január
                 <TaxRow title="SZOCHO (13%)" amount={displayValues.nav?.szocho} acc={currentData.nav.szochoAcc || NAV_ACC.szocho} checked={checks['nav1']} onToggle={() => toggleCheck('nav1')} />
              )}

              <TaxRow title="SZJA (15%)" amount={displayValues.nav?.szja} acc={NAV_ACC.szja} checked={checks['nav2']} onToggle={() => toggleCheck('nav2')} />
              <TaxRow title="TB Járulék (18.5%)" amount={displayValues.nav?.tb} acc={NAV_ACC.tb} checked={checks['nav3']} onToggle={() => toggleCheck('nav3')} />
              
              {currentData.nav.note && <div className="text-[10px] text-red-500 font-bold mt-2 text-center border border-red-100 bg-red-50 p-1 rounded">{currentData.nav.note}</div>}

              {/* Összesítő */}
              <div className="mt-2 pt-2 border-t flex justify-between items-center font-bold text-sm text-slate-800">
                  <span>Összesen utalandó:</span>
                  <span>
                      {month === '2025-12' && displayValues.nav && displayValues.nav.szochoPayable !== undefined
                        ? ((displayValues.nav.szja || 0) + (displayValues.nav.tb || 0) + (displayValues.nav.szochoPayable || 0)).toLocaleString() 
                        : (displayValues.nav?.total || ((displayValues.nav?.szja || 0) + (displayValues.nav?.tb || 0) + (displayValues.nav?.szocho || 0)) || 0).toLocaleString()
                      } Ft
                  </span>
              </div>
            </div>
          </div>

          {/* AI TOOL */}
          <div className="bg-slate-900 rounded-xl shadow overflow-hidden text-white border border-slate-700">
             <div className="px-4 py-2 border-b border-slate-700 font-bold flex gap-2 items-center text-sm">
               <Sparkles className="w-4 h-4 text-yellow-400"/> AI Asszisztens
             </div>
             <div className="p-4 space-y-3">
               <button onClick={generateAnalysis} disabled={isGenerating} className="w-full bg-indigo-600 hover:bg-indigo-500 py-1.5 rounded text-xs font-bold flex justify-center gap-2 items-center transition-colors">
                 {isGenerating ? <Loader2 className="w-3 h-3 animate-spin"/> : "✨ Havi Jelentés Generálása"}
               </button>
               {aiSummary && <div className="bg-slate-800 p-2 rounded text-[11px] leading-relaxed text-slate-200 border border-slate-600">{aiSummary}</div>}
               
               <div className="border-t border-slate-700 pt-2 flex gap-2">
                 <input value={chatInput} onChange={e => setChatInput(e.target.value)} onKeyDown={e => e.key === 'Enter' && askAccountant()} placeholder="Kérdezzen a könyvelőtől..." className="flex-1 bg-slate-950 border border-slate-700 rounded px-2 py-1 text-xs text-white focus:outline-none"/>
                 <button onClick={askAccountant} disabled={isChatting} className="bg-indigo-600 hover:bg-indigo-500 p-1.5 rounded"><Send className="w-3 h-3"/></button>
               </div>
               {chatResponse && <div className="text-[10px] text-indigo-200 italic">"{chatResponse}"</div>}
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// Külön komponens a tab gombokhoz
const TabButton: React.FC<TabButtonProps> = ({ id, label, active, onClick, color, icon, disabled }) => {
    const isActive = active === id;
    let classes = `flex-1 py-2 text-xs md:text-sm font-bold rounded transition-colors flex justify-center items-center gap-1 min-w-[100px] `;
    
    if (disabled) {
        classes += 'bg-slate-50 text-slate-300 cursor-not-allowed';
    } else if (isActive) {
        if (color === 'emerald') classes += 'bg-emerald-700 text-white';
        else if (color === 'purple') classes += 'bg-purple-700 text-white';
        else classes += 'bg-indigo-700 text-white';
    } else {
        classes += 'bg-slate-100 text-slate-500 hover:bg-slate-200';
    }

    return (
        <button onClick={() => !disabled && onClick(id)} className={classes} disabled={disabled}>
            {icon} {label}
        </button>
    );
};

const SzepItem: React.FC<SzepItemProps> = ({ label, amount, acc, checked, onToggle }) => (
  <div className={`flex justify-between items-center p-2 rounded border ${checked ? 'bg-slate-50 border-slate-200 opacity-50' : 'bg-white border-sky-100'}`}>
    <div>
      <div className="text-xs font-bold text-slate-700">{label} Zseb</div>
      <div className="text-[10px] font-mono text-slate-400 select-all">{acc}</div>
    </div>
    <div className="text-right">
      <div className="text-xs font-bold text-sky-600">{amount.toLocaleString()} Ft</div>
      <button onClick={onToggle} className="text-[10px] underline text-slate-400 hover:text-slate-600">{checked ? 'Rendezve' : 'Jelölés'}</button>
    </div>
  </div>
);

const TaxRow: React.FC<TaxRowProps> = ({ title, amount, acc, checked, onToggle, tag }) => (
  <div className={`p-2 rounded border ${checked ? 'bg-slate-50 border-slate-200 opacity-50' : 'bg-white border-slate-200'}`}>
    <div className="flex justify-between mb-1">
      <span className="text-xs font-bold text-slate-700">{title}</span>
      <span className="text-xs font-bold text-slate-800">{(amount || 0).toLocaleString()} Ft</span>
    </div>
    <div className="text-[10px] font-mono text-slate-400 select-all mb-1">{acc}</div>
    {tag && <div className="text-[10px] text-emerald-600 font-bold mb-1">{tag}</div>}
    <button onClick={onToggle} className={`w-full py-1 rounded text-[10px] font-bold ${checked ? 'bg-slate-200 text-slate-500' : 'bg-slate-800 text-white'}`}>
      {checked ? 'Rendezve' : 'Utalva jelölés'}
    </button>
  </div>
);

// Fő App komponens, amely kezeli a belépést
const App = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  if (!isAuthenticated) {
    return <LoginScreen onLogin={() => setIsAuthenticated(true)} />;
  }

  return <Dashboard onLogout={() => setIsAuthenticated(false)} />;
};

export default App;