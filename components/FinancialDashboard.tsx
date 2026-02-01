
import React, { useState, useEffect } from 'react';
import { MetricCard } from './MetricCard';
import { TrendChart } from './TrendChart';
import { DailyDeliveryTable } from './DailyDeliveryTable';
import { FinancialData, FinancialMetrics, YearlyMetrics } from '../types';

interface Props {
  data: FinancialData;
  metrics: FinancialMetrics;
  yearlyMetrics: YearlyMetrics;
  onInputChange: (field: keyof FinancialData, value: any) => void;
  selectedMonthKey: string;
  onMonthChange: (monthKey: string) => void;
  monthsKeys: string[];
  chartData: any[];
  allMonthlyRecords: Record<string, FinancialData>;
  t: any;
}

export const FinancialDashboard: React.FC<Props> = ({ 
  data, metrics, yearlyMetrics, onInputChange, selectedMonthKey, onMonthChange, monthsKeys, chartData, allMonthlyRecords, t
}) => {
  const [isEditingTotal, setIsEditingTotal] = useState(false);
  const [syncStatus, setSyncStatus] = useState<'synced' | 'syncing'>('synced');

  useEffect(() => {
    setSyncStatus('syncing');
    const timer = setTimeout(() => setSyncStatus('synced'), 800);
    return () => clearTimeout(timer);
  }, [data]);

  const formatCurrency = (val: number) => {
    return new Intl.NumberFormat(t.month === 'Mese' ? 'it-IT' : 'en-US', { style: 'currency', currency: 'EUR' }).format(val);
  };

  const handleExportYearlyCSV = () => {
    const headers = [t.month, `Total (EUR)`, `Delivery (EUR)`, `${t.incidence} (%)`, `${t.commission} (EUR)`];
    const rows = monthsKeys.map((mKey, idx) => {
      const d = allMonthlyRecords[mKey];
      const incidence = d.totalGross > 0 ? (d.deliveryGross / d.totalGross) * 100 : 0;
      const commission = (d.deliveryGross * d.commissionRate) / 100;
      return [
        t.months[idx],
        d.totalGross.toFixed(2),
        d.deliveryGross.toFixed(2),
        incidence.toFixed(1),
        commission.toFixed(2)
      ];
    });

    const csvContent = [
      headers.join(','),
      ...rows.map(row => row.join(','))
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.setAttribute('href', url);
    link.setAttribute('download', `Report_Annual_${t.appTitle}_${new Date().getFullYear()}.csv`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const hasData = (monthKey: string) => {
    const d = chartData.find(cd => cd.monthKey === monthKey);
    return d && d.fatturato > 0;
  };

  const selectedMonthIndex = monthsKeys.indexOf(selectedMonthKey);
  const selectedMonthName = t.months[selectedMonthIndex];

  return (
    <div className="space-y-8 animate-in fade-in duration-500 pb-8">
      {/* Month Scroller */}
      <section className="bg-slate-900 p-4 rounded-3xl border border-slate-800 overflow-x-auto scrollbar-hide flex items-center shadow-lg">
        <div className="flex gap-2 min-w-max">
          {monthsKeys.map((mKey, idx) => {
            const active = selectedMonthKey === mKey;
            const monthHasData = hasData(mKey);
            return (
              <button
                key={mKey}
                onClick={() => onMonthChange(mKey)}
                className={`relative px-5 py-2 rounded-2xl font-bold transition-all flex items-center gap-2 ${
                  active 
                  ? 'bg-blue-600 text-white shadow-lg' 
                  : 'bg-slate-800 text-slate-400 hover:bg-slate-700 hover:text-slate-200'
                }`}
              >
                {t.months[idx]}
                {monthHasData && <span className={`w-1.5 h-1.5 rounded-full ${active ? 'bg-white' : 'bg-blue-500'}`}></span>}
              </button>
            );
          })}
        </div>
      </section>

      {/* Main Input & Sync Status */}
      <section className="bg-slate-900 p-6 rounded-3xl shadow-xl border border-slate-800">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-8 gap-4">
          <h2 className="text-2xl font-bold text-slate-100 flex items-center gap-2">
            <span className="w-2 h-8 bg-blue-600 rounded-full"></span>
            {t.totalTurnover} {selectedMonthName}
          </h2>
          <div className="flex items-center gap-2 px-4 py-2 bg-slate-800/50 rounded-xl border border-slate-700/50">
             <div className={`w-2 h-2 rounded-full ${syncStatus === 'synced' ? 'bg-blue-500 shadow-[0_0_10px_rgba(37,99,235,0.5)]' : 'bg-orange-500 animate-pulse'}`}></div>
             <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
               {syncStatus === 'synced' ? 'Dati Sincronizzati' : 'Sincronizzazione...'}
             </span>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6">
          <div className="space-y-2">
            <label className="text-sm font-semibold text-slate-500 block px-1">{t.totalGrossMonthly} (€)</label>
            <div className="flex gap-2">
              <div className="relative flex-1">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 font-medium">€</span>
                <input 
                  type="number" 
                  value={data.totalGross || ''}
                  readOnly={!isEditingTotal}
                  onChange={(e) => onInputChange('totalGross', parseFloat(e.target.value) || 0)}
                  className={`w-full pl-10 pr-4 py-5 border-2 rounded-2xl transition-all outline-none text-xl font-black ${
                    isEditingTotal ? 'bg-slate-800 border-blue-500 text-slate-100 shadow-inner' : 'bg-slate-900/40 border-slate-800 text-slate-400 cursor-not-allowed'
                  }`}
                />
              </div>
              <button 
                onClick={() => setIsEditingTotal(!isEditingTotal)}
                className={`px-6 rounded-2xl font-bold text-sm uppercase tracking-wider transition-all border-2 min-w-[140px] ${
                  isEditingTotal ? 'bg-blue-600 border-blue-600 text-white' : 'bg-slate-800 border-slate-700 text-slate-300'
                }`}
              >
                {isEditingTotal ? t.confirm : t.edit}
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Daily Delivery Table */}
      <DailyDeliveryTable 
        values={data.dailyDelivery} 
        monthName={selectedMonthName}
        onChange={(newValues) => onInputChange('dailyDelivery', newValues)} 
        t={t}
      />

      {/* Monthly Metrics Row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <MetricCard 
          title={t.totalGrossTurnover}
          value={formatCurrency(metrics.totalGross)}
          subValue={`${t.total} ${selectedMonthName}`}
          color="blue"
          icon={<svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>}
        />
        <MetricCard 
          title={t.deliveryGross}
          value={formatCurrency(metrics.deliveryGross)}
          subValue={`${metrics.deliveryIncidence.toFixed(1)}% ${t.incidence}`}
          color="orange"
          icon={<svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>}
        />
        <div className="bg-slate-900 p-6 rounded-3xl border border-slate-800 shadow-xl relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
            <svg className="w-16 h-16 text-rose-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z" />
            </svg>
          </div>
          <div className="relative z-10 space-y-4">
            <h3 className="text-xs font-bold text-slate-500 uppercase tracking-widest">{t.deliveryCommission} {selectedMonthName}</h3>
            <div className="flex items-center gap-2">
              <input 
                type="number" 
                value={data.commissionRate || ''}
                onChange={(e) => onInputChange('commissionRate', parseFloat(e.target.value) || 0)}
                placeholder="%"
                className="w-16 bg-slate-800 border border-slate-700 rounded-lg px-2 py-1 text-center font-bold text-rose-400 outline-none focus:border-rose-500 transition-all"
              />
              <span className="text-slate-400 font-bold">% rate</span>
            </div>
            <div className="pt-2">
              <p className="text-2xl font-black text-rose-400">{formatCurrency(metrics.deliveryCommissionAmount)}</p>
              <p className="text-[10px] text-slate-500 font-bold uppercase mt-1">{t.dueToCompany}</p>
            </div>
          </div>
        </div>
      </div>

      <TrendChart data={chartData} t={t} />

      {/* Yearly Summary */}
      <section className="bg-slate-900/50 p-8 rounded-[40px] border-2 border-slate-800/50 shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-600 via-orange-500 to-rose-500"></div>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-8 gap-4">
           <div>
              <h2 className="text-3xl font-black text-slate-100 tracking-tight">{t.annualReport} {new Date().getFullYear()}</h2>
              <p className="text-slate-500 text-sm font-medium">{t.annualAggregation}</p>
           </div>
           <button 
             onClick={handleExportYearlyCSV}
             className="flex items-center gap-2 px-6 py-3 bg-blue-600 hover:bg-blue-500 text-white rounded-2xl font-bold transition-all shadow-lg"
           >
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" /></svg>
              {t.exportYearly}
           </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-10">
          <div className="bg-slate-900/80 p-6 rounded-3xl border border-slate-800 shadow-lg">
            <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1">{t.totalTurnover}</p>
            <p className="text-2xl font-black text-blue-400">{formatCurrency(yearlyMetrics.totalTurnover)}</p>
          </div>
          <div className="bg-slate-900/80 p-6 rounded-3xl border border-slate-800 shadow-lg">
            <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1">{t.volumeDelivery}</p>
            <p className="text-2xl font-black text-orange-400">{formatCurrency(yearlyMetrics.totalDelivery)}</p>
          </div>
          <div className="bg-slate-900/80 p-6 rounded-3xl border border-slate-800 shadow-lg">
            <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1">{t.annualCommissions}</p>
            <p className="text-2xl font-black text-rose-400">{formatCurrency(yearlyMetrics.totalCommission)}</p>
          </div>
        </div>

        <div className="overflow-x-auto rounded-3xl border border-slate-800">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-800/50">
                <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase">{t.month}</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase text-right">{t.totalGrossTurnover}</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase text-right">{t.deliveryGross}</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase text-right">{t.incidence}</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase text-right">{t.commission}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800">
              {monthsKeys.map((mKey, idx) => {
                const d = allMonthlyRecords[mKey];
                const incidence = d.totalGross > 0 ? (d.deliveryGross / d.totalGross) * 100 : 0;
                const commission = (d.deliveryGross * d.commissionRate) / 100;
                const isCurrent = mKey === selectedMonthKey;

                return (
                  <tr key={mKey} className={`hover:bg-slate-800/30 transition-colors ${isCurrent ? 'bg-blue-900/10' : ''}`}>
                    <td className="px-6 py-4 font-bold text-slate-200">{t.months[idx]}</td>
                    <td className="px-6 py-4 text-right text-blue-400 font-medium">{formatCurrency(d.totalGross)}</td>
                    <td className="px-6 py-4 text-right text-orange-400 font-medium">{formatCurrency(d.deliveryGross)}</td>
                    <td className="px-6 py-4 text-right text-orange-400 font-bold">{incidence.toFixed(1)}%</td>
                    <td className="px-6 py-4 text-right text-rose-400 font-medium">{formatCurrency(commission)}</td>
                  </tr>
                );
              })}
            </tbody>
            <tfoot>
              <tr className="bg-slate-800/50 border-t-2 border-slate-700">
                <td className="px-6 py-6 font-black text-slate-100 uppercase">{t.totalYear}</td>
                <td className="px-6 py-6 text-right text-blue-400 font-black text-lg">{formatCurrency(yearlyMetrics.totalTurnover)}</td>
                <td className="px-6 py-6 text-right text-orange-400 font-black text-lg">{formatCurrency(yearlyMetrics.totalDelivery)}</td>
                <td className="px-6 py-6 text-right text-orange-400 font-black text-lg">{yearlyMetrics.averageIncidence.toFixed(1)}%</td>
                <td className="px-6 py-6 text-right text-rose-400 font-black text-lg">{formatCurrency(yearlyMetrics.totalCommission)}</td>
              </tr>
            </tfoot>
          </table>
        </div>
      </section>
    </div>
  );
};
