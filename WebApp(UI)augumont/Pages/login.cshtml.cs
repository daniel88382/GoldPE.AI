using System.Net;
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Mvc.RazorPages;

[IgnoreAntiforgeryToken]
public class LoginModel : PageModel
{
    public async Task<IActionResult> OnPostSendOtp(string mobile)
    {
        try
        {
            // Generate OTP
            string otp = new Random().Next(100000, 999999).ToString();

            // Save OTP in session
            HttpContext.Session.SetString("OTP", otp);

            // SMS Message
            string message =
                $"Dear Customer, your OTP to verify your mobile number is {otp}. " +
                $"Do not share this OTP with anyone. Best Regards GOLDPE - AUTOMATED PAWN MACHINE";

            string apiKey = "escK7iSAMxI12YLx";
            string senderId = "GLDAPM";

            string encodedMessage = WebUtility.UrlEncode(message);

            string url =
                $"https://text.draft4sms.com/vb/apikey.php" +
                $"?apikey={apiKey}" +
                $"&senderid={senderId}" +
                $"&number={mobile}" +
                $"&message={encodedMessage}";

            using (var client = new HttpClient())
            {
                ServicePointManager.SecurityProtocol = SecurityProtocolType.Tls12;
                await client.GetStringAsync(url);
            }

            Console.WriteLine("OTP Sent => " + otp);

            return new JsonResult(new { success = true });
        }
        catch (Exception ex)
        {
            return new JsonResult(new { success = false, error = ex.Message });
        }
    }
}
