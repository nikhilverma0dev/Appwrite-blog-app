import { Link } from "react-router-dom";

const Logo = ({ fontSize = "text-4xl", className }) => {
  return (
    <Link to={"/"}>
      <h1 className={`text-black font-bold ${fontSize} ${className}`}>
        BlogApp
      </h1>
    </Link>
  );
};

export default Logo;
