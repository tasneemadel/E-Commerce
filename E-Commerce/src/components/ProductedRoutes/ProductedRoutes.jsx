import { useContext } from "react";
import { Navigate } from "react-router-dom";
import { userContext } from "../../context/userContext";

export default function ProductedRoutes(props) {
  let { isLogin } = useContext(userContext);

  if (isLogin !== null) {
    return props.children;
  } else {
    return <Navigate to={"/login"} />;
  }
}
