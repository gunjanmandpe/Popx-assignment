export default function InputField({ label, placeholder, type = "text", value, onChange, name }) {
  return (
    <div className="input-group">
      <label className="input-label" htmlFor={name}>{label}</label>
      <input
        id={name}
        name={name}
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        className="input-field"
        required
      />
    </div>
  );
}