import { useState } from 'react'
import Form from './Form'
import Modal from './Modal'
import useFetch from '../hooks/useFetch'
import useNotice from '../hooks/useNotice'

export default function ResourcePage({ config }) {
  const { title, path, columns, fields, labels, rowKey, save, remove, confirmText } = config
  const { data, loading, error, reload } = useFetch(path)
  const [query, setQuery] = useState('')
  const [row, setRow] = useState(null)
  const [open, setOpen] = useState(false)
  const [notice, notify] = useNotice()

  const rows = data.filter((item) =>
    Object.values(item).join(' ').toLowerCase().includes(query.toLowerCase())
  )

  const openForm = (item = null) => {
    setRow(item)
    setOpen(true)
  }

  const submit = async (values) => {
    await save(values, row)
    setOpen(false)
    reload()
    notify('success', row ? 'Modification enregistrée.' : 'Enregistrement effectué.')
  }

  const destroy = async (item) => {
    if (!window.confirm(confirmText(item))) return
    try {
      await remove(item)
      reload()
      notify('success', 'Suppression effectuée.')
    } catch (err) {
      notify('error', err.message)
    }
  }

  return (
    <>
      <header className="page-header">
        <h2>{title}</h2>
        <div className="tools">
          <input
            type="search"
            placeholder="Rechercher"
            aria-label="Rechercher"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <button className="primary" onClick={() => openForm()}>{labels.add}</button>
        </div>
      </header>

      {notice && <p className={`notice ${notice.type}`} role="status">{notice.text}</p>}
      {error && <p className="notice error">{error}</p>}

      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              {columns.map((column) => (
                <th key={column.label}>{column.label}</th>
              ))}
              <th />
            </tr>
          </thead>
          <tbody>
            {rows.map((item) => (
              <tr key={rowKey(item)}>
                {columns.map((column) => (
                  <td key={column.label}>{column.render ? column.render(item) : item[column.name]}</td>
                ))}
                <td className="actions">
                  <button className="link" onClick={() => openForm(item)}>Modifier</button>
                  <button className="link danger" onClick={() => destroy(item)}>Supprimer</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {loading && data.length === 0 && <p className="empty">Chargement…</p>}
        {!loading && !error && rows.length === 0 && <p className="empty">Aucun résultat.</p>}
      </div>

      {open && (
        <Modal title={row ? labels.edit : labels.add} onClose={() => setOpen(false)}>
          <Form fields={fields} row={row} onSubmit={submit} onCancel={() => setOpen(false)} />
        </Modal>
      )}
    </>
  )
}
