const menuBtn = document.getElementById("menuBtn");
const mobileMenu = document.getElementById("mobileMenu");
const menuIcon = document.getElementById("menuIcon");

menuBtn.addEventListener("click", () => {
  const isOpen = !mobileMenu.classList.contains("hidden");

  mobileMenu.classList.toggle("hidden");
  menuIcon.textContent = isOpen ? "☰" : "✕";
});

/* Close menu when link clicked (important) */
document.querySelectorAll("#mobileMenu a").forEach((link) => {
  link.addEventListener("click", () => {
    mobileMenu.classList.add("hidden");
    menuIcon.textContent = "☰";
  });
});

// highlight active nav bar
const navLinks = document.querySelectorAll(".nav-link");
const sections = document.querySelectorAll("section[id]");

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const id = entry.target.id;

        navLinks.forEach((link) => {
          link.classList.remove("active");
          if (link.getAttribute("href") === `#${id}`) {
            link.classList.add("active");
          }
        });
      }
    });
  },
  {
    threshold: 0.3, // ✅ works on mobile + desktop
  },
);

sections.forEach((section) => observer.observe(section));

/* ================= DOMAIN DATA ================= */

const domainData = [
  {
    title: "Content Creation",
    desc: "Create valuable content on social platforms and turn your creativity into income.",
    points: ["Platform basics", "Content strategy", "Monetization methods"],
    image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f",
  },
  {
    title: "Freelancing",
    desc: "Offer your skills to clients worldwide and get paid for real work.",
    points: ["Skill selection", "Profile creation", "Client communication"],
    image: "https://images.unsplash.com/photo-1521737604893-d14cc237f11d",
  },
  {
    title: "Video Editing",
    desc: "Learn editing skills used by creators, brands, and agencies.",
    points: ["Editing basics", "Tools & workflows", "Getting clients"],
    image: "https://images.unsplash.com/photo-1604011237320-8e0506614fdf",
  },
  {
    title: "Real Estate",
    desc: "Understand real estate fundamentals and digital opportunities in the field.",
    points: ["Market basics", "Online opportunities", "Long-term growth"],
    image: "https://images.unsplash.com/photo-1560518883-ce09059eeffa",
  },
  {
    title: "Digital Marketing",
    desc: "Help businesses grow online using proven marketing strategies.",
    points: ["SEO & ads", "Content marketing", "Analytics basics"],
    image: "https://images.unsplash.com/photo-1557804506-669a67965ba0",
  },
  {
    title: "Stock Market",
    desc: "Learn disciplined, risk-aware market participation (education focused).",
    points: ["Market basics", "Risk management", "Long-term mindset"],
    image: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3",
  },
  {
    title: "Personal Branding",
    desc: "Build a strong personal brand that creates long-term opportunities.",
    points: ["Positioning", "Online presence", "Consistency"],
    image: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1",
  },
  {
    title: "YouTube",
    desc: "Start and grow a YouTube channel with clarity and consistency.",
    points: ["Content planning", "Audience growth", "Monetization"],
    image: "https://images.unsplash.com/photo-1611162616475-46b635cb6868",
  },
  {
    title: "Dropshipping",
    desc: "Understand how online product selling works without holding inventory.",
    points: ["Store basics", "Product research", "Customer experience"],
    image: "https://images.unsplash.com/photo-1542744173-8e7e53415bb0",
  },
  {
    title: "Community Building",
    desc: "Create and manage communities around shared interests or skills.",
    points: ["Engagement", "Trust building", "Value delivery"],
    image: "https://images.unsplash.com/photo-1556761175-4b46a572b786",
  },
];

/* ================= RENDER DOMAIN CARDS ================= */

const tagsContainer = document.getElementById("domainTags");
tagsContainer.innerHTML = ""; // safety reset

domainData.forEach((domain) => {
  const card = document.createElement("div");

  card.className = `
    group cursor-pointer
    bg-white/5 border border-white/10
    rounded-xl px-6 py-5
    transition-all duration-300
    hover:border-blue-500/40 hover:bg-white/[0.08]
    hover:-translate-y-1
  `;

  card.innerHTML = `
  <div class="flex items-center justify-between gap-4">

    <!-- Left content -->
    <div class="flex items-start gap-4">

      <!-- Left Accent Bar -->
      <div class="w-1.5 h-10 bg-cyan-500/70 group-hover:bg-cyan-400 transition"></div>

      <div>
        <h3 class="font-heading text-sm font-medium text-white group-hover:text-cyan-300 transition">
          ${domain.title}
        </h3>

        <p class="mt-1 text-xs font-body text-slate-500">
          Click to explore this path...
        </p>
      </div>

    </div>

    <!-- Right action -->
    <span class="text-sm font-mono text-slate-500 group-hover:text-blue-400 transition">
      &gt;
    </span>

  </div>
`;

  card.addEventListener("click", () => openDomainModal(domain));
  tagsContainer.appendChild(card);
});

/* ================= MODAL LOGIC ================= */

const modal = document.getElementById("domainModal");
const closeBtn = document.getElementById("closeDomainModal");

const modalTitle = document.getElementById("domainModalTitle");
const modalDesc = document.getElementById("domainModalDesc");
const modalPoints = document.getElementById("domainModalPoints");
const modalImage = document.getElementById("domainModalImage");

function openDomainModal(domain) {
  modalTitle.textContent = domain.title;
  modalDesc.textContent = domain.desc;
  modalImage.src = domain.image;
  modalImage.alt = domain.title;

  modalPoints.innerHTML = "";
  domain.points.forEach((point) => {
    const li = document.createElement("li");
    li.textContent = point;
    modalPoints.appendChild(li);
  });

  modal.classList.remove("hidden");
  modal.classList.add("flex");
}

function closeDomainModal() {
  modal.classList.add("hidden");
  modal.classList.remove("flex");
}

closeBtn.addEventListener("click", closeDomainModal);

modal.addEventListener("click", (e) => {
  if (e.target === modal) closeDomainModal();
});
