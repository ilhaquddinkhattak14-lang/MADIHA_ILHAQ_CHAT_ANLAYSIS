import React from 'react';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Cell } from 'recharts';
import { CommonWordData } from '@/types';
import Card from '@/components/ui/Card';

interface MostCommonWordsChartProps {
    data: CommonWordData[];
}

const MostCommonWordsChart: React.FC<MostCommonWordsChartProps> = ({ data }) => {
    // Take top 10 for better visualization
    const chartData = data.slice(0, 10);
    const COLORS = ['#6366f1', '#818cf8', '#94a3b8', '#94a3b8', '#cbd5e1', '#cbd5e1', '#e2e8f0', '#e2e8f0', '#f1f5f9', '#f1f5f9'];

    return (
        <Card className="h-[420px] flex flex-col">
            <h3 className="text-lg font-bold text-slate-800 mb-6">Most Common Words</h3>
            <div className="flex-1 w-full min-h-0">
                <ResponsiveContainer width="100%" height="100%">
                    <BarChart
                        layout="vertical"
                        data={chartData}
                        margin={{
                            top: 5,
                            right: 30,
                            left: 40,
                            bottom: 5,
                        }}
                    >
                        <CartesianGrid strokeDasharray="3 3" horizontal={true} vertical={false} stroke="#f1f5f9" />
                        <XAxis type="number" hide />
                        <YAxis 
                            dataKey="word" 
                            type="category" 
                            width={100} 
                            axisLine={false}
                            tickLine={false}
                            tick={{ fill: '#64748b', fontSize: 13, fontWeight: 500 }}
                        />
                        <Tooltip
                            cursor={{ fill: '#f8fafc' }}
                            contentStyle={{ 
                                backgroundColor: '#ffffff', 
                                borderColor: '#e2e8f0', 
                                color: '#1e293b', 
                                borderRadius: '12px', 
                                boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
                                border: '1px solid #e2e8f0'
                            }}
                            formatter={(value: any) => [`${value} times`, 'Usage']}
                        />
                        <Bar 
                            dataKey="count" 
                            radius={[0, 4, 4, 0]} 
                            barSize={24}
                        >
                            {chartData.map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={index === 0 ? '#6366f1' : index === 1 ? '#818cf8' : '#94a3b8'} />
                            ))}
                        </Bar>
                    </BarChart>
                </ResponsiveContainer>
            </div>
            {data.length > 10 && (
                <div className="mt-4 flex flex-wrap gap-2 justify-center text-sm text-slate-500">
                    <span className="text-xs uppercase tracking-wider font-semibold self-center">Also frequent:</span>
                    {data.slice(10, 15).map((item, idx) => (
                        <span key={idx} className="bg-slate-50 px-2 py-0.5 rounded-md text-slate-600 font-medium border border-slate-100 italic">#{item.word}</span>
                    ))}
                </div>
            )}
        </Card>
    );
};

export default MostCommonWordsChart;
