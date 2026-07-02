export default function BookForm({ value, authors, onChange, onSubmit }) {
  return (
    <div className="card shadow-sm">
      <div className="card-body">
        <h5 className="card-title">Criar Livro</h5>
        <form
          onSubmit={(event) => {
            event.preventDefault();
            onSubmit({
              ...value,
              price: Number(value.price),
              authorId: Number(value.authorId)
            });
          }}
        >
          <div className="mb-3">
            <label className="form-label">Título</label>
            <input
              className="form-control"
              value={value.title}
              onChange={(event) => onChange({ ...value, title: event.target.value })}
              required
            />
          </div>
          <div className="mb-3">
            <label className="form-label">ISBN</label>
            <input
              className="form-control"
              value={value.isbn}
              onChange={(event) => onChange({ ...value, isbn: event.target.value })}
              required
            />
          </div>
          <div className="mb-3">
            <label className="form-label">Autor</label>
            <select
              className="form-select"
              value={value.authorId}
              onChange={(event) => onChange({ ...value, authorId: event.target.value })}
              required
            >
              <option value="">Selecione</option>
              {authors.map((author) => (
                <option key={author.id} value={author.id}>
                  {author.name}
                </option>
              ))}
            </select>
          </div>
          <div className="mb-3">
            <label className="form-label">Preço</label>
            <input
              type="number"
              step="0.01"
              className="form-control"
              value={value.price}
              onChange={(event) => onChange({ ...value, price: event.target.value })}
              required
            />
          </div>
          <div className="mb-3">
            <label className="form-label">Resumo</label>
            <textarea
              className="form-control"
              rows="3"
              value={value.summary}
              onChange={(event) => onChange({ ...value, summary: event.target.value })}
            />
          </div>
          <button type="submit" className="btn btn-success">
            Salvar Livro
          </button>
        </form>
      </div>
    </div>
  );
}
