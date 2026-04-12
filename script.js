document.addEventListener("DOMContentLoaded", function () {
  // Mobile Menu Toggle
  var toggle = document.querySelector(".menu-toggle");
  var nav = document.getElementById("site-nav");
  
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });

    nav.addEventListener("click", function (e) {
      var t = e.target;
      if (t && t.tagName === "A") {
        nav.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
      }
    });
  }

  // Copyright Year
  var yearEl = document.getElementById("year");
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // Scroll Reveal Animation
  var revealElements = document.querySelectorAll(".reveal");

  var revealCallback = function (entries, observer) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add("active");
        observer.unobserve(entry.target); // Only animate once
      }
    });
  };

  var revealOptions = {
    threshold: 0.15,
    rootMargin: "0px 0px -50px 0px"
  };

  var revealObserver = new IntersectionObserver(revealCallback, revealOptions);

  revealElements.forEach(function (el) {
    revealObserver.observe(el);
  });
  
  window.addEventListener("load", function () {
    setTimeout(function () {
      revealElements.forEach(function (el) {
        if (!el.classList.contains("active")) {
          el.classList.add("active");
        }
      });
      document.documentElement.classList.add("reveal-fallback");
    }, 1000);
  });

  // Project Description Toggle
  var descButtons = document.querySelectorAll(".btn-toggle-desc");
  descButtons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      var wrapper = this.nextElementSibling;
      if (wrapper && wrapper.classList.contains("project-desc-wrapper")) {
        var isOpen = wrapper.classList.toggle("open");
        this.textContent = isOpen ? "Hide Description" : "View Description";
        this.setAttribute("aria-expanded", isOpen ? "true" : "false");
      }
    });
  });

  // --- Site Content Search Feature ---
  var searchToggle = document.getElementById("search-toggle");
  var searchOverlay = document.getElementById("search-overlay");
  var searchInput = document.getElementById("search-input");
  var searchClose = document.getElementById("search-close");
  var searchStatus = document.getElementById("search-status");
  var originalContentMap = new Map(); // Store original HTML to restore after search

  function openSearch() {
    searchOverlay.classList.add("active");
    setTimeout(function() { searchInput.focus(); }, 100);
    document.body.style.overflow = "hidden"; // Prevent scrolling
  }

  function closeSearch() {
    searchOverlay.classList.remove("active");
    searchInput.value = "";
    searchStatus.textContent = "";
    clearHighlights();
    document.body.style.overflow = "";
  }

  function clearHighlights() {
    // Restore original content from map
    originalContentMap.forEach(function(html, element) {
      element.innerHTML = html;
    });
    originalContentMap.clear();
  }

  function performSearch(query) {
    clearHighlights();
    
    if (!query || query.length < 2) {
      searchStatus.textContent = "Type at least 2 characters...";
      return;
    }

    var contentArea = document.getElementById("content");
    // Target specific text-heavy elements to avoid breaking layout/events
    var targets = contentArea.querySelectorAll("p, h1, h2, h3, h4, li, .skill-tag, .card-title, .project-title");
    var matchCount = 0;
    var firstMatchElement = null;

    // Regex for case-insensitive matching
    var regex = new RegExp("(" + query.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + ")", "gi");

    targets.forEach(function(el) {
      // Skip if element has children (unless it's a known safe container like p or li with text only)
      // For simplicity, we only search elements with direct text content or simple inline children
      if (el.textContent.toLowerCase().includes(query.toLowerCase())) {
        // Save original HTML if not already saved
        if (!originalContentMap.has(el)) {
          originalContentMap.set(el, el.innerHTML);
        }
        
        // Check if it's safe to replace innerHTML (avoid breaking complex nested structures)
        // This is a basic implementation. For production, a TreeWalker is better.
        // Here we just replace text in simple elements.
        
        // Simple strategy: If it contains the text, highlight it.
        // We act carefully:
        var originalText = el.innerHTML;
        var newText = originalText.replace(regex, '<span class="search-highlight">$1</span>');
        
        if (originalText !== newText) {
          el.innerHTML = newText;
          matchCount++;
          if (!firstMatchElement) firstMatchElement = el;
        }
      }
    });

    if (matchCount > 0) {
      searchStatus.textContent = matchCount + " match" + (matchCount > 1 ? "es" : "") + " found.";
      if (firstMatchElement) {
        // Smooth scroll to first match
        closeSearch(); // Close overlay to show result
        
        // Wait for close animation
        setTimeout(function() {
          firstMatchElement.scrollIntoView({ behavior: "smooth", block: "center" });
          // Optional: Pulse animation on the element
          firstMatchElement.classList.add("highlight-pulse");
          setTimeout(function() { firstMatchElement.classList.remove("highlight-pulse"); }, 2000);
        }, 300);
      }
    } else {
      searchStatus.textContent = "No matches found.";
    }
  }

  if (searchToggle && searchOverlay) {
    searchToggle.addEventListener("click", openSearch);
    searchClose.addEventListener("click", closeSearch);
    
    // Close on click outside
    searchOverlay.addEventListener("click", function(e) {
      if (e.target === searchOverlay) closeSearch();
    });
    
    // Close on Escape
    document.addEventListener("keydown", function(e) {
      if (e.key === "Escape" && searchOverlay.classList.contains("active")) {
        closeSearch();
      }
    });

    // Search on Enter
    searchInput.addEventListener("keypress", function(e) {
      if (e.key === "Enter") {
        performSearch(this.value.trim());
      }
    });
  }
  
  // Ripple Effect
  const buttons = document.querySelectorAll('.btn, .cert-btn, .skill-tag, .btn-toggle-desc, .search-btn, .menu-toggle, #chat-bubble, .whatsapp-float, .suggestions button, .footer-link, .header-btn, .input-area button, .chat-contact-btn');
  
  buttons.forEach(button => {
    button.addEventListener('click', function(e) {
      const x = e.clientX - e.target.getBoundingClientRect().left;
      const y = e.clientY - e.target.getBoundingClientRect().top;
      
      const ripple = document.createElement('span');
      ripple.className = 'ripple';
      ripple.style.left = `${x}px`;
      ripple.style.top = `${y}px`;
      
      this.appendChild(ripple);
      
      setTimeout(() => {
        ripple.remove();
      }, 600);
    });
  });

});
