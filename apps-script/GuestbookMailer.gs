const RECIPIENT_EMAILS = [
  "river.shibajam@gmail.com",
  "amelia123momo123@gmail.com"
];

function doPost(e) {
  const lock = LockService.getScriptLock();
  if (!lock.tryLock(5000)) {
    return jsonResult(false, "Too many submissions.");
  }

  try {
    const payload = JSON.parse(e.postData.contents);
    const displayName = String(payload.displayName || "").trim();
    const email = String(payload.email || "").trim();
    const message = String(payload.message || "").trim();

    if (displayName.length < 1 || displayName.length > 30) {
      return jsonResult(false, "Invalid name.");
    }
    if (message.length < 1 || message.length > 500) {
      return jsonResult(false, "Invalid message.");
    }
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return jsonResult(false, "Invalid email.");
    }

    const submittedAt = new Date();
    const subject = "Wedding Guestbook - New Blessing";
    const body =
      "Wedding Guestbook Submission\n\n" +
      "Name/Nickname: " + displayName + "\n" +
      "Email: " + (email || "(not provided)") + "\n" +
      "Submitted: " + submittedAt.toISOString() + "\n\n" +
      "Message:\n" + message;

    RECIPIENT_EMAILS.forEach((recipient) => {
      MailApp.sendEmail(recipient, subject, body);
    });
    return jsonResult(true, "Sent.");
  } catch (error) {
    return jsonResult(false, error && error.message ? error.message : "Submission failed.");
  } finally {
    lock.releaseLock();
  }
}

function doGet() {
  return jsonResult(true, "Wedding guestbook endpoint is ready.");
}

function jsonResult(ok, message) {
  return ContentService
    .createTextOutput(JSON.stringify({ ok: ok, message: message }))
    .setMimeType(ContentService.MimeType.JSON);
}
