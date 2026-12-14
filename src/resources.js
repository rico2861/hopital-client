import { api } from './services/api'
import { formatDate } from './utils'

const restResource = (path, key) => ({
  path,
  rowKey: (row) => row[key],
  save: (values, row) => (row ? api.put(`${path}/${row[key]}`, values) : api.post(path, values)),
  remove: (row) => api.remove(`${path}/${row[key]}`)
})

const fullName = (row) => `${row.Nom} ${row.Prenom}`

export const patients = {
  ...restResource('/patients', 'Id_Patient'),
  title: 'Patients',
  labels: { add: 'Nouveau patient', edit: 'Modifier le patient' },
  confirmText: (row) => `Supprimer le patient ${fullName(row)} ?`,
  columns: [
    { label: 'Nom', name: 'Nom' },
    { label: 'Prénom', name: 'Prenom' },
    { label: 'Sexe', name: 'Sexe' },
    { label: 'Téléphone', name: 'Tel' },
    { label: 'Adresse', name: 'Adresse' },
    { label: 'Enregistré le', render: (row) => formatDate(row.Date_enregistrement) }
  ],
  fields: [
    { name: 'Nom', label: 'Nom', required: true },
    { name: 'Prenom', label: 'Prénom', required: true },
    { name: 'Sexe', label: 'Sexe', type: 'select', options: ['Masculin', 'Feminin'], required: true },
    { name: 'Tel', label: 'Téléphone', type: 'tel' },
    { name: 'Adresse', label: 'Adresse', wide: true },
    { name: 'Email', label: 'Email', type: 'email' },
    { name: 'Date_enregistrement', label: 'Date d’enregistrement', type: 'date', required: true }
  ]
}

export const consultations = {
  ...restResource('/consultations', 'no_Consultation'),
  title: 'Consultations',
  labels: { add: 'Nouvelle consultation', edit: 'Modifier la consultation' },
  confirmText: (row) => `Supprimer la consultation n° ${row.no_Consultation} de ${fullName(row)} ?`,
  columns: [
    { label: 'N°', name: 'no_Consultation' },
    { label: 'Date', render: (row) => formatDate(row.Date_Consultation) },
    { label: 'Patient', render: fullName },
    { label: 'Médecin', name: 'Nom_Prenom_medecin' },
    { label: 'Diagnostic', name: 'Diagnostique' }
  ],
  fields: [
    {
      name: 'Id_Patient',
      label: 'Patient',
      type: 'lookup',
      source: '/patients',
      optionValue: 'Id_Patient',
      optionLabel: fullName,
      numeric: true,
      required: true,
      wide: true
    },
    { name: 'Date_Consultation', label: 'Date', type: 'date', required: true },
    { name: 'Nom_Prenom_medecin', label: 'Médecin', required: true },
    { name: 'Telephone', label: 'Téléphone du médecin', type: 'tel', required: true },
    { name: 'Poids', label: 'Poids (kg)', type: 'number', step: 'any', numeric: true },
    { name: 'Taille_cm', label: 'Taille (cm)', type: 'number', step: 'any', numeric: true },
    { name: 'Diagnostique', label: 'Diagnostic', type: 'textarea', wide: true }
  ]
}

export const prescriptions = {
  path: '/prescriptions',
  rowKey: (row) => `${row.no_consultation}-${row.prescription}`,
  save: (values, row) =>
    row
      ? api.put('/prescriptions', { ...values, ancienne_prescription: row.prescription })
      : api.post('/prescriptions', values),
  remove: (row) =>
    api.remove('/prescriptions', { no_consultation: row.no_consultation, prescription: row.prescription }),
  title: 'Prescriptions',
  labels: { add: 'Nouvelle prescription', edit: 'Modifier la prescription' },
  confirmText: (row) => `Supprimer cette prescription de la consultation n° ${row.no_consultation} ?`,
  columns: [
    { label: 'Consultation', name: 'no_consultation' },
    { label: 'Date', render: (row) => formatDate(row.Date_Consultation) },
    { label: 'Patient', render: fullName },
    { label: 'Médecin', name: 'Nom_Prenom_medecin' },
    { label: 'Prescription', name: 'prescription' }
  ],
  fields: [
    {
      name: 'no_consultation',
      label: 'Consultation',
      type: 'lookup',
      source: '/consultations',
      optionValue: 'no_Consultation',
      optionLabel: (row) => `n° ${row.no_Consultation} – ${fullName(row)} (${formatDate(row.Date_Consultation)})`,
      numeric: true,
      required: true,
      locked: true,
      wide: true
    },
    { name: 'prescription', label: 'Prescription', type: 'textarea', required: true, wide: true }
  ]
}

export const utilisateurs = {
  ...restResource('/utilisateurs', 'Id_Utilisateur'),
  title: 'Utilisateurs',
  labels: { add: 'Nouvel utilisateur', edit: 'Modifier l’utilisateur' },
  confirmText: (row) => `Supprimer l’utilisateur ${row.nomUtilisateur} ?`,
  columns: [
    { label: 'Nom d’utilisateur', name: 'nomUtilisateur' },
    { label: 'Rôle', name: 'role' }
  ],
  fields: [
    { name: 'nomUtilisateur', label: 'Nom d’utilisateur', required: true },
    { name: 'motPasse', label: 'Mot de passe', type: 'password', required: true, optionalOnEdit: true },
    { name: 'role', label: 'Rôle', type: 'select', options: ['Administrateur', 'Medecin', 'Secretaire'], required: true }
  ]
}
