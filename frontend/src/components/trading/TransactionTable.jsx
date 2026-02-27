import './TransactionTable.css';

const TransactionTable = ({ transactions, onAction, isAdmin = false }) => {
  if (!transactions || transactions.length === 0) {
    return <p className="no-data">No transactions found</p>;
  }

  return (
    <div className="table-container">
      <table className="transactions-table">
        <thead>
          <tr>
            {isAdmin && <th>User</th>}
            <th>Symbol</th>
            <th>Type</th>
            <th>Quantity</th>
            <th>Price/Share</th>
            <th>Total</th>
            <th>Status</th>
            <th>Date</th>
            {isAdmin && <th>Actions</th>}
          </tr>
        </thead>
        <tbody>
          {transactions.map((transaction) => (
            <tr key={transaction._id} className={`status-${transaction.status}`}>
              {isAdmin && (
                <td>
                  {transaction.userId?.username || 'Unknown'}
                  <br />
                  <small>{transaction.userId?.email}</small>
                </td>
              )}
              <td className="symbol">{transaction.symbol}</td>
              <td className={`type ${transaction.type}`}>
                {transaction.type.toUpperCase()}
              </td>
              <td>{transaction.quantity}</td>
              <td>${transaction.pricePerShare.toFixed(2)}</td>
              <td>${transaction.totalAmount.toFixed(2)}</td>
              <td className={`status ${transaction.status}`}>
                {transaction.status.toUpperCase()}
              </td>
              <td>{new Date(transaction.createdAt).toLocaleDateString()}</td>
              {isAdmin && (
                <td className="actions">
                  {transaction.status === 'pending' && (
                    <>
                      <button
                        className="btn-approve"
                        onClick={() => onAction(transaction._id, 'approve')}
                      >
                        Approve
                      </button>
                      <button
                        className="btn-reject"
                        onClick={() => onAction(transaction._id, 'reject')}
                      >
                        Reject
                      </button>
                    </>
                  )}
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default TransactionTable;
