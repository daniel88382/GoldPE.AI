/**
 * Blynk Cloud Integration Service
 * Controls IoT devices via Blynk cloud API
 */

const BLYNK_TOKEN = "x4WDu7lS_7JfNHZIplgf3-xfg09YzKQm";
const BLYNK_BASE_URL = "https://blynk.cloud/external/api/update";

/**
 * Update Blynk virtual pin
 */
async function updatePin(pin, value) {
  try {
    const url = `${BLYNK_BASE_URL}?token=${BLYNK_TOKEN}&V${pin}=${value}`;
    await fetch(url);
  } catch (error) {
    console.error(`Error updating pin V${pin}:`, error);
  }
}

/**
 * Pick Jewel - Activates V10 pin for 3 seconds
 */
export function pickJewel() {
  updatePin(10, 1);

  setTimeout(() => {
    updatePin(10, 0);
  }, 3000);
}

/**
 * TARE - Activates V12 pin for 3 seconds
 */
export function tare() {
  updatePin(12, 1);

  setTimeout(() => {
    updatePin(12, 0);
  }, 3000);
}

/**
 * Timer - Activates V13 pin for 3 seconds
 */
export function timer() {
  updatePin(13, 1);

  setTimeout(() => {
    updatePin(13, 0);
  }, 3000);
}
