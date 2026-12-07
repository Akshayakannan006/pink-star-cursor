/**
 * PinkStarCursor - Custom 3D Glossy Pink Star SVG Web Cursor
 * Lightweight, zero-dependency cursor tracker with hover & click states.
 */
(function (global) {
  const PinkStarCursor = {
    init(options = {}) {
      // Skip initialization on touch devices
      if (window.matchMedia('(pointer: coarse)').matches) return;

      const config = {
        svgSrc: options.svgSrc || './assets/pink-star-cursor.svg',
        size: options.size || 38,
        hotspotX: options.hotspotX ?? -4,
        hotspotY: options.hotspotY ?? -5,
        hoverSelectors:
          options.hoverSelectors ||
          'a, button, input, select, textarea, [role="button"], .clickable',
      };

      // Prevent duplicate cursors
      if (document.querySelector('.pink-star-cursor')) return;

      const cursorEl = document.createElement('div');
      cursorEl.className = 'pink-star-cursor';
      cursorEl.style.setProperty('--cursor-size', `${config.size}px`);
      cursorEl.style.backgroundImage = `url("${config.svgSrc}")`;
      document.body.appendChild(cursorEl);

      // Track mouse coordinates
      let mouseX = -100;
      let mouseY = -100;

      window.addEventListener('mousemove', (e) => {
        mouseX = e.clientX + config.hotspotX;
        mouseY = e.clientY + config.hotspotY;

        cursorEl.style.setProperty('--cursor-x', `${mouseX}px`);
        cursorEl.style.setProperty('--cursor-y', `${mouseY}px`);

        if (!cursorEl.classList.contains('is-clicking')) {
          cursorEl.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0)`;
        }
      });

      // Click feedback
      window.addEventListener('mousedown', () => {
        cursorEl.classList.add('is-clicking');
      });

      window.addEventListener('mouseup', () => {
        cursorEl.classList.remove('is-clicking');
        cursorEl.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0)`;
      });

      // Hover glow on interactive elements
      document.addEventListener('mouseover', (e) => {
        if (e.target.closest(config.hoverSelectors)) {
          cursorEl.classList.add('is-hovering');
        } else {
          cursorEl.classList.remove('is-hovering');
        }
      });

      // Hide cursor when pointer leaves the viewport
      document.addEventListener('mouseleave', () => {
        cursorEl.style.opacity = '0';
      });

      document.addEventListener('mouseenter', () => {
        cursorEl.style.opacity = '1';
      });
    },
  };

  global.PinkStarCursor = PinkStarCursor;
})(window);
