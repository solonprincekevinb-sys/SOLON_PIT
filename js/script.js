/* ============================================================
   IT 223 — Midterm PIT: Prince Kevin Solon
   script.js — JavaScript + jQuery (Modules 4 & 4.1)
   ============================================================
   JS Features (at least 3 required — 7 implemented):
     ✅ 1. Prompt-based personalization (visitor name overlay)
     ✅ 2. DOM manipulation — getElementById / querySelector
     ✅ 3. Load & display data from JS arrays/objects
     ✅ 4. Show/Hide toggle — certifications panel
     ✅ 5. Form validation with inline error feedback
     ✅ 6. createElement / appendChild — dynamic cards
     ✅ 7. Search / filter — live project search

   jQuery Features (at least 2 required — 5 implemented):
     ✅ 1. Visitor greeting — text(), hide(), fadeOut()
     ✅ 2. Theme toggle — toggleClass()
     ✅ 3. Skill filter — addClass(), removeClass()
     ✅ 4. Certifications toggle — toggle(), text()
     ✅ 5. Form feedback — val(), text(), addClass(), append()
   ============================================================ */


/* ================================================================
   SECTION A — VANILLA JAVASCRIPT (Module 4)
   ================================================================ */

/* ---- Skills Data (Array of Objects) ---- */
const skillsData = [
  { name: "HTML5",        category: "frontend" },
  { name: "CSS3 / SCSS",  category: "frontend" },
  { name: "JavaScript",   category: "frontend" },
  { name: "jQuery",       category: "frontend" },
  { name: "Bootstrap 5",  category: "frontend" },
  { name: "Responsive UI",category: "frontend" },
  { name: "Node.js",      category: "backend"  },
  { name: "PHP",          category: "backend"  },
  { name: "MySQL",        category: "backend"  },
  { name: "REST APIs",    category: "backend"  },
  { name: "Git & GitHub", category: "tools"    },
  { name: "Figma",        category: "tools"    },
  { name: "VS Code",      category: "tools"    },
  { name: "Postman",      category: "tools"    },
];

/* ---- Projects Data (Array of Objects) ---- */
const projectsData = [
  {
    title: "StudyBuddy",
    description: "A collaborative study tracker with Pomodoro timer and subject progress charts.",
    tags: ["HTML", "CSS", "JavaScript"],
  },
  {
    title: "ShopEasy",
    description: "Mobile-first e-commerce UI with cart logic, product filtering, and checkout.",
    tags: ["jQuery", "Bootstrap", "PHP"],
  },
  {
    title: "WeatherNow",
    description: "Real-time weather dashboard powered by OpenWeatherMap API.",
    tags: ["JavaScript", "REST API", "CSS"],
  },
  {
    title: "DevPortfolio",
    description: "A drag-and-drop personal portfolio builder that exports to PDF.",
    tags: ["jQuery", "HTML", "CSS"],
  },
  {
    title: "BudgetBee",
    description: "Personal finance tracker with visual spending breakdowns and CSV export.",
    tags: ["JavaScript", "Node.js", "MySQL"],
  },
  {
    title: "QuizMaster",
    description: "An interactive quiz app with timer, score tracking, and leaderboard.",
    tags: ["HTML", "CSS", "JavaScript"],
  },
];

/* ---- JS Feature 3 & 6: Render Skills (createElement / appendChild) ---- */
function renderSkills(filter = "all") {
  const grid = document.getElementById("skills-grid");   // getElementById
  grid.innerHTML = "";

  const filtered = filter === "all"
    ? skillsData
    : skillsData.filter(s => s.category === filter);

  filtered.forEach(skill => {
    const item = document.createElement("div");       // createElement
    item.classList.add("skill-item");
    item.setAttribute("data-category", skill.category);

    const dot = document.createElement("span");
    dot.classList.add("skill-dot");

    const label = document.createElement("span");
    label.textContent = skill.name;

    item.appendChild(dot);    // appendChild
    item.appendChild(label);
    grid.appendChild(item);
  });
}

/* ---- JS Feature 3 & 6: Render Projects (createElement / appendChild) ---- */
function renderProjects(query = "") {
  const grid = document.getElementById("projects-grid");   // getElementById
  const noResults = document.getElementById("no-results");
  grid.innerHTML = "";

  // JS Feature 2: Conditions for filtering
  const filtered = projectsData.filter(p => {
    const q = query.toLowerCase();
    return (
      p.title.toLowerCase().includes(q) ||
      p.description.toLowerCase().includes(q) ||
      p.tags.some(t => t.toLowerCase().includes(q))
    );
  });

  if (filtered.length === 0) {
    noResults.style.display = "block";
    return;
  }
  noResults.style.display = "none";

  filtered.forEach(project => {
    const card = document.createElement("div");
    card.classList.add("project-card");

    const title = document.createElement("h3");
    title.textContent = project.title;

    const desc = document.createElement("p");
    desc.textContent = project.description;

    const tagsDiv = document.createElement("div");
    project.tags.forEach(tag => {
      const span = document.createElement("span");
      span.classList.add("project-tag");
      span.textContent = tag;
      tagsDiv.appendChild(span);    // appendChild
    });

    card.appendChild(title);
    card.appendChild(desc);
    card.appendChild(tagsDiv);
    grid.appendChild(card);
  });
}

/* ---- JS Feature 7: Live Project Search ---- */
const projectSearch = document.getElementById("project-search");
if (projectSearch) {
  projectSearch.addEventListener("input", function () {
    renderProjects(this.value.trim());
  });
}

/* ---- JS Feature 5: Form Validation with Feedback ---- */
function validateForm() {
  let isValid = true;

  // querySelector for error spans
  const name    = document.getElementById("name").value.trim();
  const email   = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();

  // Clear previous errors
  document.querySelector("#err-name").textContent    = "";
  document.querySelector("#err-email").textContent   = "";
  document.querySelector("#err-message").textContent = "";

  if (name === "") {
    document.getElementById("err-name").textContent = "⚠ Name is required.";
    isValid = false;
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (email === "") {
    document.getElementById("err-email").textContent = "⚠ Email is required.";
    isValid = false;
  } else if (!emailRegex.test(email)) {
    document.getElementById("err-email").textContent = "⚠ Enter a valid email address.";
    isValid = false;
  }

  if (message.length < 10) {
    document.getElementById("err-message").textContent = "⚠ Message must be at least 10 characters.";
    isValid = false;
  }

  return isValid;
}


/* ================================================================
   SECTION B — JQUERY (Module 4.1)
   All code inside $(document).ready()
   ================================================================ */

$(document).ready(function () {

 
  $("#greeting-btn").on("click", function () {
    let visitorName = $("#visitor-input").val().trim();  
    if (visitorName === "") visitorName = "visitor";

 
    $("#visitor-name-display").text(visitorName);      
    document.title = visitorName + "'s View — Prince Kevin Solon";


    $("#greeting-overlay").fadeOut(600, function () {
      $(this).hide();                                    
    });
  });

  // Allow Enter key in greeting input
  $("#visitor-input").on("keydown", function (e) {
    if (e.key === "Enter") $("#greeting-btn").trigger("click");
  });


  $("#dark-mode-toggle").on("click", function () {
    $("body").toggleClass("light");                      
    const isLight = $("body").hasClass("light");
    $(this).text(isLight ? "🌙" : "◑");
  });

  /* ---- jQuery Feature 3: Skill Category Filter
  /* addClass(), removeClass(), on('click') */
  $(".filter-btn").on("click", function () {
    $(".filter-btn").removeClass("active");             
    $(this).addClass("active");                          
    const filter = $(this).data("filter");
    renderSkills(filter);
  });

  /* ---- jQuery Feature 4: Certifications Show/Hide using toggle() ---- */
  $("#skills-toggle-btn").on("click", function () {
    $("#certifications-panel").toggle();                
    const isOpen = $("#certifications-panel").is(":visible");
    $(this).text(isOpen ? "Hide Certifications ▴" : "View Certifications ▾"); 
  });

  /* ---- jQuery Feature 5: Contact Form Validation + Feedback ---- */
  /* val(), text(), addClass(), removeClass(), append() */
  $("#contact-form").on("submit", function (e) {
    e.preventDefault();
    const feedback = $("#form-feedback");

    if (validateForm()) {
      feedback
        .text("✅ Message sent! I'll get back to you soon.")   
        .addClass("success")                                    
        .removeClass("error");                                  

      // Clear fields using val()
      $("#name, #email, #message").val("");                     
    } else {
      feedback
        .text("⚠ Please fix the errors above.")
        .addClass("error")
        .removeClass("success");
    }
  });

  /* ---- append() demo: Add copyright notice to footer dynamically ---- */
  $("footer p").append(
    $("<span>").text(" · Made with 💙").css("color", "#00e5ff") // append() — jQuery
  );

  /* ---- Initial page render ---- */
  renderSkills("all");
  renderProjects();

}); // end $(document).ready
