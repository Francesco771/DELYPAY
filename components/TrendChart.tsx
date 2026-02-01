
import React from 'react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';

interface TrendChartProps {
  data: Array<{
    month: string;
    fatturato: number;
    incidenza: number;
    prevFatturato?: number;
    prevIncidenza?: number;
  }>;
  t: any;
}

const formatCurrency = (val: number, isIt: boolean) => {
  return new Intl.NumberFormat(isIt ? 'it-IT' : 'en-US', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }).format(val);
};

const CustomTooltip = ({ active, payload, label, t }: any) => {
  if (active && payload && payload.length) {
    const isIt = t.month === 'Mese';
    const fatturato = payload.find((p: any) => p.dataKey === 'fatturato');
    const prevFatturato = payload.find((p: any) => p.dataKey === 'prevFatturato');
    const incidenza = payload.find((p: any) => p.dataKey === 'incidenza');
    const prevIncidenza = payload.find((p: any) => p.dataKey === 'prevIncidenza');

    return (
      <div className="bg-slate-900 p-4 rounded-2xl shadow-2xl border border-slate-800 min-w-[240px] animate-in zoom-in-95 duration-200">
        <p className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-3 border-b border-slate-800 pb-2">
          {label} - {t.comparison}
        </p>
        
        <div className="space-y-4">
          <div>
            <p className="text-[10px] font-bold text-slate-400 uppercase mb-1">{t.totalTurnover}</p>
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-slate-500 italic">{t.actual}</span>
              <span className="text-sm font-bold text-blue-400">{formatCurrency(fatturato?.value || 0, isIt)}</span>
            </div>
            {prevFatturato && (
              <div className="flex items-center justify-between opacity-60">
                <span className="text-xs font-medium text-slate-500 italic">{t.lastYear}</span>
                <span className="text-xs font-bold text-blue-600/70">{formatCurrency(prevFatturato.value, isIt)}</span>
              </div>
            )}
          </div>

          <div>
            <p className="text-[10px] font-bold text-slate-400 uppercase mb-1">{t.deliveryIncidence}</p>
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-slate-500 italic">{t.actual}</span>
              <span className="text-sm font-bold text-orange-400">{incidenza?.value || 0}%</span>
            </div>
            {prevIncidenza !== undefined && (
              <div className="flex items-center justify-between opacity-60">
                <span className="text-xs font-medium text-slate-500 italic">{t.lastYear}</span>
                <span className="text-xs font-bold text-orange-400/70">{prevIncidenza.value}%</span>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }
  return null;
};

export const TrendChart: React.FC<TrendChartProps> = ({ data, t }) => {
  return (
    <div className="bg-slate-900 p-6 rounded-3xl shadow-xl border border-slate-800 h-[500px]">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between mb-8 gap-4">
        <div>
          <h3 className="text-xl font-bold text-slate-100">{t.trendTitle}</h3>
          <p className="text-sm text-slate-500">{t.trendSubtitle}</p>
        </div>
        <div className="flex flex-wrap gap-x-6 gap-y-3">
          <div className="flex flex-col gap-1">
            <span className="text-[10px] font-bold text-slate-500 uppercase">{t.totalTurnover}</span>
            <div className="flex gap-3">
              <div className="flex items-center gap-1.5">
                <div className="w-3 h-3 rounded-full bg-blue-500"></div>
                <span className="text-[11px] font-semibold text-slate-400">{t.actual}</span>
              </div>
              <div className="flex items-center gap-1.5">
                <div className="w-4 h-0.5 border-t-2 border-blue-500/50 border-dashed"></div>
                <span className="text-[11px] font-semibold text-slate-500">{t.previous}</span>
              </div>
            </div>
          </div>
          <div className="flex flex-col gap-1">
            <span className="text-[10px] font-bold text-slate-500 uppercase">{t.incidence}</span>
            <div className="flex gap-3">
              <div className="flex items-center gap-1.5">
                <div className="w-3 h-3 rounded-full bg-orange-500"></div>
                <span className="text-[11px] font-semibold text-slate-400">{t.actual}</span>
              </div>
              <div className="flex items-center gap-1.5">
                <div className="w-4 h-0.5 border-t-2 border-orange-500/50 border-dashed"></div>
                <span className="text-[11px] font-semibold text-slate-500">{t.previous}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      <div className="h-[350px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data} margin={{ top: 5, right: 30, left: 10, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#1e293b" />
            <XAxis 
              dataKey="month" 
              axisLine={false} 
              tickLine={false} 
              tick={{ fill: '#64748b', fontSize: 12 }} 
              dy={10}
            />
            <YAxis 
              yId="left"
              axisLine={false} 
              tickLine={false} 
              tick={{ fill: '#64748b', fontSize: 11 }}
              tickFormatter={(value) => `${value / 1000}k`}
            />
            <YAxis 
              yId="right" 
              orientation="right" 
              axisLine={false} 
              tickLine={false} 
              tick={{ fill: '#64748b', fontSize: 11 }}
              tickFormatter={(value) => `${value}%`}
            />
            <Tooltip 
              content={<CustomTooltip t={t} />}
              cursor={{ stroke: '#334155', strokeWidth: 2 }}
            />
            
            <Line 
              yId="left"
              name="prevFatturato"
              type="monotone" 
              dataKey="prevFatturato" 
              stroke="#2563eb" 
              strokeWidth={2} 
              strokeDasharray="5 5"
              strokeOpacity={0.3}
              dot={false}
              animationDuration={1000}
            />
            <Line 
              yId="left"
              name="fatturato"
              type="monotone" 
              dataKey="fatturato" 
              stroke="#2563eb" 
              strokeWidth={4} 
              dot={{ r: 4, strokeWidth: 2, fill: '#0f172a' }}
              activeDot={{ r: 6, strokeWidth: 0 }}
              animationDuration={1500}
            />

            <Line 
              yId="right"
              name="prevIncidenza"
              type="monotone" 
              dataKey="prevIncidenza" 
              stroke="#f97316" 
              strokeWidth={2} 
              strokeDasharray="5 5"
              strokeOpacity={0.3}
              dot={false}
              animationDuration={1000}
            />
            <Line 
              yId="right"
              name="incidenza"
              type="monotone" 
              dataKey="incidenza" 
              stroke="#f97316" 
              strokeWidth={4} 
              dot={{ r: 4, strokeWidth: 2, fill: '#0f172a' }}
              activeDot={{ r: 6, strokeWidth: 0 }}
              animationDuration={2000}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};
