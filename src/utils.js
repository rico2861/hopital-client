export const today = () => new Date().toLocaleDateString('en-CA')

export const formatDate = (value) =>
  value ? String(value).slice(0, 10).split('-').reverse().join('/') : ''
