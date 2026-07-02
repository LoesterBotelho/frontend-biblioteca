export default function LoanReturnForm({ value, onChange, onSubmit }) {
  return (
    <div className="card shadow-sm">
      <div className="card-body">
        <h5 className="card-title">Retornar Empréstimo</h5>
        <form
          onSubmit={(event) => {
            event.preventDefault();
            onSubmit({ loanId: Number(value) });
          }}
        >
          <div className="mb-3">
            <label className="form-label">Loan ID</label>
            <input
              type="number"
              className="form-control"
              value={value}
              onChange={(event) => onChange(event.target.value)}
              required
            />
          </div>
          <button type="submit" className="btn btn-success">
            Retornar Empréstimo
          </button>
        </form>
      </div>
    </div>
  );
}
