// Sends the email through Resend's web API.
// (Gmail's normal email ports are blocked on Render's free plan.)
const sendEmail = async ({ subject, text, replyTo }) => {
  const key = process.env.RESEND_API_KEY;
  const to = process.env.EMAIL_TO;

  if (!key || !to) {
    console.log("Email skipped: RESEND_API_KEY or EMAIL_TO is missing");
    return;
  }

  // Give up after 10 seconds so nothing hangs
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 10000);

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${key}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: "Portfolio <onboarding@resend.dev>",
        to: [to],
        reply_to: replyTo,
        subject,
        text,
      }),
      signal: controller.signal,
    });

    if (!res.ok) {
      throw new Error(`Resend ${res.status}: ${await res.text()}`);
    }
  } finally {
    clearTimeout(timer);
  }
};

export default sendEmail;