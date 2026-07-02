import { useEffect, useState } from 'react';
import { apiRequest } from '../api';

function sumMostRented(loans) {
  const map = new Map();
  loans.forEach((loan) => {
    (loan.items || []).forEach((it) => {
      const key = it.bookId;
      const prev = map.get(key) || { title: it.title, count: 0 };
      prev.count += it.quantity || 0;
      map.set(key, prev);
    });
  });
  return Array.from(map.entries()).map(([id, v]) => ({ id, title: v.title, count: v.count }))
    .sort((a, b) => b.count - a.count);
}

function getOverdueLoans(loans) {
  const now = new Date();
  return loans.filter((loan) => {
    if (!loan.dueDate) return false;
    if (loan.returnedDate) return false;
    const due = new Date(loan.dueDate);
    return due < now;
  });
}

function monthlyRentedCounts(loans, months = 6) {
  const counts = {};
  const now = new Date();
  for (let i = months - 1; i >= 0; i--) {
    const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
    const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
    counts[key] = 0;
  }

  loans.forEach((loan) => {
    if (!loan.loanDate) return;
    const d = new Date(loan.loanDate);
    const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
    if (counts[key] === undefined) return;
    const sumItems = (loan.items || []).reduce((s, it) => s + (it.quantity || 0), 0);
    counts[key] += sumItems;
  });

  return Object.entries(counts).map(([k, v]) => ({ month: k, count: v }));
}

export default function Dashboard({ token }) {
  const [loans, setLoans] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!token) return;
    setLoading(true);
    apiRequest('/loans', { method: 'GET' }, token)
      .then((data) => setLoans(Array.isArray(data) ? data : []))
      .catch(() => setLoans([]))
      .finally(() => setLoading(false));
  }, [token]);

  const most = sumMostRented(loans).slice(0, 8);
  const overdue = getOverdueLoans(loans).slice(0, 8);
  const monthly = monthlyRentedCounts(loans, 6);

  return (
    <div>
      <h4 className="mb-3">Dashboard</h4>
      {loading && <div className="alert alert-secondary">Carregando dados...</div>}

      <div className="row gy-4">
        <div className="col-12 col-lg-4">
          <div className="card shadow-sm">
            <div className="card-body">
              <h5 className="card-title">Mais locados</h5>
              {most.length === 0 ? (
                <p className="text-muted">Nenhum dado disponível.</p>
              ) : (
                <ul className="list-group list-group-flush">
                  {most.map((b) => (
                    <li className="list-group-item d-flex justify-content-between align-items-center" key={b.id}>
                      <div>
                        <strong>{b.title || `#${b.id}`}</strong>
                        <div className="text-muted small">ID: {b.id}</div>
                      </div>
                      <span className="badge bg-primary rounded-pill">{b.count}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </div>

        <div className="col-12 col-lg-4">
          <div className="card shadow-sm">
            <div className="card-body">
              <h5 className="card-title">Empréstimos em atraso</h5>
              {overdue.length === 0 ? (
                <p className="text-muted">Nenhum empréstimo em atraso.</p>
              ) : (
                <ul className="list-group list-group-flush">
                  {overdue.map((ln) => (
                    <li className="list-group-item" key={ln.id}>
                      <div><strong>Loan #{ln.id}</strong></div>
                      <div className="small text-muted">Borrower: {ln.borrowerId} — Due: {ln.dueDate ? new Date(ln.dueDate).toLocaleDateString() : '—'}</div>
                      <div className="mt-2">
                        { (ln.items || []).map((it, i) => (
                          <div key={i} className="small">• {it.title || `#${it.bookId}`} x {it.quantity}</div>
                        ))}
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </div>

        <div className="col-12 col-lg-4">
          <div className="card shadow-sm">
            <div className="card-body">
              <h5 className="card-title">Locações mensais (últimos 6 meses)</h5>
              {monthly.length === 0 ? (
                <p className="text-muted">Nenhum dado disponível.</p>
              ) : (
                <ul className="list-group list-group-flush">
                  {monthly.map((m) => (
                    <li className="list-group-item d-flex justify-content-between" key={m.month}>
                      <div>{m.month}</div>
                      <div className="badge bg-secondary rounded-pill">{m.count}</div>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
