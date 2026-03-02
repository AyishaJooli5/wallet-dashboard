import React from 'react';
import { MoreHorizontal } from 'lucide-react';

const AccountItem = ({ title, balance, change, icon }) => (
    <div className="glass" style={{ padding: '1.25rem', minWidth: '160px', flex: 1 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
            <h4 style={{ fontSize: '0.85rem', fontWeight: '500' }}>{title}</h4>
            <MoreHorizontal size={16} className="text-muted" style={{ cursor: 'pointer' }} />
        </div>
        <div style={{ marginBottom: '0.5rem' }}>
            <span style={{ fontSize: '1.2rem', fontWeight: 'bold' }}>{balance}</span>
        </div>
        <p className="text-accent" style={{ fontSize: '0.7rem' }}>{change}</p>
    </div>
);

const AccountList = ({ sectionTitle, accounts }) => {
    return (
        <div style={{ marginTop: '2rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                <h3 style={{ fontSize: '1rem', fontWeight: '600' }}>{sectionTitle}</h3>
                <MoreHorizontal size={20} className="text-muted" style={{ cursor: 'pointer' }} />
            </div>
            <div style={{ display: 'flex', gap: '1rem', overflowX: 'auto', paddingBottom: '0.5rem' }}>
                {accounts.map((account) => (
                    <AccountItem
                        key={account.id}
                        title={account.name}
                        balance={account.balance}
                        change={account.change || `+125 since last hour`}
                    />
                ))}
            </div>
        </div>
    );
};

export default AccountList;
