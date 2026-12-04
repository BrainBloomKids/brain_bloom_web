const variantMap = {
  green: "bg-mint-900 dark:bg-mint-800 hover:bg-mint-700 dark:hover:bg-mint-700 active:bg-mint-700 text-white",
  purple: "bg-purple hover:bg-purple-400 active:bg-purple-400 text-white",
};

const Button = ({ label, href, onClick, type = "button", variant = "green", fullWidth = true }) => {
  const className = `${variantMap[variant]} ${fullWidth ? "w-full" : ""} block mx-auto px-6 py-3 rounded max-w-2xl font-semibold text-center shadow-[4px_4px_0px_rgba(0,0,0,0.2)] hover:scale-105 hover:-translate-y-1 hover:shadow-[4px_6px_0px_rgba(0,0,0,0.2)] active:scale-100 active:translate-y-0 active:shadow-[2px_2px_0px_rgba(0,0,0,0.2)] transition-all duration-150`;

  if (href) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
        {label}
      </a>
    );
  }

  return (
    <button type={type} onClick={onClick} className={className}>
      {label}
    </button>
  );
};

export default Button;
