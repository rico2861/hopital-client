export default function Sidebar({ user, menu, current, onSelect, onLogout }) {
  return (
    <aside className="sidebar">
      <h1>Gestion Hôpital</h1>
      <nav>
        {menu.map(({ id, label }) => (
          <button key={id} className={id === current ? 'active' : ''} onClick={() => onSelect(id)}>
            {label}
          </button>
        ))}
      </nav>
      <div className="session">
        <strong>{user.nomUtilisateur}</strong>
        <span>{user.role}</span>
        <button onClick={onLogout}>Se déconnecter</button>
      </div>
    </aside>
  )
}
