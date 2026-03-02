import React, { useState, useEffect } from 'react';
import WalletCard from './components/WalletCard';
import ChartSection from './components/ChartSection';
import AccountList from './components/AccountList';
import TransactionHistory from './components/TransactionHistory';
import LoginScreen from './components/LoginScreen';
import SettingsView from './components/SettingsView';
import Modal from './components/Modal';
import { Search, Bell, Settings, LogOut } from 'lucide-react';

function App() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  // Initialize from localStorage if it exists
  const [isAuthenticated, setIsAuthenticated] = useState(() => {
    return localStorage.getItem('walletAuth') === 'true';
  });

  const [currentView, setCurrentView] = useState('home');
  const [modalState, setModalState] = useState({ isOpen: false, type: null });
  const [modalInput1, setModalInput1] = useState('');
  const [modalInput2, setModalInput2] = useState('');
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:5000';
      const response = await fetch(`${apiUrl}/api/dashboard`);
      const result = await response.json();
      setData(result);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
      setLoading(false);
    }
  };

  const handleDeposit = async () => {
    if (!modalInput1) return;
    try {
      const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:5000';
      const response = await fetch(`${apiUrl}/api/wallet/deposit`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ amount: modalInput1, walletId: 'wallet-a' })
      });
      const result = await response.json();
      setData({ ...data, balances: result.balances, transactions: result.transactions });
      closeModal();
    } catch (error) {
      console.error('Error during deposit:', error);
    }
  };

  const handleWithdraw = async () => {
    if (!modalInput1) return;
    try {
      const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:5000';
      const response = await fetch(`${apiUrl}/api/wallet/withdraw`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ amount: modalInput1, walletId: 'wallet-a' })
      });
      const result = await response.json();
      setData({ ...data, balances: result.balances, transactions: result.transactions });
      closeModal();
    } catch (error) {
      console.error('Error during withdrawal:', error);
    }
  };

  const handleAddAccount = async () => {
    if (!modalInput1 || !modalInput2) return;
    try {
      const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:5000';
      const response = await fetch(`${apiUrl}/api/banks`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: modalInput1, balance: modalInput2 })
      });
      const result = await response.json();
      setData({ ...data, bankAccounts: result.bankAccounts });
      closeModal();
    } catch (error) {
      console.error('Error adding bank account:', error);
    }
  };

  const openModal = (type) => {
    setModalInput1('');
    setModalInput2('');
    setModalState({ isOpen: true, type });
  };

  const closeModal = () => setModalState({ isOpen: false, type: null });

  if (loading) return <div style={{ color: 'white', padding: '2rem' }}>Loading Dashboard...</div>;
  if (!data) return <div style={{ color: 'white', padding: '2rem' }}>Error loading data. Make sure backend is running.</div>;

  const filteredTransactions = data.transactions.filter(tx =>
    tx.type.toLowerCase().includes(searchQuery.toLowerCase()) ||
    tx.amount.includes(searchQuery) ||
    tx.date.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const filteredBankAccounts = data.bankAccounts.filter(acc =>
    acc.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    acc.balance.includes(searchQuery)
  );

  const filteredWallets = data.balances.wallets.filter(w =>
    w.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    w.currency.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const login = () => {
    setIsAuthenticated(true);
    localStorage.setItem('walletAuth', 'true');
  };

  const logout = () => {
    setIsAuthenticated(false);
    localStorage.removeItem('walletAuth');
  };

  if (!isAuthenticated) {
    return <LoginScreen onLogin={login} />;
  }

  return (
    <div style={{ minHeight: '100vh', padding: '1rem 2rem' }}>
      {/* Header */}
      <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', background: 'var(--bg-secondary)', padding: '0.4rem 0.8rem', borderRadius: '20px', border: '1px solid var(--border-color)' }}>
          <div style={{ width: '24px', height: '24px', borderRadius: '50%', background: 'var(--accent-primary)' }}></div>
          <span style={{ fontWeight: '600', fontSize: '0.9rem' }}>Alicia Koch</span>
          <button
            onClick={logout}
            style={{ background: 'transparent', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center' }}
            title="Logout"
          >
            <LogOut size={14} className="text-muted" style={{ marginLeft: '0.5rem' }} />
          </button>
        </div>

        <nav style={{ display: 'flex', gap: '2rem' }}>
          <a href="#" onClick={(e) => { e.preventDefault(); setCurrentView('home'); }} style={{ color: currentView === 'home' ? 'white' : 'var(--text-muted)', textDecoration: 'none', fontWeight: '500' }}>Home</a>
          <a href="#" className="text-muted" style={{ textDecoration: 'none' }}>Customers</a>
          <a href="#" onClick={(e) => { e.preventDefault(); setCurrentView('settings'); }} style={{ color: currentView === 'settings' ? 'white' : 'var(--text-muted)', textDecoration: 'none', fontWeight: '500' }}>Settings</a>
        </nav>

        <div style={{ position: 'relative', width: '300px' }}>
          <input
            type="text"
            placeholder="Search transactions, accounts..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            style={{ width: '100%', background: 'var(--bg-secondary)', border: '1px solid var(--border-color)', borderRadius: '8px', padding: '0.5rem 1rem 0.5rem 2.5rem', color: 'white' }}
          />
          <Search size={16} className="text-muted" style={{ position: 'absolute', left: '0.8rem', top: '50%', transform: 'translateY(-50%)' }} />
        </div>
      </header>

      {/* Main Grid conditionally rendered */}
      <main>
        {currentView === 'home' ? (
          <>
            <div style={{ display: 'flex', gap: '1.5rem', marginBottom: '1.5rem' }}>
              <WalletCard
                totalBalance={data.balances.total}
                referral={data.balances.referral}
                bonus={data.balances.bonus}
                onAddWallet={() => openModal('deposit')}
                onWithdraw={() => openModal('withdraw')}
                onAddAccount={() => openModal('addAccount')}
              />
              <ChartSection data={data.chartData} />
            </div>

            <div style={{ display: 'flex', gap: '2rem' }}>
              <div style={{ flex: 1 }}>
                <AccountList sectionTitle="Associated Bank Accounts" accounts={filteredBankAccounts} />
                <AccountList sectionTitle="Wallet Accounts" accounts={filteredWallets} />
              </div>
              <div style={{ flex: 1 }}>
                <TransactionHistory transactions={filteredTransactions} />
              </div>
            </div>
          </>
        ) : (
          <SettingsView />
        )}
      </main>

      {/* Modals */}
      <Modal
        isOpen={modalState.isOpen && modalState.type === 'deposit'}
        onClose={closeModal}
        title="Deposit Funds"
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <input
            type="number"
            placeholder="Enter deposit amount (USD)"
            value={modalInput1}
            onChange={(e) => setModalInput1(e.target.value)}
            style={{ width: '100%', background: 'var(--bg-main)', border: '1px solid var(--border-color)', borderRadius: '12px', padding: '0.8rem 1rem', color: 'white', fontSize: '0.9rem' }}
          />
          <button className="btn btn-primary" onClick={handleDeposit} style={{ width: '100%' }}>Confirm Deposit</button>
        </div>
      </Modal>

      <Modal
        isOpen={modalState.isOpen && modalState.type === 'withdraw'}
        onClose={closeModal}
        title="Withdraw Funds"
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <input
            type="number"
            placeholder="Enter withdrawal amount (USD)"
            value={modalInput1}
            onChange={(e) => setModalInput1(e.target.value)}
            style={{ width: '100%', background: 'var(--bg-main)', border: '1px solid var(--border-color)', borderRadius: '12px', padding: '0.8rem 1rem', color: 'white', fontSize: '0.9rem' }}
          />
          <button className="btn btn-primary" onClick={handleWithdraw} style={{ width: '100%' }}>Confirm Withdrawal</button>
        </div>
      </Modal>

      <Modal
        isOpen={modalState.isOpen && modalState.type === 'addAccount'}
        onClose={closeModal}
        title="Link New Bank Account"
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <input
            type="text"
            placeholder="Bank Name (e.g. Chase Bank)"
            value={modalInput1}
            onChange={(e) => setModalInput1(e.target.value)}
            style={{ width: '100%', background: 'var(--bg-main)', border: '1px solid var(--border-color)', borderRadius: '12px', padding: '0.8rem 1rem', color: 'white', fontSize: '0.9rem' }}
          />
          <input
            type="text"
            placeholder="Account Balance (e.g. 5000 or 5M)"
            value={modalInput2}
            onChange={(e) => setModalInput2(e.target.value)}
            style={{ width: '100%', background: 'var(--bg-main)', border: '1px solid var(--border-color)', borderRadius: '12px', padding: '0.8rem 1rem', color: 'white', fontSize: '0.9rem' }}
          />
          <button className="btn btn-primary" onClick={handleAddAccount} style={{ width: '100%' }}>Link Account</button>
        </div>
      </Modal>

    </div>
  );
}

export default App;
