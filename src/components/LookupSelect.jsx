import useFetch from '../hooks/useFetch'

export default function LookupSelect({ field, ...props }) {
  const { data } = useFetch(field.source)

  return (
    <select {...props}>
      <option value="">Choisir…</option>
      {data.map((item) => (
        <option key={item[field.optionValue]} value={item[field.optionValue]}>
          {field.optionLabel(item)}
        </option>
      ))}
    </select>
  )
}
