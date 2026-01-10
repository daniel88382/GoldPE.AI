/**
 * Blynk Cloud Integration Service
 */

const BLYNK_TOKEN = "x4WDu7lS_7JfNHZIplgf3-xfg09YzKQm";
const BLYNK_BASE_URL = "https://blynk.cloud/external/api/update";

async function updatePin(pin, value) {
    try {
        const url = `${BLYNK_BASE_URL}?token=${BLYNK_TOKEN}&V${pin}=${value}`;
        await fetch(url);
    } catch (err) {
        console.error(`Error updating V${pin}`, err);
    }
}

function pulse(pin, time = 3000) {
    updatePin(pin, 1);
    setTimeout(() => updatePin(pin, 0), time);
}

// ===== BUTTON FUNCTIONS =====
export const HOME_Z = () => pulse(1);
export const HOME = () => pulse(2);
export const PICK_JEWEL = () => pulse(4);
export const PACK_ARM = () => pulse(7);   // ✅ FIXED
export const HALT = () => pulse(5);
export const THERMAL = () => pulse(8);
export const LED_ON = () => pulse(3);
export const LED_OFF = () => pulse(6);
export const XRF_MEASURE = () => pulse(9);
export const R2ON = () => pulse(12);
export const R3ON = () => pulse(13);
