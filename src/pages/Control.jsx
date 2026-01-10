import {
    PICK_JEWEL,
    HOME,
    HOME_Z,
    PACK_ARM,
    HALT,
    THERMAL,
    LED_ON,
    LED_OFF,
    XRF_MEASURE,
    R2ON,
    R3ON
} from "../services/blynk";


import controlImage from "../assets/images/Control.jpeg";
import "./Control.css";

function Control() {

    const trigger = (action, message) => {
        action();
        alert(message);
    };

    return (
        <div
            className="page-bg"
            style={{ backgroundImage: `url(${controlImage})` }}
        >

            <button
                className="btn"
                id="LED_OFFBtn"
                onClick={() => trigger(LED_OFF, "LED OFF")}
            >
                LED OFF
            </button>

            <button
                className="btn"
                id="LED_ONBtn"
                onClick={() => trigger(LED_ON, "LED ON")}
            >
                LED ON
            </button>

            <button
                className="btn"
                id="HOMEBtn"
                onClick={() => trigger(HOME, "HOME")}
            >
                HOME
            </button>

            <button
                className="btn"
                id="HOME_ZBtn"
                onClick={() => trigger(HOME_Z, "HOME Z")}
            >
                HOME Z
            </button>

            <button
                className="btn"
                id="pickBtn"
                onClick={() => trigger(PICK_JEWEL, "PICK JEWEL")}
            >
                PICK JEWEL
            </button>

            <button
                className="btn"
                id="packArmBtn"
                onClick={() => trigger(PACK_ARM, "PACK ARM")}
            >
                PACK ARM
            </button>

            <button
                className="btn"
                id="haltBtn"
                onClick={() => trigger(HALT, "HALT")}
            >
                HALT
            </button>

            <button
                className="btn"
                id="thermalBtn"
                onClick={() => trigger(THERMAL, "THERMAL")}
            >
                THERMAL
            </button>

            <button
                className="btn"
                id="xrfBtn"
                onClick={() => trigger(XRF_MEASURE, "XRF")}
            >
                XRF
            </button>

            <button
                className="btn"
                id="r2onBtn"
                onClick={() => trigger(R2ON, "R2 ON")}
            >
                R2 ON
            </button>

            <button
                className="btn"
                id="r3onBtn"
                onClick={() => trigger(R3ON, "R3 ON")}
            >
                R3 ON
            </button>


        </div>
    );
}

export default Control;
