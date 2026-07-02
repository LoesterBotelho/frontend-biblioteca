import { useState } from 'react';

export default function LoanForm({ value, onChange, onSubmit }) {
  const [items, setItems] = useState(value.items || [{ bookId: '', quantity: 1 }]);

  const updateItem = (index, key, val) => {
    const newItems = items.map((it, i) => (i === index ? { ...it, [key]: val } : it));
    setItems(newItems);
  };

  const addItem = () => setItems([...items, { bookId: '', quantity: 1 }]);
  const removeItem = (index) => setItems(items.filter((_, i) => i !== index));

  const handleSubmit = (event) => {
    event.preventDefault();
    const payload = {
      borrowerId: Number(value.borrowerId),
      branchId: Number(value.branchId),
      loanDays: Number(value.loanDays) || 7,
      paid: !!value.paid,
      items: items.map((it) => ({ bookId: Number(it.bookId), quantity: Number(it.quantity) }))
    };
    onSubmit(payload);
  };

  return (
    <div className="card shadow-sm">
      <div className="card-body">
        <h5 className="card-title">Criar Empréstimo</h5>
        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="form-label">Borrower ID</label>
            <input
              type="number"
              className="form-control"
              value={value.borrowerId}
              onChange={(e) => onChange({ ...value, borrowerId: e.target.value })}
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Branch ID</label>
            <input
              type="number"
              className="form-control"
              value={value.branchId}
              onChange={(e) => onChange({ ...value, branchId: e.target.value })}
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Loan Days</label>
            <input
              type="number"
              className="form-control"
              value={value.loanDays}
              onChange={(e) => onChange({ ...value, loanDays: e.target.value })}
              min={7}
              required
            />
          </div>

          <div className="mb-3 form-check">
            <input
              type="checkbox"
              className="form-check-input"
              id="paidCheck"
              checked={!!value.paid}
              onChange={(e) => onChange({ ...value, paid: e.target.checked })}
            />
            <label className="form-check-label" htmlFor="paidCheck">
              Pago
            </label>
          </div>

          <div className="mb-3">
            <label className="form-label">Itens</label>
            {items.map((it, idx) => (
              <div key={idx} className="d-flex gap-2 mb-2">
                <input
                  type="number"
                  className="form-control"
                  placeholder="Book ID"
                  value={it.bookId}
                  onChange={(e) => updateItem(idx, 'bookId', e.target.value)}
                  required
                />
                <input
                  type="number"
                  className="form-control"
                  style={{ maxWidth: '120px' }}
                  value={it.quantity}
                  onChange={(e) => updateItem(idx, 'quantity', e.target.value)}
                  min={1}
                  required
                />
                <button type="button" className="btn btn-danger" onClick={() => removeItem(idx)}>
                  —
                </button>
              </div>
            ))}
            <button type="button" className="btn btn-secondary btn-sm" onClick={addItem}>
              Adicionar Item
            </button>
          </div>

          <button type="submit" className="btn btn-primary">
            Criar Empréstimo
          </button>
        </form>
      </div>
    </div>
  );
}
