
import React, { useState, useMemo, useEffect } from 'react';
import { FinancialDashboard } from './components/FinancialDashboard';
import { Header } from './components/Header';
import { Auth } from './components/Auth';
import { FinancialData, FinancialMetrics, YearlyMetrics } from './types';
import { translations, Language } from './translations';

const STORAGE_KEY = 'delivery_paycheck_v1_data';
const LANG_STORAGE_KEY = 'delivery_paycheck_lang';

const MONTHS_KEYS = ['Gen', 'Feb', 'Mar', 'Apr', 'Mag', 'Giu', 'Lug', 'Ago', 'Set', 'Ott', 'Nov', 'Dic'];

const App: React.FC = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [selectedMonthIndex, setSelectedMonthIndex] = useState(new Date().getMonth());
  const [language, setLanguage] = useState<Language>(() => (localStorage.getItem(LANG_STORAGE_KEY) as Language) || 'it');

  const t = translations[language];

  const [monthlyRecords, setMonthlyRecords] = useState<Record<string, FinancialData>>(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        MONTHS_KEYS.forEach(m => {
          if (!parsed[m]) parsed[m] = { totalGross: 0, deliveryGross: 0, dailyDelivery: Array(31).fill(0), commissionRate: 0 };
        });
        return parsed;
      } catch (e) { console.error(e); }
    }
    const initial: Record<string, FinancialData> = {};
    MONTHS_KEYS.forEach(m => { initial[m] = { totalGross: 0, deliveryGross: 0, dailyDelivery: Array(31).fill(0), commissionRate: 0 }; });
    return initial;
  });

  useEffect(() => {
    if (isAuthenticated) localStorage.setItem(STORAGE_KEY, JSON.stringify(monthlyRecords));
  }, [monthlyRecords, isAuthenticated]);

  useEffect(() => { localStorage.setItem(LANG_STORAGE_KEY, language); }, [language]);

  const currentMonthKey = MONTHS_KEYS[selectedMonthIndex];
  const currentMonthData = monthlyRecords[currentMonthKey];

  const metrics: FinancialMetrics = useMemo(() => {
    const totalGross = currentMonthData.totalGross || 0;
    const deliveryGross = currentMonthData.deliveryGross || 0;
    const commissionRate = currentMonthData.commissionRate || 0;
    const deliveryIncidence = totalGross > 0 ? (deliveryGross / totalGross) * 100 : 0;
    const deliveryCommissionAmount = (deliveryGross * commissionRate) / 100;
    return { totalGross, deliveryGross, deliveryIncidence, deliveryCommissionAmount, commissionRate };
  }, [currentMonthData]);

  const yearlyMetrics: YearlyMetrics = useMemo(() => {
    let totalTurnover = 0, totalDelivery = 0, totalCommission = 0;
    Object.values(monthlyRecords).forEach(record => {
      totalTurnover += record.totalGross || 0;
      totalDelivery += record.deliveryGross || 0;
      totalCommission += ((record.deliveryGross || 0) * (record.commissionRate || 0)) / 100;
    });
    const averageIncidence = totalTurnover > 0 ? (totalDelivery / totalTurnover) * 100 : 0;
    return { totalTurnover, totalDelivery, totalCommission, averageIncidence };
  }, [monthlyRecords]);

  const handleInputChange = (field: keyof FinancialData, value: any) => {
    setMonthlyRecords(prev => {
      const updatedMonth = { ...prev[currentMonthKey], [field]: value };
      if (field === 'dailyDelivery') updatedMonth.deliveryGross = (value as number[]).reduce((acc, val) => acc + val, 0);
      return { ...prev, [currentMonthKey]: updatedMonth };
    });
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
  };

  const chartData = useMemo(() => MONTHS_KEYS.map((m, index) => {
    const current = monthlyRecords[m];
    return {
      month: t.months[index],
      monthKey: m,
      fatturato: current.totalGross,
      incidenza: current.totalGross > 0 ? Math.round((current.deliveryGross / current.totalGross) * 100) : 0,
      delivery: current.deliveryGross,
      commission: (current.deliveryGross * current.commissionRate) / 100
    };
  }), [monthlyRecords, t.months]);

  if (!isAuthenticated) return <Auth onAuthenticated={() => setIsAuthenticated(true)} t={t} />;

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 pb-12 transition-all selection:bg-blue-600/30">
      <Header language={language} onLanguageChange={setLanguage} onLogout={handleLogout} t={t} />
      <main className="container mx-auto px-4 mt-6">
        <div className="max-w-5xl mx-auto">
          <FinancialDashboard 
            data={currentMonthData} 
            metrics={metrics} 
            yearlyMetrics={yearlyMetrics}
            onInputChange={handleInputChange} 
            selectedMonthKey={currentMonthKey}
            onMonthChange={(mKey) => setSelectedMonthIndex(MONTHS_KEYS.indexOf(mKey))}
            monthsKeys={MONTHS_KEYS}
            chartData={chartData}
            allMonthlyRecords={monthlyRecords}
            t={t}
          />
        </div>
      </main>
      <footer className="mt-12 text-center text-slate-600 text-[10px] font-bold uppercase tracking-widest">
        <p>DELIVERY PAYCHECK &copy; {new Date().getFullYear()} - {t.footer}</p>
      </footer>
    </div>
  );
};

export default App;
