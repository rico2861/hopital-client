import { useState } from 'react'
import { api } from '../services/api'

export default function Login({ onLogin }) {
  const [form, setForm] = useState({ nomUtilisateur: '', motPasse: '' })
  const [error, setError] = useState('')

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const submit = async (e) => {
    e.preventDefault()
    try {
      const { utilisateur } = await api.post('/utilisateurs/login', form)
      onLogin(utilisateur)
    } catch (err) {
      setError(err.message)
    }
  }

  return (
    <div className="login">
      <section className="login-intro">
        <h1>Gestion Hôpital</h1>
        <p>Patients, consultations et prescriptions au même endroit.</p>
      </section>
      <form className="login-form" onSubmit={submit}>
        <h2>Connexion</h2>
        <label>
          <span>Nom d’utilisateur</span>
          <input name="nomUtilisateur" value={form.nomUtilisateur} onChange={change} autoFocus required />
        </label>
        <label>
          <span>Mot de passe</span>
          <input type="password" name="motPasse" value={form.motPasse} onChange={change} required />
        </label>
        {error && <p className="notice error">{error}</p>}
        <button type="submit" className="primary">Se connecter</button>
      </form>
    </div>
  )
}
