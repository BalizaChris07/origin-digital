const navToggle = document.querySelector(".nav-toggle");
const navMenu = document.querySelector(".nav-menu");

navToggle.addEventListener("click", () => {
  const isOpen = navToggle.getAttribute("aria-expanded") === "true";

  navToggle.setAttribute("aria-expanded", String(!isOpen));
  navToggle.setAttribute(
    "aria-label",
    isOpen ? "Open navigation menu" : "Close navigation menu",
  );

  navMenu.classList.toggle("is-open");
});

const contactDemoForm = document.querySelector("#contact-demo-form");

if (contactDemoForm) {
  const notice = document.querySelector("#contact-demo-notice");
  const submit = contactDemoForm.querySelector('input[type="submit"]');

  contactDemoForm.addEventListener("submit", (event) => {
    event.preventDefault();
    notice.textContent =
      "No message was sent. This is a portfolio demo. All fields are required.";
  });

  submit.disabled = false;
}
