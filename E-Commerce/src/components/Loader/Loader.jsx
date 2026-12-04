import { ThreeCircles } from "react-loader-spinner";
import "./Loader.css";

export default function Loader() {
  return (
    <div className="loader-container">
      <ThreeCircles
        visible={true}
        height="100"
        width="100"
        color="#198754"
        ariaLabel="three-circles-loading"
      />
      <h5>Loading Products...</h5>
      <p>Please wait a moment</p>
    </div>
  );
}
