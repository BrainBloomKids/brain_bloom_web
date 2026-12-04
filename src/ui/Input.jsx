const Input = ({ type = "text", name, placeholder, required = false }) => {
  return (
    <input
      type={type}
      name={name}
      placeholder={placeholder}
      required={required}
      className="border border-gray-300 p-3 rounded text-black w-full outline-none shadow-[4px_4px_0px_rgba(0,0,0,0.2)] hover:border-mint-700 hover:scale-[1.02] focus:border-mint-900 focus:ring-4 focus:ring-mint-900/40 focus:shadow-none dark:bg-gray-700 dark:border-gray-600 dark:text-white dark:hover:border-mint-600 dark:focus:border-mint-400 dark:focus:ring-mint-400/40 transition-all duration-150"
    />
  );
};

export default Input;
