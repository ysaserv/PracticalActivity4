const menuBtn = document.getElementById("menu-btn");

const navLinks = document.getElementById("navLinks");

if (menuBtn) {
  menuBtn.addEventListener("click", () => {
    navLinks.classList.toggle("show");
  });
}

const greeting = document.getElementById("greeting");

if (greeting) {
  const hour = new Date().getHours();

  let message = "";

  if (hour < 12) {
    message = "Good Morning!";
  } else if (hour < 18) {
    message = "Good Afternoon!";
  } else {
    message = "Good Evening!";
  }

  greeting.textContent = message + " Welcome to My Portfolio!";
}

const currentDate = document.getElementById("currentDate");

if (currentDate) {
  const today = new Date();

  currentDate.textContent = today.toLocaleDateString("en-US", {
    weekday: "long",

    year: "numeric",

    month: "long",

    day: "numeric",
  });
}

const contactForm = document.getElementById("contactForm");

if (contactForm) {
  contactForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const name = document.getElementById("name").value.trim();

    const email = document.getElementById("email").value.trim();

    const subject = document.getElementById("subject").value.trim();

    const message = document.getElementById("message").value.trim();

    const formMessage = document.getElementById("formMessage");

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (name === "" || email === "" || subject === "" || message === "") {
      formMessage.style.color = "#ff6b6b";

      formMessage.textContent = "Please complete all fields.";

      return;
    }

    if (name.length < 3) {
      formMessage.style.color = "#ff6b6b";

      formMessage.textContent = "Name must be at least 3 characters.";

      return;
    }

    if (!emailPattern.test(email)) {
      formMessage.style.color = "#ff6b6b";

      formMessage.textContent = "Please enter a valid email address.";

      return;
    }

    if (message.length < 10) {
      formMessage.style.color = "#ff6b6b";

      formMessage.textContent = "Message must be at least 10 characters.";

      return;
    }

    formMessage.style.color = "#4ade80";

    formMessage.textContent = "Your message has been sent successfully!";

    contactForm.reset();
  });
}
