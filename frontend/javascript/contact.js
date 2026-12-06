import { track } from "./analytics";

const form = document.querySelector("[data-contact-form]");

function report(feedback, message, state) {
  feedback.textContent = message;
  feedback.dataset.state = state;
}

if (form) {
  const service = form.querySelector("[data-service-select]");
  const requested = new URLSearchParams(window.location.search).get("service");
  if (service && Array.from(service.options).some((option) => option.value === requested)) {
    service.value = requested;
  }

  const consultation = form.dataset.contactKind === "consultation";
  const request = consultation ? "consultation request" : "enquiry";
  const confirmation = consultation
    ? "Your consultation request was sent. OmPirit will email you to confirm a time."
    : "Your enquiry was sent. OmPirit will reply by email.";
  const email = form.dataset.contactEmail;
  const feedback = form.querySelector("[data-contact-feedback]");
  const submit = form.querySelector("button[type=submit]");

  form.addEventListener("input", (event) => {
    event.target.removeAttribute("aria-invalid");
    event.target.removeAttribute("aria-errormessage");
  });

  form.addEventListener("submit", async (event) => {
    if (form.hasAttribute("data-native-submission")) return;

    event.preventDefault();
    if (submit.disabled || !form.reportValidity()) return;

    for (const field of form.querySelectorAll("[aria-invalid]")) {
      field.removeAttribute("aria-invalid");
      field.removeAttribute("aria-errormessage");
    }

    submit.disabled = true;
    report(feedback, `Sending your ${request}…`, "pending");

    try {
      const response = await fetch(form.action, {
        method: "POST",
        headers: { Accept: "application/json" },
        body: new FormData(form),
        signal: AbortSignal.timeout(15000)
      });

      if (response.status === 429) {
        report(feedback, "The form is temporarily busy. Wait a moment and try again.", "error");
        return;
      }

      const result = await response.json();

      if (response.ok && result.ok === true) {
        form.reset();
        report(feedback, confirmation, "success");
        track("contact_form_submission");
        return;
      }

      const invalidFields = [];
      for (const error of Array.isArray(result.errors) ? result.errors : []) {
        const field = typeof error.field === "string" ? form.elements.namedItem(error.field) : null;
        if (field instanceof HTMLElement && field.type !== "hidden" && !field.closest("[hidden]")) {
          field.setAttribute("aria-invalid", "true");
          field.setAttribute("aria-errormessage", "enquiry-feedback");
          invalidFields.push(field);
        }
      }

      if (invalidFields.length) {
        report(feedback, "Review the highlighted fields and try again.", "error");
        invalidFields[0].focus();
      } else {
        report(feedback, `The form couldn’t send your ${request}. Try again or email ${email}.`, "error");
      }
    } catch {
      report(feedback, `The form couldn’t confirm your ${request}. Try again or email ${email}.`, "error");
    } finally {
      submit.disabled = false;
    }
  });
}

const copy = document.querySelector("[data-copy-email]");
if (copy && navigator.clipboard) {
  copy.hidden = false;
  const feedback = document.querySelector("[data-copy-feedback]");
  copy.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(copy.dataset.copyEmail);
      report(feedback, "Email address copied.", "success");
    } catch {
      report(feedback, `Copy ${copy.dataset.copyEmail} from the email link.`, "error");
    }
  });
}
