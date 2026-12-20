(() => {
  "use strict";

  const guestbook = document.querySelector("#guestbook");
  if (!guestbook) return;

  const getMeta = (name) => {
    const element = document.querySelector(`meta[name="${name}"]`);
    return element ? element.content.trim() : "";
  };

  const endpoint = getMeta("guestbook-endpoint").replace(/\/$/, "");
  const form = document.querySelector("#guestbook-form");
  const nameInput = document.querySelector("#guestbook-name");
  const emailInput = document.querySelector("#guestbook-email");
  const messageInput = document.querySelector("#guestbook-message");
  const nameCount = document.querySelector("#guestbook-name-count");
  const messageCount = document.querySelector("#guestbook-message-count");
  const status = document.querySelector("#guestbook-status");
  const honeypot = document.querySelector("#guestbook-website");
  let submitting = false;

  const translate = (key) => {
    if (typeof window.translateGuestbookKey === "function") {
      return window.translateGuestbookKey(key);
    }
    return key;
  };

  const setStatus = (text, isError = false) => {
    status.textContent = text;
    status.classList.toggle("is-error", isError);
  };

  const updateCounts = () => {
    nameCount.textContent = `${nameInput.value.length} / 30`;
    messageCount.textContent = `${messageInput.value.length} / 500`;
  };

  nameInput.addEventListener("input", updateCounts);
  messageInput.addEventListener("input", updateCounts);
  updateCounts();

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (submitting) return;

    const displayName = nameInput.value.trim();
    const email = emailInput ? emailInput.value.trim() : "";
    const message = messageInput.value.trim();

    if (!displayName || !message) {
      setStatus(translate("guestbookInvalid"), true);
      return;
    }
    if (displayName.length > 30 || message.length > 500) {
      setStatus(translate("guestbookTooLong"), true);
      return;
    }
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setStatus(translate("guestbookEmailInvalid"), true);
      return;
    }
    if (honeypot && honeypot.value) {
      setStatus(translate("guestbookSubmitError"), true);
      return;
    }
    if (!/^https:\/\/(?:script\.google\.com\/macros\/s\/[^/]+\/exec|script\.googleusercontent\.com\/macros\/s\/[^/]+\/exec)$/i.test(endpoint)) {
      setStatus(translate("guestbookNotConfigured"), true);
      return;
    }

    let lastSubmit = 0;
    try {
      lastSubmit = Number(sessionStorage.getItem("guestbookLastSubmit") || "0");
    } catch (_) {}
    if (Date.now() - lastSubmit < 30000) {
      setStatus(translate("guestbookCooldown"), true);
      return;
    }

    submitting = true;
    const submitButton = form.querySelector("button[type='submit']");
    submitButton.disabled = true;
    setStatus(translate("guestbookLoading"));

    try {
      const response = await fetch(endpoint, {
        method: "POST",
        headers: {
          "Content-Type": "text/plain;charset=utf-8"
        },
        body: JSON.stringify({
          displayName,
          email,
          message,
          submittedAt: new Date().toISOString()
        })
      });

      if (!response.ok) {
        throw new Error(`Guestbook endpoint failed: ${response.status}`);
      }

      const result = await response.json();
      if (!result.ok) {
        throw new Error(result.error || "Guestbook endpoint rejected the submission.");
      }

      try {
        sessionStorage.setItem("guestbookLastSubmit", String(Date.now()));
      } catch (_) {}
      form.reset();
      updateCounts();
      setStatus(translate("guestbookSuccess"));
    } catch (error) {
      setStatus(translate("guestbookSubmitError"), true);
      console.error(error);
    } finally {
      submitting = false;
      submitButton.disabled = false;
    }
  });
})();
