export default function AuthorForm({ value, onChange, onSubmit }) {
  return (
    <div className="card shadow-sm">
      <div className="card-body">
        <h5 className="card-title">Criar Autor</h5>
        <form
          onSubmit={(event) => {
            event.preventDefault();
            onSubmit(value);
          }}
        >
          <div className="mb-3">
            <label className="form-label">Nome</label>
            <input
              className="form-control"
              value={value.name}
              onChange={(event) => onChange({ ...value, name: event.target.value })}
              required
            />
          </div>
          <div className="mb-3">
            <label className="form-label">Biografia</label>
            <textarea
              className="form-control"
              rows="3"
              value={value.biography}
              onChange={(event) => onChange({ ...value, biography: event.target.value })}
            />
          </div>
          <button type="submit" className="btn btn-success">
            Salvar Autor
          </button>
        </form>
      </div>
    </div>
  );
}
