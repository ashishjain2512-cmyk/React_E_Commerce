import "./BasicInput.css";


const BasicInput = ({
  name,
  id,
  value = "",
  placeholder = "",
  type = "text",
  onChangeFunc = null,
}) => {
  return (
    <div className="basic-input-wrapper mb-3">

        <label htmlFor={id} className="form-label fw-semi-bold">
          {name}
        </label>
      <input
        name={name}
        id={id}
        value={value}
        placeholder={placeholder}
        type={type}
        onChange={onChangeFunc}
      />
    </div>
  );
};

export default BasicInput;