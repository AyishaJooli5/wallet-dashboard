import React from 'react';
import { ShieldAlert } from 'lucide-react';

function LoginScreen({ onLogin }) {
    const handleSubmit = (e) => {
        e.preventDefault();
        onLogin();
    };

    return (
        <div style={{
            minHeight: '100vh',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            background: 'var(--bg-main)',
            padding: '2rem'
        }}>
            <div style={{
                background: 'var(--bg-secondary)',
                padding: '3rem',
                borderRadius: '24px',
                border: '1px solid var(--border-color)',
                width: '100%',
                maxWidth: '400px',
                textAlign: 'center',
                boxShadow: '0 8px 32px rgba(0, 0, 0, 0.2)'
            }}>
                <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '1.5rem' }}>
                    <div style={{
                        width: '64px',
                        height: '64px',
                        borderRadius: '50%',
                        background: 'var(--accent-primary)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center'
                    }}>
                        <ShieldAlert size={32} color="var(--bg-main)" />
                    </div>
                </div>

                <h2 style={{ color: 'white', marginBottom: '0.5rem', fontSize: '1.5rem', fontWeight: '600' }}>
                    Welcome Back
                </h2>
                <p style={{ color: 'var(--text-muted)', marginBottom: '2rem', fontSize: '0.9rem' }}>
                    Enter your details to access your dashboard
                </p>

                <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    <input
                        type="email"
                        placeholder="Email Address"
                        defaultValue="alicia@example.com"
                        required
                        style={{
                            width: '100%',
                            background: 'var(--bg-main)',
                            border: '1px solid var(--border-color)',
                            borderRadius: '12px',
                            padding: '0.8rem 1rem',
                            color: 'white',
                            fontSize: '0.9rem'
                        }}
                    />
                    <input
                        type="password"
                        placeholder="Password"
                        defaultValue="password123"
                        required
                        style={{
                            width: '100%',
                            background: 'var(--bg-main)',
                            border: '1px solid var(--border-color)',
                            borderRadius: '12px',
                            padding: '0.8rem 1rem',
                            color: 'white',
                            fontSize: '0.9rem'
                        }}
                    />
                    <button
                        type="submit"
                        style={{
                            width: '100%',
                            background: 'var(--accent-primary)',
                            color: 'var(--bg-main)',
                            border: 'none',
                            borderRadius: '12px',
                            padding: '1rem',
                            fontWeight: '600',
                            fontSize: '1rem',
                            marginTop: '1rem',
                            cursor: 'pointer',
                            transition: 'opacity 0.2s',
                        }}
                        onMouseOver={(e) => e.target.style.opacity = '0.9'}
                        onMouseOut={(e) => e.target.style.opacity = '1'}
                    >
                        Sign In
                    </button>
                </form>
            </div>
        </div>
    );
}

export default LoginScreen;
