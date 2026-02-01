
import React from 'react';

interface DailyDeliveryTableProps {
  values: number[];
  monthName: string;
  onChange: (newValues: number[]) => void;
  t: any;
}

export const DailyDeliveryTable: React.FC<DailyDeliveryTableProps> = ({ values, monthName, onChange, t }) => {
  const handleDayChange = (index: number, value: string) => {
    const numValue = parseFloat(value) || 0;
    const newValues = [...values];
    newValues[index] = numValue;
    onChange(newValues);
  };

  const total = values.reduce((acc, val) => acc + val, 0);

  const handleExportDailyCSV = () => {
    const headers = [t.day, `${t.deliveryGross} (EUR)`];
    const rows = values.map((val, idx) => [idx + 1, val.toFixed(2)]);
    rows.push([t.total.toUpperCase(), total.toFixed(2)]);

    const csvContent = [
      headers.join(','),
      ...rows.map(row => row.join(','))
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.setAttribute('href', url);
    link.setAttribute('download', `Delivery_Daily_${monthName}_${new Date().getFullYear()}.csv`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="bg-slate-900 p-6 rounded-3xl border border-slate-800 shadow-xl overflow-hidden">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-6 gap-4">
        <h3 className="text-lg font-bold text-slate-100 flex items-center gap-2">
          <span className="w-1.5 h-6 bg-orange-500 rounded-full"></span>
          {t.dailyDetail}
        </h3>
        <div className="flex items-center gap-3">
          <button 
            onClick={handleExportDailyCSV}
            className="flex items-center gap-2 px-4 py-2 rounded-xl font-bold transition-all border-2 border-slate-800 text-slate-400 hover:border-orange-500 hover:text-orange-400 bg-slate-900/50 text-xs"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>
            {t.exportCSV}
          </button>
          <div className="bg-orange-950/30 px-4 py-2 rounded-xl border border-orange-900/40">
            <span className="text-[10px] text-slate-400 font-bold uppercase mr-2">{t.total}:</span>
            <span className="text-orange-400 font-black">
              {new Intl.NumberFormat(t.month === 'Mese' ? 'it-IT' : 'en-US', { style: 'currency', currency: 'EUR' }).format(total)}
            </span>
          </div>
        </div>
      </div>
      
      <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-7 gap-3">
        {values.map((val, idx) => (
          <div key={idx} className="space-y-1">
            <label className="text-[10px] font-bold text-slate-500 uppercase block text-center">{t.day} {idx + 1}</label>
            <input
              type="number"
              value={val || ''}
              onChange={(e) => handleDayChange(idx, e.target.value)}
              placeholder="0"
              className="w-full bg-slate-800 border-2 border-slate-700 rounded-xl px-2 py-2 text-center text-sm font-bold text-slate-100 focus:border-orange-500 outline-none transition-all placeholder:text-slate-600"
            />
          </div>
        ))}
      </div>
    </div>
  );
};
