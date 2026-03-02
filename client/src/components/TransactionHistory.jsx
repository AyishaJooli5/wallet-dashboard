import React from 'react';
import { MoreHorizontal } from 'lucide-react';

const TransactionHistory = ({ transactions }) => {
    return (
        <div className="card" style={{ marginTop: '2rem', flex: 1 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                <h3 style={{ fontSize: '1.1rem' }}>Transaction History</h3>
                <MoreHorizontal size={20} className="text-muted" style={{ cursor: 'pointer' }} />
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                {transactions.map((tx) => (
                    <div key={tx.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingBottom: '1rem', borderBottom: '1px solid var(--border-color)' }}>
                        <div>
                            <p style={{ fontWeight: '500', fontSize: '0.9rem' }}>{tx.type}</p>
                            <p className="text-muted" style={{ fontSize: '0.75rem' }}>{tx.date}</p>
                        </div>
                        <div style={{ textAlign: 'right' }}>
                            <p style={{ fontWeight: '600', fontSize: '0.9rem', color: tx.amount.startsWith('+') ? 'var(--success)' : 'var(--text-primary)' }}>
                                {tx.amount} <span style={{ fontSize: '0.75rem', fontWeight: '400' }}>{tx.currency}</span>
                            </p>
                            <p style={{
                                fontSize: '0.75rem',
                                color: tx.status === 'Success' ? 'var(--success)' : 'var(--warning)'
                            }}>
                                {tx.status}
                            </p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default TransactionHistory;
