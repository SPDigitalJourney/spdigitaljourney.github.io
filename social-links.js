(function () {
  "use strict";

  var links = [
    {
      label: "Justdial",
      href: "https://www.justdial.com/Bangalore/S-P-Digital-Journey-Behind-Acharya-Institute-Of-Graduate-Studies-Achitnagar/080PXX80-XX80-251222200406-M9K1_BZDET",
      className: "justdial",
      icon: '<text x="12" y="16" text-anchor="middle" font-size="8" font-weight="800">JD</text>'
    },
    {
      label: "Blogspot",
      href: "https://spdigitaljourney.blogspot.com/",
      className: "blogspot",
      icon: '<text x="12" y="17" text-anchor="middle" font-size="14" font-weight="800">B</text>'
    },
    {
      label: "IndiaMART",
      href: "https://www.indiamart.com/s-p-digital-journey/",
      className: "indiamart",
      icon: '<text x="12" y="16" text-anchor="middle" font-size="8" font-weight="800">IM</text>'
    },
    {
      label: "Instagram",
      href: "https://www.instagram.com/spdigitaljourney/",
      className: "instagram",
      icon: '<rect x="4" y="4" width="16" height="16" rx="5" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="12" r="3.5" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="17.5" cy="6.8" r="1.2"/>'
    },
    {
      label: "YouTube",
      href: "https://www.youtube.com/@spdigitaljourney",
      className: "youtube",
      icon: '<path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.6 3.6 12 3.6 12 3.6s-7.6 0-9.4.5A3 3 0 0 0 .5 6.2 31 31 0 0 0 0 12a31 31 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.8.5 9.4.5 9.4.5s7.6 0 9.4-.5a3 3 0 0 0 2.1-2.1A31 31 0 0 0 24 12a31 31 0 0 0-.5-5.8ZM9.6 15.6V8.4l6.3 3.6-6.3 3.6Z"/>'
    },
    {
      label: "Facebook",
      href: "https://www.facebook.com/61584622684344/",
      className: "facebook",
      icon: '<path d="M13.5 21v-8h2.7l.4-3.1h-3.1v-2c0-.9.3-1.5 1.6-1.5h1.7V3.6c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3v2.1H7.3V13h2.8v8h3.4Z"/>'
    },
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/company/spdigitaljourney/",
      className: "linkedin",
      icon: '<text x="12" y="16" text-anchor="middle" font-size="10" font-weight="800">in</text>'
    },
    {
      label: "magicpin",
      href: "https://magicpin.in/Achyutha-Nagara/Achyutha-Nagara/Other/Spdigitaljourney/store/32a6c36",
      className: "magicpin",
      icon: '<path d="M12 22s7-6.1 7-13a7 7 0 1 0-14 0c0 6.9 7 13 7 13Z"/><path d="m12 5.5 1.2 2.6 2.8.3-2.1 1.9.6 2.8-2.5-1.4-2.5 1.4.6-2.8L8 8.4l2.8-.3L12 5.5Z" fill="#fff"/>'
    },
    {
      label: "Threads",
      href: "https://www.threads.com/@spdigitaljourney",
      className: "threads",
      icon: '<text x="12" y="17" text-anchor="middle" font-size="18" font-weight="500">@</text>'
    },
    {
      label: "Pinterest",
      href: "https://www.pinterest.com/spdigitaljourney/",
      className: "pinterest",
      icon: '<text x="12" y="17" text-anchor="middle" font-size="16" font-weight="800">P</text>'
    }
  ];

  var style = document.createElement("style");
  style.textContent =
    ".spdj-social-links{display:flex;justify-content:center;align-items:center;gap:10px;flex-wrap:wrap;margin:18px auto 4px;padding:0 12px}" +
    ".spdj-social-links a{display:inline-flex;align-items:center;justify-content:center;width:38px;height:38px;border-radius:50%;color:#fff;text-decoration:none;transition:transform .18s ease,filter .18s ease}" +
    ".spdj-social-links a:hover,.spdj-social-links a:focus-visible{transform:translateY(-2px);filter:brightness(1.12);outline:2px solid currentColor;outline-offset:2px}" +
    ".spdj-social-links svg{width:19px;height:19px;fill:currentColor}" +
    ".spdj-social-links .justdial{background:#e53935}.spdj-social-links .blogspot{background:#f57c00}.spdj-social-links .indiamart{background:#f4a900}" +
    ".spdj-social-links .instagram{background:#c13584}.spdj-social-links .youtube{background:#f00}.spdj-social-links .facebook{background:#1877f2}" +
    ".spdj-social-links .linkedin{background:#0a66c2}.spdj-social-links .magicpin{background:#ee3d79}.spdj-social-links .threads{background:#171717}.spdj-social-links .pinterest{background:#bd081c}" +
    "@media(prefers-reduced-motion:reduce){.spdj-social-links a{transition:none}}";
  document.head.appendChild(style);

  var nav = document.createElement("nav");
  nav.className = "spdj-social-links";
  nav.setAttribute("aria-label", "SPDigitalJourney social media and business listings");
  links.forEach(function (item) {
    var anchor = document.createElement("a");
    anchor.href = item.href;
    anchor.className = item.className;
    anchor.target = "_blank";
    anchor.rel = "noopener noreferrer";
    anchor.setAttribute("aria-label", item.label);
    anchor.title = item.label;
    anchor.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">' + item.icon + "</svg>";
    nav.appendChild(anchor);
  });

  var footer = document.querySelector("footer");
  if (footer) {
    footer.appendChild(nav);
  } else {
    document.body.appendChild(nav);
  }
})();
