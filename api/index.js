const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(bodyParser.json());

// In-memory data store
let data = {
    balances: {
        total: 45231.89,
        referral: 2362,
        bonus: 2362,
        wallets: [
            { id: 'wallet-a', name: 'Wallet A', balance: 10000, currency: 'USD' },
            { id: 'wallet-b', name: 'Wallet B', balance: 5000, currency: 'USD' },
            { id: 'wallet-c', name: 'Wallet C', balance: 5000, currency: 'USD' },
            { id: 'barclays', name: 'Barclays Bank', balance: 5000, currency: 'USD' }
        ]
    },
    bankAccounts: [
        { id: 'citi', name: 'Citi Bank', balance: '5M', change: '+125 since last hour' },
        { id: 'barclays-main', name: 'Barclays Bank', balance: '120,353', change: '+125 since last hour' },
        { id: 'axis', name: 'Axis Bank', balance: '110,353', change: '+125 since last hour' },
        { id: 'barclays-sec', name: 'Barclays Bank', balance: '110,353', change: '+1222 since last hour' }
    ],
    transactions: [
        { id: 1, type: 'Added to Wallet 1', amount: '+21,282', currency: 'GBP', date: 'May 22, 2025, 6:35pm', status: 'Success' },
        { id: 2, type: 'Withdrawn', amount: '-15,750', currency: 'USD', date: 'June 10, 2025, 2:15pm', status: 'Success' },
        { id: 3, type: 'Added to Wallet 2', amount: '+7,500', currency: 'EUR', date: 'July 5, 2025, 11:45am', status: 'Success' },
        { id: 4, type: 'Withdrawn', amount: '-1,200', currency: 'USD', date: 'July 10, 2025, 3:00pm', status: 'Pending' }
    ],
    chartData: [
        { date: 'Apr 9', value: 40 },
        { date: 'Apr 19', value: 55 },
        { date: 'Apr 29', value: 35 },
        { date: 'May 9', value: 65 },
        { date: 'May 19', value: 45 },
        { date: 'May 30', value: 70 },
        { date: 'Jun 9', value: 40 },
        { date: 'Jun 19', value: 50 },
        { date: 'Jun 30', value: 30 }
    ]
};

// APIs
app.get('/api/dashboard', (req, res) => {
    res.json(data);
});

app.post('/api/wallet/deposit', (req, res) => {
    const { amount, walletId } = req.body;
    const numAmount = parseFloat(amount);
    if (isNaN(numAmount)) return res.status(400).json({ error: 'Invalid amount' });

    data.balances.total += numAmount;
    const transaction = {
        id: Date.now(),
        type: 'Deposit',
        amount: `+${numAmount.toLocaleString()}`,
        currency: 'USD',
        date: new Date().toLocaleString(),
        status: 'Success'
    };
    data.transactions.unshift(transaction);
    res.json({ message: 'Deposit successful', balances: data.balances, transactions: data.transactions });
});

app.post('/api/wallet/withdraw', (req, res) => {
    const { amount, walletId } = req.body;
    const numAmount = parseFloat(amount);
    if (isNaN(numAmount)) return res.status(400).json({ error: 'Invalid amount' });

    data.balances.total -= numAmount;
    const transaction = {
        id: Date.now(),
        type: 'Withdrawal',
        amount: `-${numAmount.toLocaleString()}`,
        currency: 'USD',
        date: new Date().toLocaleString(),
        status: 'Success'
    };
    data.transactions.unshift(transaction);
    res.json({ message: 'Withdrawal successful', balances: data.balances, transactions: data.transactions });
});

app.post('/api/banks', (req, res) => {
    const { name, balance } = req.body;
    const newBank = {
        id: Date.now().toString(),
        name,
        balance,
        change: '+0 since last hour'
    };
    data.bankAccounts.push(newBank);
    res.json({ message: 'Bank account added', bankAccounts: data.bankAccounts });
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
