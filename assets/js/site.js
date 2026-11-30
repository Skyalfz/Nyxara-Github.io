const menuButton = document.querySelector(".menu-button");
const navLinks = document.querySelector(".nav-links");

if (menuButton && navLinks) {
  menuButton.addEventListener("click", () => {
    const isOpen = menuButton.getAttribute("aria-expanded") === "true";
    menuButton.setAttribute("aria-expanded", String(!isOpen));
    navLinks.classList.toggle("is-open", !isOpen);
  });

  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      menuButton.setAttribute("aria-expanded", "false");
      navLinks.classList.remove("is-open");
    });
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && navLinks.classList.contains("is-open")) {
      menuButton.setAttribute("aria-expanded", "false");
      navLinks.classList.remove("is-open");
      menuButton.focus();
    }
  });
}

async function copyText(text, statusElement, successMessage) {
  try {
    await navigator.clipboard.writeText(text);
  } catch (error) {
    const temporaryInput = document.createElement("textarea");
    temporaryInput.value = text;
    temporaryInput.setAttribute("readonly", "");
    temporaryInput.style.position = "fixed";
    temporaryInput.style.opacity = "0";
    document.body.appendChild(temporaryInput);
    temporaryInput.select();
    document.execCommand("copy");
    temporaryInput.remove();
  }

  statusElement.textContent = successMessage;
  window.setTimeout(() => {
    statusElement.textContent = "";
  }, 3000);
}

const copyUrlButton = document.querySelector("#copy-url");
const themeUrl = document.querySelector("#theme-url");
const copyStatus = document.querySelector("#copy-status");

if (copyUrlButton && themeUrl && copyStatus) {
  copyUrlButton.addEventListener("click", () => {
    copyText(themeUrl.value, copyStatus, "Theme URL copied.");
  });
}

const copyCodeButton = document.querySelector("#copy-code");
const customCode = document.querySelector("#custom-code");
const codeStatus = document.querySelector("#code-status");

if (copyCodeButton && customCode && codeStatus) {
  copyCodeButton.addEventListener("click", () => {
    copyText(customCode.textContent, codeStatus, "Custom CSS copied.");
  });
}
