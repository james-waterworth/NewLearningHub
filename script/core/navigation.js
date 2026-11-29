(() => {
  const mount = document.getElementById("primary-nav-mount");

  if (!mount) {
    throw new Error('Navigation mount point "#primary-nav-mount" was not found.');
  }

  const currentPage = window.location.pathname.split("/").pop() || "index.html";
  const links = [
    { href: "index.html", label: "Home" },
    {
      href: "catalogue.html",
      label: "Find learning",
      submenu: [
        { href: "catalogue.html", label: "Course catalogue" },
        { href: "calendar.html", label: "Course calendar" },
      ],
    },
    { href: "quality-improvement.html", label: "Quality improvement" },
    { href: "learner.html", label: "Learner" },
    { href: "educator.html", label: "Educator" },
    { href: "volunteer.html", label: "Volunteer"},
    { href: "faqs.html", label: "Help and support" }
  ];

  mount.innerHTML = `
    <nav class="primary-nav" aria-label="Main navigation">
      <div class="new-page-container">
        <ul class="primary-nav__list">
          ${links
            .map(({ href, label, submenu }) => `
              <li${submenu ? ' class="primary-nav__item--dropdown"' : ""}>
                <a href="${href}"${href === currentPage ? ' aria-current="page"' : ""}>
                  ${label}${submenu ? '<span class="primary-nav__dropdown-indicator" aria-hidden="true"></span>' : ""}
                </a>
                ${submenu ? `
                  <ul class="primary-nav__dropdown" aria-label="${label}">
                    ${submenu
                      .map(
                        ({ href: submenuHref, label: submenuLabel }) => `
                          <li>
                            <a href="${submenuHref}"${submenuHref === currentPage ? ' aria-current="page"' : ""}>
                              ${submenuLabel}
                            </a>
                          </li>
                        `,
                      )
                      .join("")}
                  </ul>
                ` : ""}
              </li>
            `)
            .join("")}
        </ul>
      </div>
    </nav>
  `;
})();
