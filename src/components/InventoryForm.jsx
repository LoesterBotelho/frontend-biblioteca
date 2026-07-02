export default function InventoryForm({ value, onChange, onSubmit }) {
  return (
    <div className="card shadow-sm">
      <div className="card-body">
        <h5 className="card-title">Ajustar Estoque</h5>
        <form
          onSubmit={(event) => {
            event.preventDefault();
            onSubmit({
              bookId: Number(value.bookId),
              branchId: Number(value.branchId),
              quantity: Number(value.quantity)
            });
          }}
        >
          <div className="mb-3">
            <label className="form-label">Book ID</label>
            <input
              type="number"
              className="form-control"
              value={value.bookId}
              onChange={(event) => onChange({ ...value, bookId: event.target.value })}
              required
            />
          </div>
          <div className="mb-3">
            <label className="form-label">Branch ID</label>
            <input
              type="number"
              className="form-control"
              value={value.branchId}
              onChange={(event) => onChange({ ...value, branchId: event.target.value })}
              required
            />
          </div>
          <div className="mb-3">
            <label className="form-label">Quantidade</label>
            <input
              type="number"
              className="form-control"
              value={value.quantity}
              onChange={(event) => onChange({ ...value, quantity: event.target.value })}
              required
            />
          </div>
          <button type="submit" className="btn btn-success">
            Ajustar Estoque
          </button>
        </form>
      </div>
    </div>
  );
}
