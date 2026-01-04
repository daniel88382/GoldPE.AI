import { pickJewel, tare, timer } from "../services/blynk";
import controlImage from "../assets/images/Control.jpeg";
import "./Control.css";

function Control() {
  const handlePickJewel = () => {
    pickJewel();
    alert("Pick Jewel Triggered");
  };

  const handleTare = () => {
    tare();
    alert("TARE Triggered");
  };

  const handleTimer = () => {
    timer();
    alert("Timer Triggered");
  };

  return (
    <div
      className="page-bg"
      style={{ backgroundImage: `url(${controlImage})` }}
    >
      <button className="btn" id="pickBtn" onClick={handlePickJewel}>
        Pick Jewel
      </button>
      <button className="btn" id="tareBtn" onClick={handleTare}>
        TARE
      </button>
      <button className="btn" id="timerBtn" onClick={handleTimer}>
        Timer
      </button>
    </div>
  );
}

export default Control;
