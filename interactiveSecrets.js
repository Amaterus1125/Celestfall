import gsap from "gsap";

/* CURSOR GLOW PER SECTION
 */
export function initCursorGlow() {
  const cursor = document.querySelector(".custom-cursor");
  if (!cursor) return;

  document.querySelectorAll("[data-glow]").forEach((el) => {
    el.addEventListener("mouseenter", () => {
      const color = el.dataset.glow;
      gsap.to(cursor, {
        backgroundColor: color,
        boxShadow: `0 0 25px ${color}, 0 0 70px ${color}`,
        duration: 0.4,
        ease: "power2.out",
      });
    });
  });
}

/*CONSTELLATION*/
export function initConstellation() {
  const stars = gsap.utils.toArray(".star");
  if (!stars.length) return;

  const correctOrder = ["star-1", "star-3", "star-2", "star-4"];
  let sequence = [];

  stars.forEach((star) => {
    star.addEventListener("mouseenter", () => {
      if (sequence.includes(star.id)) return;

      sequence.push(star.id);

      gsap.to(star, {
        scale: 1.8,
        boxShadow: "0 0 18px #ffd27d",
        duration: 0.3,
      });

      if (sequence.length === correctOrder.length) {
        if (JSON.stringify(sequence) === JSON.stringify(correctOrder)) {
          gsap.to(".constellation-line", {
            strokeDashoffset: 0,
            opacity: 1,
            duration: 2,
            ease: "power2.out",
          });
        } else {
          reset();
        }
      }
    });
  });

  function reset() {
    sequence = [];
    stars.forEach((s) =>
      gsap.to(s, { scale: 1, boxShadow: "none", duration: 0.3 })
    );
  }
}

/* 
   MOON PHASE LORE UNLOCK
*/
export function initMoonLore() {
  const moon = document.querySelector(".big-moon-img");
  const card = document.querySelector(".final-card");
  if (!moon || !card) return;

  let phase = 0;

  moon.addEventListener("click", () => {
    phase++;

    gsap.to(moon, {
      rotation: phase * 45,
      duration: 1,
      ease: "power2.inOut",
    });

    if (phase === 4) {
      gsap.fromTo(
        card,
        { scale: 0.95, boxShadow: "0 0 0 transparent" },
        {
          scale: 1.05,
          boxShadow: "0 0 60px rgba(255,224,130,0.6)",
          duration: 1.4,
          ease: "expo.out",
        }
      );
    }
  });
}

/*SUN REACTS TO SCROLL VELOCITY
*/
export function initSunAscend() {
  const sun = document.querySelector(".sun-img");
  if (!sun) return;

  let lastScroll = window.scrollY;

  window.addEventListener("scroll", () => {
    const velocity = Math.abs(window.scrollY - lastScroll);

    gsap.to(sun, {
      scale: 1 + velocity * 0.0008,
      filter: `drop-shadow(0 0 ${40 + velocity}px rgba(255,140,0,0.7))`,
      duration: 0.3,
      ease: "power1.out",
    });

    lastScroll = window.scrollY;
  });
}
