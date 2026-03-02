import React from 'react';
import { BarChart, Bar, ResponsiveContainer, XAxis, Tooltip } from 'recharts';

const ChartSection = ({ data }) => {
    return (
        <div className="card" style={{ flex: 1.5, minHeight: '300px' }}>
            <div style={{ marginBottom: '1.5rem' }}>
                <h3 style={{ fontSize: '1.1rem' }}>Overall Wallet Chart</h3>
                <p className="text-muted" style={{ fontSize: '0.8rem' }}>Showing your wallet balances over time</p>
            </div>

            <div style={{ height: '200px', width: '100%' }}>
                <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={data}>
                        <XAxis
                            dataKey="date"
                            axisLine={false}
                            tickLine={false}
                            tick={{ fill: '#b0b0b0', fontSize: 10 }}
                            dy={10}
                        />
                        <Tooltip
                            cursor={{ fill: 'rgba(255,255,255,0.05)' }}
                            contentStyle={{ background: '#1a1a1a', border: '1px solid #333', borderRadius: '8px' }}
                        />
                        <Bar
                            dataKey="value"
                            fill="var(--accent-primary)"
                            radius={[4, 4, 0, 0]}
                            barSize={20}
                        />
                    </BarChart>
                </ResponsiveContainer>
            </div>
        </div>
    );
};

export default ChartSection;
