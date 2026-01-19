import React from 'react';
import api from '../services/api';

const OrderTable = ({ orders, onStatusChange }) => {
    // Local state for cleaner name inputs, keyed by order ID
    const [cleanerInputs, setCleanerInputs] = React.useState({});

    const handleStatusChange = async (id, newStatus) => {
        try {
            await api.patch(`/orders/${id}/status`, { status: newStatus });
            onStatusChange(); // Refresh data
        } catch (err) {
            console.error('Error updating status:', err);
        }
    };

    const handleAssignCleaner = async (id) => {
        const cleanerName = cleanerInputs[id];
        if (!cleanerName) return;
        try {
            await api.patch(`/orders/${id}/status`, { assignedCleaner: cleanerName });
            onStatusChange(); // Refresh data
            // Clear input
            setCleanerInputs(prev => ({ ...prev, [id]: '' }));
        } catch (err) {
            console.error('Error assigning cleaner:', err);
        }
    };

    const handleCleanerInputChange = (id, value) => {
        setCleanerInputs(prev => ({ ...prev, [id]: value }));
    };

    const statusOptions = ['PENDING', 'COLLECTED', 'CLEANED', 'READY', 'DELIVERED'];

    const styles = {
        container: {
            backgroundColor: '#ffffff',
            borderRadius: '12px',
            boxShadow: '0 4px 6px rgba(0,0,0,0.05)',
            padding: '20px',
            fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif'
        },
        header: {
            margin: '0 0 20px',
            fontSize: '18px',
            color: '#2d3748',
            fontWeight: '600'
        },
        table: {
            width: '100%',
            borderCollapse: 'separate',
            borderSpacing: '0'
        },
        th: {
            textAlign: 'left',
            padding: '16px',
            color: '#718096',
            fontSize: '13px',
            fontWeight: '600',
            textTransform: 'uppercase',
            letterSpacing: '0.05em',
            borderBottom: '1px solid #e2e8f0'
        },
        td: {
            padding: '16px',
            borderBottom: '1px solid #edf2f7',
            color: '#4a5568',
            fontSize: '14px'
        },
        statusPill: (status) => {
            let bg, color;
            switch (status) {
                case 'PENDING': bg = '#fffaf0'; color = '#ed8936'; break; // Yellow/Orange
                case 'COLLECTED': bg = '#ebf8ff'; color = '#4299e1'; break;
                case 'CLEANED': bg = '#ebf4ff'; color = '#5a67d8'; break; // Blue/Indigo
                case 'READY': bg = '#f0fff4'; color = '#48bb78'; break;
                case 'DELIVERED': bg = '#f0fff4'; color = '#38a169'; break; // Green
                default: bg = '#edf2f7'; color = '#718096';
            }
            return {
                padding: '4px 12px',
                borderRadius: '9999px',
                backgroundColor: bg,
                color: color,
                fontSize: '12px',
                fontWeight: '600',
                display: 'inline-block',
                textTransform: 'capitalize'
            };
        },
        input: {
            padding: '8px 12px',
            borderRadius: '6px',
            border: '1px solid #e2e8f0',
            marginRight: '8px',
            fontSize: '13px',
            outline: 'none',
            transition: 'border-color 0.2s',
        },
        button: {
            padding: '8px 16px',
            backgroundColor: '#3182ce',
            color: '#fff',
            border: 'none',
            borderRadius: '6px',
            fontSize: '13px',
            fontWeight: '500',
            cursor: 'pointer',
            transition: 'background-color 0.2s',
        },
        select: {
            padding: '8px',
            borderRadius: '6px',
            border: '1px solid #e2e8f0',
            backgroundColor: '#fff',
            color: '#4a5568',
            fontSize: '13px',
            cursor: 'pointer'
        }
    };

    return (
        <div style={styles.container}>
            <h3 style={styles.header}>Recent Orders</h3>
            <table style={styles.table}>
                <thead>
                    <tr>
                        <th style={styles.th}>Order ID</th>
                        <th style={styles.th}>Customer</th>
                        <th style={styles.th}>Service</th>
                        <th style={styles.th}>Date</th>
                        <th style={styles.th}>Status</th>
                        <th style={styles.th}>Cleaner</th>
                        <th style={styles.th}>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {orders.map((order) => (
                        <tr key={order._id}>
                            <td style={styles.td}>#{order._id.substring(order._id.length - 6)}</td>
                            <td style={styles.td}>
                                <div style={{ fontWeight: '500', color: '#2d3748' }}>{order.customerName}</div>
                            </td>
                            <td style={styles.td}>{order.serviceType}</td>
                            <td style={styles.td}>{new Date(order.date).toLocaleDateString()}</td>
                            <td style={styles.td}>
                                <span style={styles.statusPill(order.status)}>
                                    {order.status}
                                </span>
                            </td>
                            <td style={styles.td}>
                                {order.assignedCleaner ? (
                                    <span style={{ display: 'flex', alignItems: 'center' }}>
                                        <span style={{ width: 24, height: 24, borderRadius: '50%', backgroundColor: '#cbd5e0', display: 'flex', alignItems: 'center', justifyContent: 'center', marginRight: 8, fontSize: 10 }}>C</span>
                                        {order.assignedCleaner}
                                    </span>
                                ) : (
                                    <div style={{ display: 'flex' }}>
                                        <input
                                            type="text"
                                            placeholder="Assign Cleaner"
                                            style={styles.input}
                                            value={cleanerInputs[order._id] || ''}
                                            onChange={(e) => handleCleanerInputChange(order._id, e.target.value)}
                                        />
                                        <button
                                            style={styles.button}
                                            onClick={() => handleAssignCleaner(order._id)}
                                        >
                                            Assign
                                        </button>
                                    </div>
                                )}
                            </td>
                            <td style={styles.td}>
                                <select
                                    style={styles.select}
                                    value={order.status}
                                    onChange={(e) => handleStatusChange(order._id, e.target.value)}
                                >
                                    {statusOptions.map(status => (
                                        <option key={status} value={status}>{status}</option>
                                    ))}
                                </select>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default OrderTable;
