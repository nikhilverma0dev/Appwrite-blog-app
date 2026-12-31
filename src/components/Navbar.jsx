import { Link } from "react-router-dom";
import useAuth from "../hooks/useAuth";
import Button from "./Button";
import Logo from "./Logo";

const Navbar = () => {
  const { userStatus, logout } = useAuth();

  const navItems = [
    {
      name: "Home",
      path: "/",
      active: true,
    },
    {
      name: "All Posts",
      path: "/all-posts",
      active: true,
    },
    {
      name: "Add Post",
      path: "/add-post",
      active: true,
    },
    {
      name: "Login",
      path: "/login",
      active: !userStatus,
    },
    {
      name: "Signup",
      path: "/signup",
      active: !userStatus,
    },
  ];

  return (
    <nav className="w-full px-15 py-4 bg-gray-400 flex justify-between">
      <Logo fontSize="text-2xl" />

      <ul className="flex items-center gap-6">
        {navItems.map(
          (item) =>
            item.active && (
              <Link key={item.name} to={item.path}>
                <li className="cursor-pointer px-4 py-1.5 transition-all duration-300 ease-in-out hover:bg-blue-300 text-black rounded-lg">
                  {item.name}
                </li>
              </Link>
            ),
        )}

        {userStatus && <Button onClick={() => logout()}>Logout</Button>}
      </ul>
    </nav>
  );
};

export default Navbar;
