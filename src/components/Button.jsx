const Button = ({ type = "button", className, children, ...props }) => {
  return (
    <button
      type={type}
      className={`px-4 py-2 bg-blue-500 text-white rounded-lg font-medium cursor-pointer text-sm ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};

export default Button;
