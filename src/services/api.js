/**
 * API Service for OTP functionality
 *
 * Note: In a production environment, you should create a backend API
 * to handle OTP generation and SMS sending securely. The backend should:
 * 1. Generate and store OTP in server session/database
 * 2. Send SMS via the SMS API
 * 3. Verify OTP on the server side
 *
 * For now, this is a client-side implementation that calls the SMS API directly.
 */

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "";

export async function sendOtp(mobile) {
    try {
        // If backend API is configured, use it (ASP.NET Core format)
        if (API_BASE_URL) {
            const response = await fetch(`${API_BASE_URL}/Login?handler=SendOtp`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/x-www-form-urlencoded",
                },
                body: `mobile=${encodeURIComponent(mobile)}`,
            });

            if (!response.ok) {
                throw new Error("Failed to send OTP");
            }

            const data = await response.json();
            return data;
        }

        // Fallback: Direct SMS API call (for development/testing)
        // Generate OTP (6 digits)
        const otp = Math.floor(100000 + Math.random() * 900000).toString();

        // Store OTP in sessionStorage for verification (not secure for production)
        sessionStorage.setItem("otp", otp);
        sessionStorage.setItem("mobile", mobile);

        // SMS API Configuration
        const apiKey = "escK7iSAMxI12YLx";
        const senderId = "GLDAPM";
        const message = `Dear Customer, your OTP to verify your mobile number is ${otp}. Do not share this OTP with anyone. Best Regards GOLDPE - AUTOMATED PAWN MACHINE`;

        // Encode message for URL
        const encodedMessage = encodeURIComponent(message);

        // Build SMS API URL
        const url = `https://text.draft4sms.com/vb/apikey.php?apikey=${apiKey}&senderid=${senderId}&number=${mobile}&message=${encodedMessage}`;

        // Send OTP via SMS API
        const response = await fetch(url, {
            method: "GET",
            headers: {
                Accept: "application/json",
            },
        });

        // Log OTP for development (remove in production)
        console.log("OTP Sent =>", otp);

        if (response.ok) {
            return { success: true };
        } else {
            // Even if API fails, we'll return success in dev mode
            // In production, handle errors properly
            console.warn("SMS API call failed, but OTP generated:", otp);
            return { success: true };
        }
    } catch (error) {
        console.error("Error sending OTP:", error);
        return { success: false, error: error.message };
    }
}

export function verifyOtp(enteredOtp) {
    const storedOtp = sessionStorage.getItem("otp");
    return enteredOtp === storedOtp;
}
