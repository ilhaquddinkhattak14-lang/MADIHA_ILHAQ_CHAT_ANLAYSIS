import React from 'react';
import { UserPercentage } from '@/types';
import Card from '@/components/ui/Card';

interface BusiestUsersTableProps {
    data: UserPercentage[];
}

const BusiestUsersTable: React.FC<BusiestUsersTableProps> = ({ data }) => {
    return (
        <Card className="p-0 overflow-hidden flex flex-col h-[400px]">
            <div className="p-6 border-b border-slate-100 bg-slate-50/50">
                <h3 className="text-lg font-bold text-slate-800">Activity Percentage</h3>
            </div>
            <div className="flex-1 overflow-auto">
                <table className="w-full text-left border-collapse">
                    <thead className="sticky top-0 bg-white z-10">
                        <tr className="border-b border-slate-100">
                            <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">User</th>
                            <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Messages</th>
                            <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Percentage</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-50">
                        {data.map((user, idx) => (
                            <tr key={idx} className="hover:bg-slate-50/50 transition-colors">
                                <td className="px-6 py-4">
                                    <div className="flex items-center gap-3">
                                        <div className={`w-2 h-2 rounded-full ${idx === 0 ? 'bg-indigo-500' : 'bg-slate-300'}`} />
                                        <span className="font-bold text-slate-700 truncate max-w-[150px]">{user.name}</span>
                                    </div>
                                </td>
                                <td className="px-6 py-4 font-semibold text-slate-600">
                                    {user.count.toLocaleString()}
                                </td>
                                <td className="px-6 py-4">
                                    <div className="flex items-center gap-3">
                                        <div className="flex-1 h-2 bg-slate-100 rounded-full overflow-hidden min-w-[60px]">
                                            <div 
                                                className="h-full bg-indigo-500 rounded-full" 
                                                style={{ width: `${user.percent}%` }}
                                            />
                                        </div>
                                        <span className="text-sm font-bold text-indigo-600 min-w-[45px] text-right">
                                            {user.percent}%
                                        </span>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </Card>
    );
};

export default BusiestUsersTable;
