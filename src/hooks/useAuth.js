import { useDispatch, useSelector } from "react-redux";
import {
  logIn as reduxLogin,
  logOut as reduxLogout,
} from "../features/auth/authSlice";

function useAuth() {
  const user = useSelector((state) => state.auth.userData);
  const userStatus = useSelector((state) => state.auth.status);

  const dispatch = useDispatch();

  function login(userData) {
    dispatch(reduxLogin(userData));
  }

  function logout() {
    dispatch(reduxLogout());
  }

  return {
    user,
    userStatus,
    login,
    logout,
  };
}

export default useAuth;
