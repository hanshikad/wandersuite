document.addEventListener("DOMContentLoaded", () => {

  // ------------------ NAVIGATION ------------------

  // Highlight active nav link
  const navLinks = document.querySelectorAll(".center ul li a");
  navLinks.forEach(link => {
    link.addEventListener("click", () => {
      navLinks.forEach(l => l.classList.remove("active"));
      link.classList.add("active");
    });
  });

  // Smooth scroll for nav links
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener("click", function(e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute("href"));
      if (target) {
        target.scrollIntoView({ behavior: "smooth" });
      }
    });
  });


  // ------------------ SEARCH FUNCTIONALITY ------------------

  const siteContent = {
    "home": ["welcome", "wander suite", "hero", "main"],
    "services": ["best destinations", "price", "instant booking", "services"],
    "topdestination": ["top destination", "best places", "travel", "destination"],
    "gallery": ["switzerland", "amsterdam", "italy", "gallery"]
  };

  function siteWideSearch(query) {
    query = query.toLowerCase().trim();
    let found = false;

    for (let sectionId in siteContent) {
      const keywords = siteContent[sectionId];
      for (let keyword of keywords) {
        if (query.includes(keyword.toLowerCase())) {
          const section = document.getElementById(sectionId);
          if (section) {
            section.scrollIntoView({ behavior: "smooth", block: "start" });
            section.style.border = "3px solid #edae49";
            setTimeout(() => { section.style.border = "none"; }, 2000);
            found = true;
          }
          return;
        }
      }
    }

    if (!found) {
      alert("No results found for: " + query);
    }
  }

  // Hero search form
  const heroForm = document.getElementById("searchForm");
  if (heroForm) {
    heroForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const where = document.getElementById("where").value;
      const location = document.getElementById("location").value;
      const tour = document.getElementById("tourtype").value;
      const query = `${where} ${location} ${tour}`;
      siteWideSearch(query);
    });
  }

  // Navbar search form
  const navbarForm = document.getElementById("navbarSearch");
  if (navbarForm) {
    navbarForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const query = document.getElementById("navbarInput").value;
      siteWideSearch(query);
    });
  }


  // ------------------ SIGNUP / LOGIN FUNCTIONALITY ------------------

  const joinBtn = document.getElementById('joinBtn');
  const signupForm = document.getElementById('signupForm');
  const loginForm = document.getElementById('loginForm');
  const showLogin = document.getElementById('showLogin');
  const showSignup = document.getElementById('showSignup');

  // Show signup form when Join Now is clicked
  if (joinBtn && signupForm) {
    joinBtn.addEventListener('click', () => {
      signupForm.style.display = 'flex';
      joinBtn.style.display = 'none';
    });
  }

  // Switch to login form
  if (showLogin && signupForm && loginForm) {
    showLogin.addEventListener('click', (e) => {
      e.preventDefault();
      signupForm.style.display = 'none';
      loginForm.style.display = 'flex';
    });
  }

  // Switch back to signup form
  if (showSignup && loginForm && signupForm) {
    showSignup.addEventListener('click', (e) => {
      e.preventDefault();
      loginForm.style.display = 'none';
      signupForm.style.display = 'flex';
    });
  }

  // Handle signup
  if (signupForm) {
    signupForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = signupForm.querySelector('input[placeholder="Full Name"]').value;
      const email = signupForm.querySelector('input[placeholder="Email Address"]').value;
      const password = signupForm.querySelector('input[placeholder="Create Password"]').value;

      if (!name || !email || !password) {
        alert("Please fill all fields!");
        return;
      }

      localStorage.setItem("user", JSON.stringify({ name, email, password }));
      alert("Signup successful!");
      signupForm.style.display = 'none';
      showUserAccount(name);
    });
  }

  // Handle login
  if (loginForm) {
    loginForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const email = loginForm.querySelector('input[placeholder="Email Address"]').value;
      const password = loginForm.querySelector('input[placeholder="Password"]').value;

      const storedUser = JSON.parse(localStorage.getItem("user"));
      if (storedUser && storedUser.email === email && storedUser.password === password) {
        alert("Login successful!");
        loginForm.style.display = 'none';
        showUserAccount(storedUser.name);
      } else {
        alert("Invalid email or password!");
      }
    });
  }

  // Show user account info
  function showUserAccount(name) {
    const discountSection = document.querySelector('.discount');
    if (discountSection) {
      discountSection.innerHTML = `
        <h1>Welcome, ${name}!</h1>
        <p>Your WanderSuite account is active.</p>
        <button class="login" id="logoutBtn">Logout</button>
      `;
      const logoutBtn = document.getElementById('logoutBtn');
      logoutBtn.addEventListener('click', () => {
        localStorage.removeItem('user');
        location.reload();
      });
    }
  }

  // Auto login if user exists
  const storedUser = JSON.parse(localStorage.getItem("user"));
  if (storedUser) showUserAccount(storedUser.name);

});
document.querySelectorAll(".card .btn").forEach(btn => {
  btn.addEventListener("click", () => {
    window.location.href = "bookng.html";
  });
});
