// CampusNest: navigation and front-end form interactions
document.addEventListener("DOMContentLoaded", () => {
  const menuButton = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".main-nav");

  if (menuButton && nav) {
    menuButton.addEventListener("click", () => {
      const isOpen = nav.classList.toggle("open");
      menuButton.setAttribute("aria-expanded", String(isOpen));
      menuButton.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
    });
    nav.querySelectorAll("a").forEach(link => {
      link.addEventListener("click", () => {
        nav.classList.remove("open");
        menuButton.setAttribute("aria-expanded", "false");
      });
    });
  }

  const registrationForm = document.getElementById("registrationForm");
  if (registrationForm) {
    const params = new URLSearchParams(window.location.search);
    const clubParam = params.get("club");
    if (clubParam) {
      const clubSelect = document.getElementById("club");
      if (clubSelect) clubSelect.value = clubParam;
    }

    registrationForm.addEventListener("submit", event => {
      event.preventDefault();
      const name = document.getElementById("name").value.trim();
      const email = document.getElementById("email").value.trim();
      const club = document.getElementById("club").value;
      const reason = document.getElementById("reason").value.trim();
      const consent = document.getElementById("consent").checked;
      const message = document.getElementById("formMessage");
      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      if (name.length < 3) return showMessage(message, "Please enter a name with at least 3 characters.", true);
      if (!emailPattern.test(email)) return showMessage(message, "Please enter a valid email address.", true);
      if (!club) return showMessage(message, "Please select a club.", true);
      if (reason.length < 5) return showMessage(message, "Please write at least 5 characters about your interest.", true);
      if (!consent) return showMessage(message, "Please confirm that your details are correct.", true);

      const entry = { club, submittedAt: new Date().toISOString() };
      try {
        const saved = JSON.parse(localStorage.getItem("campusnestRegistrations") || "[]");
        saved.push(entry);
        localStorage.setItem("campusnestRegistrations", JSON.stringify(saved));
        registrationForm.reset();
        showMessage(message, "Your details passed validation. Only the selected community and time were saved locally.", false);
        alert("Demo registration validated successfully!");
      } catch (error) {
        showMessage(message, "Validation successful. Browser storage was unavailable, so the entry was not saved.", false);
      }
    });
    registrationForm.addEventListener("reset", () => {
      const message = document.getElementById("formMessage");
      if (message) message.textContent = "";
    });
  }

  const contactForm = document.getElementById("contactForm");
  if (contactForm) {
    contactForm.addEventListener("submit", event => {
      event.preventDefault();
      const name = document.getElementById("contactName").value.trim();
      const email = document.getElementById("contactEmail").value.trim();
      const messageText = document.getElementById("message").value.trim();
      const output = document.getElementById("contactMessage");
      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (name.length < 2) return showMessage(output, "Please enter your name.", true);
      if (!emailPattern.test(email)) return showMessage(output, "Please enter a valid email address.", true);
      if (messageText.length < 5) return showMessage(output, "Please enter a message of at least 5 characters.", true);
      showMessage(output, "Your enquiry passed the demo checks. No email has been sent.", false);
      contactForm.reset();
    });
  }
});

function showMessage(element, text, isError) {
  if (!element) return;
  element.textContent = text;
  element.classList.toggle("error", isError);
  element.classList.toggle("success", !isError);
}
document.addEventListener("DOMContentLoaded", function(){const search=document.getElementById("communitySearch"), category=document.getElementById("categoryFilter");if(!search||!category)return;function filter(){let count=0;document.querySelectorAll("#communityGrid article").forEach(card=>{const match=(!category.value||card.dataset.category===category.value)&&card.textContent.toLowerCase().includes(search.value.trim().toLowerCase());card.hidden=!match;if(match)count++;});document.getElementById("noResults").hidden=count!==0;}search.addEventListener("input",filter);category.addEventListener("change",filter);});
