import { useState } from 'react';

export default function LoginForm({ onSubmit }) {
  const [credentials, setCredentials] = useState({
    username: '',
    password: ''
  });

  const handleSubmit = (event) => {
    event.preventDefault();
    onSubmit(credentials);
  };

  return (
    <div className="card mx-auto" style={{ maxWidth: '420px' }}>
      <div className="card-body">
        <h5 className="card-title">Acesso</h5>
        <p className="text-muted small">Entre com sua conta para gerenciar a biblioteca</p>

        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="form-label">Usuário</label>
            <input
              className="form-control"
              value={credentials.username}
              onChange={(e) => setCredentials({ ...credentials, username: e.target.value })}
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Senha</label>
            <input
              type="password"
              className="form-control"
              value={credentials.password}
              onChange={(e) => setCredentials({ ...credentials, password: e.target.value })}
              required
            />
          </div>

          <button type="submit" className="btn btn-primary w-100">
            Entrar
          </button>
        </form>
      </div>
    </div>
  );
}