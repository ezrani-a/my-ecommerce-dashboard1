'use client';
const OrderAnalytics = () => {
  const orders = [
    { id: '#ORD-001', customer: 'John Doe', date: '2024-01-15', amount: '$129.99', status: 'completed' },
    { id: '#ORD-002', customer: 'Jane Smith', date: '2024-01-15', amount: '$89.99', status: 'pending' },
    { id: '#ORD-003', customer: 'Mike Johnson', date: '2024-01-14', amount: '$234.50', status: 'processing' },
    { id: '#ORD-004', customer: 'Sarah Wilson', date: '2024-01-14', amount: '$156.75', status: 'completed' },
    { id: '#ORD-005', customer: 'Tom Brown', date: '2024-01-13', amount: '$67.99', status: 'completed' }
  ];

  const getStatusClass = (status) => {
    switch (status) {
      case 'completed': return 'completed';
      case 'pending': return 'pending';
      case 'processing': return 'processing';
      default: return '';
    }
  };

  return (
    <div className="card">
      <h2>Recent Orders</h2>
      <div className="table-container">
        <table>
          <thead>
            <tr>
              <th>Order ID</th>
              <th>Customer</th>
              <th>Date</th>
              <th>Amount</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((order, index) => (
              <tr key={index}>
                <td>{order.id}</td>
                <td>{order.customer}</td>
                <td>{order.date}</td>
                <td>{order.amount}</td>
                <td>
                  <span className={`status ${getStatusClass(order.status)}`}>
                    {order.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      
      <style jsx>{`
        h2 {
          margin-bottom: 20px;
          color: var(--text-color);
        }
      `}</style>
    </div>
  );
};

export default OrderAnalytics;