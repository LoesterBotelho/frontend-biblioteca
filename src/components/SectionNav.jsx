const sections = [
  { id: 'dashboard', label: 'Dashboard' },
  { id: 'authors', label: 'Autores' },
  { id: 'books', label: 'Livros' },
  { id: 'inventory', label: 'Estoque' },
  { id: 'loans', label: 'Empréstimos' }
];

export default function SectionNav({ activeView, onSelect }) {
  return (
    <ul className="navbar-nav me-auto mb-2 mb-lg-0">
      {sections.map((section) => (
        <li key={section.id} className="nav-item">
          <a
            href="#"
            className={`nav-link ${activeView === section.id ? 'active' : ''}`}
            onClick={(e) => {
              e.preventDefault();
              onSelect(section.id);
            }}
          >
            {section.label}
          </a>
        </li>
      ))}
    </ul>
  );
}
