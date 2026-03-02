import React from 'react';

const WalletCard = ({ totalBalance, referral, bonus, onAddWallet, onWithdraw, onAddAccount }) => {
    return (
        <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', flex: 1 }}>
            <div>
                <h3 className="text-muted" style={{ fontSize: '0.9rem', marginBottom: '0.5rem' }}>Total Balance</h3>
                <h1 className="text-accent" style={{ fontSize: '2.5rem', fontWeight: 'bold' }}>
                    ${totalBalance?.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                </h1>
                <p className="text-accent" style={{ fontSize: '0.85rem', marginTop: '0.25rem' }}>+20.1% from last month</p>
            </div>

            <div style={{ display: 'flex', gap: '1rem' }}>
                <button className="btn btn-primary" onClick={onAddWallet}>Add to wallet</button>
                <button className="btn btn-secondary" onClick={onWithdraw}>Withdraw</button>
                <button className="btn btn-secondary" onClick={onAddAccount}>Add New Account</button>
            </div>

            <div style={{ display: 'flex', gap: '1.5rem' }}>
                <div>
                    <h4 className="text-muted" style={{ fontSize: '0.8rem' }}>Referral</h4>
                    <p style={{ fontWeight: '600' }}>{referral} <span className="text-muted" style={{ fontWeight: '400', fontSize: '0.8rem' }}>USD</span></p>
                    <p className="text-accent" style={{ fontSize: '0.7rem' }}>+20.1% from last month</p>
                </div>
                <div style={{ width: '1px', background: 'var(--border-color)' }}></div>
                <div>
                    <h4 className="text-muted" style={{ fontSize: '0.8rem' }}>Bonus</h4>
                    <p style={{ fontWeight: '600' }}>{bonus} <span className="text-muted" style={{ fontWeight: '400', fontSize: '0.8rem' }}>USD</span></p>
                    <p className="text-accent" style={{ fontSize: '0.7rem' }}>+20.1% from last month</p>
                </div>
            </div>
        </div>
    );
};

export default WalletCard;
