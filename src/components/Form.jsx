import { useState } from 'react'
import LookupSelect from './LookupSelect'
import { today } from '../utils'

const initialValues = (fields, row) =>
  Object.fromEntries(
    fields.map(({ name, type }) => {
      const value = row ? row[name] ?? '' : ''
      if (type === 'date') return [name, value ? String(value).slice(0, 10) : today()]
      return [name, value]
    })
  )

const toPayload = (fields, values) =>
  Object.fromEntries(
    fields.map(({ name, numeric }) => [name, numeric && values[name] !== '' ? Number(values[name]) : values[name]])
  )

function Input({ field, ...props }) {
  const { type = 'text', options, step } = field

  if (type === 'select') {
    return (
      <select {...props}>
        <option value="">Choisir…</option>
        {options.map((option) => (
          <option key={option}>{option}</option>
        ))}
      </select>
    )
  }

  if (type === 'textarea') return <textarea rows="4" {...props} />
  if (type === 'lookup') return <LookupSelect field={field} {...props} />

  return <input type={type} step={step} {...props} />
}

export default function Form({ fields, row, onSubmit, onCancel }) {
  const [values, setValues] = useState(() => initialValues(fields, row))
  const [error, setError] = useState('')
  const [saving, setSaving] = useState(false)

  const change = (e) => setValues({ ...values, [e.target.name]: e.target.value })

  const submit = async (e) => {
    e.preventDefault()
    setSaving(true)
    try {
      await onSubmit(toPayload(fields, values))
    } catch (err) {
      setError(err.message)
      setSaving(false)
    }
  }

  return (
    <form onSubmit={submit}>
      <div className="fields">
        {fields.map((field, index) => (
          <label key={field.name} className={field.wide ? 'wide' : ''}>
            <span>{field.label}</span>
            <Input
              field={field}
              name={field.name}
              value={values[field.name]}
              onChange={change}
              required={field.required && !(row && field.optionalOnEdit)}
              disabled={Boolean(row) && field.locked}
              placeholder={row && field.optionalOnEdit ? 'Laisser vide pour ne pas changer' : undefined}
              autoFocus={index === 0}
            />
          </label>
        ))}
      </div>
      {error && <p className="notice error">{error}</p>}
      <footer>
        <button type="button" className="ghost" onClick={onCancel}>Annuler</button>
        <button type="submit" className="primary" disabled={saving}>Enregistrer</button>
      </footer>
    </form>
  )
}
