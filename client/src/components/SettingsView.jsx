import React, { useState } from 'react';
import { User, Bell, Shield, Palette } from 'lucide-react';
import Modal from './Modal';

function SettingsView() {
    const sections = [
        {
            title: 'Profile Settings',
            icon: <User size={20} className="text-muted" />,
            items: ['Edit Profile Details', 'Manage Avatars', 'Account Visibility']
        },
        {
            title: 'Preferences',
            icon: <Palette size={20} className="text-muted" />,
            items: ['Theme Settings', 'Currency Display', 'Language & Region']
        },
        {
            title: 'Notifications',
            icon: <Bell size={20} className="text-muted" />,
            items: ['Email Alerts', 'Push Notifications', 'Weekly Reports']
        },
        {
            title: 'Security',
            icon: <Shield size={20} className="text-muted" />,
            items: ['Change Password', 'Two-Factor Authentication', 'Active Sessions']
        }
    ];

    const [activeSetting, setActiveSetting] = useState(null);

    return (
        <div style={{
            background: 'var(--bg-secondary)',
            padding: '2rem',
            borderRadius: '24px',
            border: '1px solid var(--border-color)',
            minHeight: '60vh'
        }}>
            <div style={{ marginBottom: '2rem' }}>
                <h2 style={{ color: 'white', fontSize: '1.5rem', fontWeight: '600', marginBottom: '0.5rem' }}>Settings</h2>
                <p style={{ color: 'var(--text-muted)' }}>Manage your account preferences and configurations</p>
            </div>

            <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                gap: '1.5rem'
            }}>
                {sections.map((section, idx) => (
                    <div key={idx} style={{
                        background: 'var(--bg-main)',
                        border: '1px solid var(--border-color)',
                        borderRadius: '16px',
                        padding: '1.5rem'
                    }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.5rem' }}>
                            {section.icon}
                            <h3 style={{ color: 'white', fontSize: '1.1rem', fontWeight: '500' }}>{section.title}</h3>
                        </div>
                        <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                            {section.items.map((item, i) => (
                                <li key={i} style={{
                                    color: 'var(--text-muted)',
                                    cursor: 'pointer',
                                    display: 'flex',
                                    justifyContent: 'space-between',
                                    alignItems: 'center',
                                    padding: '0.5rem',
                                    borderRadius: '8px',
                                    transition: 'background 0.2s',
                                    fontSize: '0.9rem'
                                }}
                                    onMouseOver={(e) => e.currentTarget.style.background = 'rgba(255,255,255,0.05)'}
                                    onMouseOut={(e) => e.currentTarget.style.background = 'transparent'}
                                    onClick={() => setActiveSetting(item)}
                                >
                                    {item}
                                    <span style={{ fontSize: '1.2rem' }}>›</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                ))}
            </div>

            <Modal
                isOpen={!!activeSetting}
                onClose={() => setActiveSetting(null)}
                title={activeSetting}
            >
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', padding: '0.5rem 0' }}>
                    {/* Dynamic Mock Form Content based on Setting Title */}

                    {activeSetting === 'Edit Profile Details' && (
                        <>
                            <input type="text" placeholder="Full Name" defaultValue="Alicia Koch" style={inputStyle} />
                            <input type="email" placeholder="Email Address" defaultValue="alicia@example.com" style={inputStyle} />
                            <input type="tel" placeholder="Phone Number" defaultValue="+1 234 567 8900" style={inputStyle} />
                        </>
                    )}

                    {activeSetting === 'Theme Settings' && (
                        <div style={{ display: 'flex', gap: '1rem' }}>
                            <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'white' }}>
                                <input type="radio" name="theme" defaultChecked /> Dark Mode
                            </label>
                            <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'white' }}>
                                <input type="radio" name="theme" /> Light Mode
                            </label>
                        </div>
                    )}

                    {activeSetting === 'Change Password' && (
                        <>
                            <input type="password" placeholder="Current Password" style={inputStyle} />
                            <input type="password" placeholder="New Password" style={inputStyle} />
                            <input type="password" placeholder="Confirm New Password" style={inputStyle} />
                        </>
                    )}

                    {activeSetting === 'Email Alerts' && (
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem', color: 'white' }}>
                            <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                <input type="checkbox" defaultChecked /> Login Alerts
                            </label>
                            <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                <input type="checkbox" defaultChecked /> Weekly Summary
                            </label>
                            <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                <input type="checkbox" /> Marketing Emails
                            </label>
                        </div>
                    )}

                    {/* Fallback for other settings to show they are functional fields */}
                    {!['Edit Profile Details', 'Theme Settings', 'Change Password', 'Email Alerts'].includes(activeSetting) && (
                        <div style={{ color: 'var(--text-muted)' }}>
                            <p style={{ marginBottom: '1rem' }}>Configuration options for {activeSetting}.</p>
                            <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'white' }}>
                                <input type="checkbox" defaultChecked /> Enable {activeSetting} Feature
                            </label>
                        </div>
                    )}

                    <div style={{ display: 'flex', gap: '1rem', marginTop: '1.5rem' }}>
                        <button
                            className="btn btn-secondary"
                            onClick={() => setActiveSetting(null)}
                            style={{ flex: 1 }}
                        >
                            Cancel
                        </button>
                        <button
                            className="btn btn-primary"
                            onClick={() => {
                                alert(`Settings for ${activeSetting} saved successfully!`);
                                setActiveSetting(null);
                            }}
                            style={{ flex: 1, background: 'var(--success)', color: 'black' }}
                        >
                            Save Changes
                        </button>
                    </div>
                </div>
            </Modal>
        </div>
    );
}

const inputStyle = {
    width: '100%',
    background: 'var(--bg-main)',
    border: '1px solid var(--border-color)',
    borderRadius: '12px',
    padding: '0.8rem 1rem',
    color: 'white',
    fontSize: '0.9rem'
};

export default SettingsView;
