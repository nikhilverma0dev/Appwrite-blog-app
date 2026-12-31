import { useId } from "react";

const Input = ({ ref, type = "text", label, className = "", ...props }) => {
  const id = useId();

  return (
    <div className="w-full mb-4">
      <label htmlFor={id} className="inline-block mb-1 pl-1">
        {label} :
      </label>
      <input
        ref={ref}
        className={`px-3 py-2 rounded-lg bg-white text-black outline-none focus:bg-gray-50 duration-200 border border-gray-200 w-full ${className}`}
        type={type}
        id={id}
        {...props}
      />
    </div>
  );
};

export default Input;
