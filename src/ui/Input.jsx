const Input = ({ type = "text", name, placeholder, required = false }) => {
  return (
    <input
      type={type}
      name={name}
      placeholder={placeholder}
      required={required}
      className="border p-3 rounded text-black w-full"
    />
  );
};

export default Input;
