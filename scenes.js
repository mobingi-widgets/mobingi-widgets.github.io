'use strict';

const links = [...document.querySelectorAll('.scene-nav a')];
const scenes = links.map((link) => document.getElementById(link.hash.slice(1)));
let pending = false;

function updateScene() {
  pending = false;
  const readingLine = window.innerHeight * .45;
  let active = 0;
  scenes.forEach((scene, index) => {
    if (scene.getBoundingClientRect().top <= readingLine) active = index;
  });
  links.forEach((link, index) => {
    if (index === active) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  });
}

function scheduleUpdate() {
  if (pending) return;
  pending = true;
  requestAnimationFrame(updateScene);
}

window.addEventListener('scroll', scheduleUpdate, { passive: true });
window.addEventListener('resize', scheduleUpdate);
updateScene();
