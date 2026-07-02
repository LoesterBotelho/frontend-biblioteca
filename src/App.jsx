import { useEffect, useState } from 'react';
import { apiRequest } from './api';

import AlertMessage from './components/AlertMessage';
import LoginForm from './components/LoginForm';
import SectionNav from './components/SectionNav';
import AuthorForm from './components/AuthorForm';
import BookForm from './components/BookForm';
import InventoryForm from './components/InventoryForm';
import LoanForm from './components/LoanForm';
import LoanReturnForm from './components/LoanReturnForm';
import Dashboard from './components/Dashboard';

function App() {
  const [token, setToken] = useState(
    () => localStorage.getItem('biblioteca_token') || ''
  );

  const [view, setView] = useState('dashboard');
  const [alert, setAlert] = useState('');
  const [loading, setLoading] = useState(false);

  const [authors, setAuthors] = useState([]);
  const [books, setBooks] = useState([]);
  const [loans, setLoans] = useState([]);

  const [authorForm, setAuthorForm] = useState({ name: '', biography: '' });
  const [bookForm, setBookForm] = useState({
    title: '',
    isbn: '',
    summary: '',
    price: '',
    authorId: ''
  });

  const [inventoryForm, setInventoryForm] = useState({
    bookId: '',
    branchId: '',
    quantity: ''
  });

  const [loanReturnId, setLoanReturnId] = useState('');

  useEffect(() => {
    if (token) {
      localStorage.setItem('biblioteca_token', token);
      loadData();
    } else {
      localStorage.removeItem('biblioteca_token');
    }
  }, [token]);

  const showAlert = (message) => {
    setAlert(message);
    setTimeout(() => setAlert(''), 4000);
  };

  const loadData = async () => {
    setLoading(true);
    try {
      await Promise.all([fetchAuthors(), fetchBooks(), fetchLoans()]);
    } finally {
      setLoading(false);
    }
  };

  // ✅ LOGIN FIXED
  const handleLogin = async (credentials) => {
    try {
      const data = await apiRequest(
         '/auth/login',
        {
          method: 'POST',
          body: credentials
        },
        ''
      );

      setToken(data.accessToken);
      showAlert('Login successful');
    } catch (error) {
      showAlert('Login failed. Check username/password.');
    }
  };

  const fetchAuthors = async () => {
    try {
      const data = await apiRequest(
        '/admin/authors',
        { method: 'GET' },
        token
      );
      setAuthors(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error(err);
    }
  };

  const fetchBooks = async () => {
    try {
      const data = await apiRequest(
        '/admin/books',
        { method: 'GET' },
        token
      );
      setBooks(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error(err);
    }
  };

  const fetchLoans = async () => {
    try {
      const data = await apiRequest(
        '/loans',
        { method: 'GET' },
        token
      );
      setLoans(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error(err);
    }
  };

  const handleCreateAuthor = async (data) => {
    try {
      await apiRequest('/admin/authors', {
        method: 'POST',
        body: data
      }, token);

      setAuthorForm({ name: '', biography: '' });
      await fetchAuthors();
      showAlert('Author created successfully');
    } catch (err) {
      showAlert('Error creating author');
    }
  };

  const handleCreateBook = async (data) => {
    try {
      await apiRequest('/admin/books', {
        method: 'POST',
        body: data
      }, token);

      setBookForm({
        title: '',
        isbn: '',
        summary: '',
        price: '',
        authorId: ''
      });

      await fetchBooks();
      showAlert('Book created successfully');
    } catch (err) {
      showAlert('Error creating book');
    }
  };

  const handleAdjustInventory = async (data) => {
    try {
      await apiRequest('/admin/inventory', {
        method: 'POST',
        body: data
      }, token);

      setInventoryForm({
        bookId: '',
        branchId: '',
        quantity: ''
      });

      showAlert('Inventory updated');
    } catch (err) {
      showAlert('Error updating inventory');
    }
  };

  const handleReturnLoan = async (data) => {
    try {
      await apiRequest('/loans/return', {
        method: 'POST',
        body: data
      }, token);

      setLoanReturnId('');
      await fetchLoans();
      showAlert('Loan returned successfully');
    } catch (err) {
      showAlert('Error returning loan');
    }
  };

  const logout = () => setToken('');

  return (
    <div className="min-vh-100 bg-light">
      <nav className="navbar navbar-expand-lg navbar-dark bg-primary mb-4">
        <div className="container-fluid">
          <a className="navbar-brand" href="#">Library App</a>
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarMain"
            aria-controls="navbarMain"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon" />
          </button>

          <div className="collapse navbar-collapse" id="navbarMain">
            <SectionNav activeView={view} onSelect={setView} />

            <div className="d-flex">
              {token ? (
                <button className="btn btn-outline-light btn-sm" onClick={logout}>
                  Logout
                </button>
              ) : null}
            </div>
          </div>
        </div>
      </nav>

      <div className="container pb-5">
        <AlertMessage message={alert} />

        {!token ? (
          <div className="row align-items-center">
            <div className="col-lg-6 d-none d-lg-block">
              <div className="p-5 rounded-4 bg-white shadow-sm">
                <h1 className="display-6">Bem-vindo à Biblioteca</h1>
                <p className="lead text-muted">Gerencie autores, livros, estoques e empréstimos de forma simples e rápida.</p>
                <ul>
                  <li>Crie autores e livros</li>
                  <li>Ajuste estoques por filial</li>
                  <li>Visualize relatórios no dashboard</li>
                </ul>
              </div>
            </div>

            <div className="col-12 col-lg-6">
              <LoginForm onSubmit={handleLogin} />
            </div>
          </div>
        ) : (
          <>
            {loading && (
              <div className="alert alert-secondary">
                Loading...
              </div>
            )}

            {view === 'dashboard' && (
              <Dashboard token={token} />
            )}

            {view === 'authors' && (
              <div className="row">
                <div className="col-lg-6">
                  <AuthorForm
                    value={authorForm}
                    onChange={setAuthorForm}
                    onSubmit={handleCreateAuthor}
                  />
                </div>

                <div className="col-lg-6">
                  <ul className="list-group">
                    {authors.map((a) => (
                      <li key={a.id} className="list-group-item">
                        <strong>{a.name}</strong>
                        <div>{a.biography || 'No bio'}</div>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )}

            {view === 'books' && (
              <div className="row">
                <div className="col-lg-6">
                  <BookForm
                    value={bookForm}
                    authors={authors}
                    onChange={setBookForm}
                    onSubmit={handleCreateBook}
                  />
                </div>

                <div className="col-lg-6">
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Title</th>
                        <th>ISBN</th>
                        <th>Author</th>
                      </tr>
                    </thead>
                    <tbody>
                      {books.map((b) => (
                        <tr key={b.id}>
                          <td>{b.title}</td>
                          <td>{b.isbn}</td>
                          <td>{b.authorName}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {view === 'inventory' && (
              <InventoryForm
                value={inventoryForm}
                onChange={setInventoryForm}
                onSubmit={handleAdjustInventory}
              />
            )}

            {view === 'loans' && (
              <div className="row gy-4">
                <div className="col-12 col-lg-7">
                  <div className="card shadow-sm">
                    <div className="card-body">
                      <h5 className="card-title">Empréstimos</h5>
                      <table className="table">
                        <thead>
                          <tr>
                            <th>ID</th>
                            <th>Borrower</th>
                            <th>Status</th>
                            <th>Loan Date</th>
                          </tr>
                        </thead>
                        <tbody>
                          {loans.map((l) => (
                            <tr key={l.id}>
                              <td>{l.id}</td>
                              <td>{l.borrowerId}</td>
                              <td>{l.status}</td>
                              <td>{l.loanDate ? new Date(l.loanDate).toLocaleString() : '—'}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>

                <div className="col-12 col-lg-5">
                  <div className="d-flex flex-column gap-3">
                    <LoanForm
                      value={{ borrowerId: '', branchId: '', loanDays: 7, paid: false, items: [] }}
                      onChange={() => {}}
                      onSubmit={async (payload) => {
                        try {
                          await apiRequest('/loans', { method: 'POST', body: payload }, token);
                          await fetchLoans();
                          showAlert('Loan created successfully');
                        } catch (err) {
                          showAlert('Error creating loan');
                        }
                      }}
                    />

                    <LoanReturnForm
                      value={loanReturnId}
                      onChange={setLoanReturnId}
                      onSubmit={handleReturnLoan}
                    />
                  </div>
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}

export default App;