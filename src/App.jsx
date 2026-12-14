import { useState } from 'react'
import Login from './components/Login'
import Sidebar from './components/Sidebar'
import ResourcePage from './components/ResourcePage'
import { patients, consultations, prescriptions, utilisateurs } from './resources'

const pages = {
  patients,
  consultations,
  prescriptions,
  utilisateurs
}

const access = {
  Administrateur: ['patients', 'consultations', 'prescriptions', 'utilisateurs'],
  Medecin: ['patients', 'consultations', 'prescriptions'],
  Secretaire: ['patients', 'consultations']
}

export default function App() {
  const [user, setUser] = useState(() => JSON.parse(sessionStorage.getItem('user')))
  const [current, setCurrent] = useState('patients')

  const login = (utilisateur) => {
    sessionStorage.setItem('user', JSON.stringify(utilisateur))
    setUser(utilisateur)
  }

  const logout = () => {
    sessionStorage.removeItem('user')
    setUser(null)
    setCurrent('patients')
  }

  if (!user) return <Login onLogin={login} />

  const menu = (access[user.role] ?? []).map((id) => ({ id, label: pages[id].title }))

  return (
    <div className="layout">
      <Sidebar user={user} menu={menu} current={current} onSelect={setCurrent} onLogout={logout} />
      <main key={current}>
        <ResourcePage config={pages[current]} />
      </main>
    </div>
  )
}
