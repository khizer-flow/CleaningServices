import React, { useState, useEffect } from 'react';
import api from '../services/api';
import OrderTable from '../components/OrderTable';

const Dashboard = () => {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);

    const fetchOrders = async () => {
        try {
            const res = await api.get('/orders');
            setOrders(res.data);
            setLoading(false);
        } catch (err) {
            console.error('Error fetching orders:', err);
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchOrders();
        const interval = setInterval(() => {
            fetchOrders(); // Poll every 5 seconds
        }, 5000);

        return () => clearInterval(interval);
    }, []);

    if (loading && orders.length === 0) return <div>Loading...</div>;

    const stats = {
        total: orders.length,
        pending: orders.filter(o => o.status !== 'DELIVERED').length,
        activeCleaners: orders.filter(o => o.assignedCleaner).length
    };

    const styles = {
        container: {
            display: 'flex',
            minHeight: '100vh',
            fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
            backgroundColor: '#F7FAFC',
            color: '#2D3748'
        },
        sidebar: {
            width: '260px',
            backgroundColor: '#1A202C',
            color: 'white',
            display: 'flex',
            flexDirection: 'column',
            padding: '24px',
            position: 'fixed',
            height: '100vh',
            top: 0,
            left: 0,
            overflowY: 'auto'
        },
        main: {
            marginLeft: '260px', // Offset for sidebar
            flex: 1,
            padding: '40px',
            width: 'calc(100% - 260px)'
        },
        brand: {
            fontSize: '24px',
            fontWeight: 'bold',
            marginBottom: '48px',
            letterSpacing: '1px'
        },
        navItem: {
            padding: '12px 16px',
            marginBottom: '8px',
            borderRadius: '8px',
            cursor: 'pointer',
            color: '#A0AEC0',
            transition: 'all 0.2s ease',
            display: 'block',
            textDecoration: 'none'
        },
        navItemActive: {
            backgroundColor: '#2D3748',
            color: 'white',
            fontWeight: '600'
        },
        header: {
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: '40px'
        },
        title: {
            fontSize: '32px',
            fontWeight: 'bold',
            margin: 0
        },
        statsGrid: {
            display: 'flex',
            gap: '24px',
            marginBottom: '40px'
        },
        statCard: {
            flex: 1,
            backgroundColor: 'white',
            padding: '24px',
            borderRadius: '12px',
            boxShadow: '0 4px 6px rgba(0, 0, 0, 0.05)',
            border: '1px solid #E2E8F0'
        },
        statLabel: {
            fontSize: '14px',
            fontWeight: '600',
            color: '#718096',
            textTransform: 'uppercase',
            letterSpacing: '0.05em',
            marginBottom: '8px'
        },
        statValue: {
            fontSize: '36px',
            fontWeight: 'bold',
            color: '#2D3748'
        }
    };

    return (
        <div style={styles.container}>
            {/* Dark Sidebar */}
            <div style={styles.sidebar}>
                <div style={styles.brand}>CleanAdmin</div>

                <div style={{ ...styles.navItem, ...styles.navItemActive }}>Overview</div>
                <div style={styles.navItem}>All Orders</div>
                <div style={styles.navItem}>Cleaners</div>
                <div style={styles.navItem}>Settings</div>
            </div>

            {/* Main Content Area */}
            <div style={styles.main}>
                <div style={styles.header}>
                    <h1 style={styles.title}>Admin Dashboard</h1>
                    <div style={{ color: '#718096' }}>Welcome back, Admin</div>
                </div>

                {/* Stats Row */}
                <div style={styles.statsGrid}>
                    <div style={styles.statCard}>
                        <div style={styles.statLabel}>Total Orders</div>
                        <div style={styles.statValue}>{stats.total}</div>
                    </div>
                    <div style={styles.statCard}>
                        <div style={styles.statLabel}>Pending Actions</div>
                        <div style={{ ...styles.statValue, color: '#D97706' }}>{stats.pending}</div>
                    </div>
                    <div style={styles.statCard}>
                        <div style={styles.statLabel}>Active Cleaners</div>
                        <div style={{ ...styles.statValue, color: '#059669' }}>{stats.activeCleaners}</div>
                    </div>
                </div>

                {/* Orders Table */}
                <OrderTable orders={orders} onStatusChange={fetchOrders} />
            </div>
        </div>
    );
};

export default Dashboard;
