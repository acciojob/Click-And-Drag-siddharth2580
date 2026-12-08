const container = document.querySelector(".items, .container");
const cubes = document.querySelectorAll(".cube, .item");

let activeCube = null;
let startX = 0;
let startY = 0;
let initialLeft = 0;
let initialTop = 0;
let hasMoved = false;

function clampPosition(cube, left, top) {
  if (!container || !cube) return { left, top };

  const currentLeft = parseFloat(cube.style.left) || 0;
  const currentTop = parseFloat(cube.style.top) || 0;

  // Base layout position without inline left/top offset
  const baseLeft = cube.offsetLeft - currentLeft;
  const baseTop = cube.offsetTop - currentTop;

  const minLeft = container.clientLeft - baseLeft;
  const maxLeft = Math.max(
    minLeft,
    container.clientLeft + container.clientWidth - cube.offsetWidth - baseLeft
  );

  const minTop = container.clientTop - baseTop;
  const maxTop = Math.max(
    minTop,
    container.clientTop + container.clientHeight - cube.offsetHeight - baseTop
  );

  return {
    left: Math.min(Math.max(left, minLeft), maxLeft),
    top: Math.min(Math.max(top, minTop), maxTop),
  };
}

cubes.forEach((cube) => {
  cube.style.position = "relative";
  cube.style.left = "0px";
  cube.style.top = "0px";

  cube.addEventListener("mousedown", (e) => {
    activeCube = cube;
    hasMoved = false;
    startX = e.clientX;
    startY = e.clientY;
    initialLeft = parseFloat(cube.style.left) || 0;
    initialTop = parseFloat(cube.style.top) || 0;

    if (container) {
      container.classList.add("active");
    }
    cube.style.zIndex = "10";
  });
});

document.addEventListener("mousemove", (e) => {
  if (!activeCube) return;

  const deltaX = e.clientX - startX;
  const deltaY = e.clientY - startY;

  if (Math.abs(deltaX) > 2 || Math.abs(deltaY) > 2) {
    hasMoved = true;
  }

  const nextLeft = initialLeft + deltaX;
  const nextTop = initialTop + deltaY;

  const { left, top } = clampPosition(activeCube, nextLeft, nextTop);
  activeCube.style.left = `${left}px`;
  activeCube.style.top = `${top}px`;
});

document.addEventListener("mouseup", () => {
  if (!activeCube) return;

  const currentLeft = parseFloat(activeCube.style.left) || 0;
  const currentTop = parseFloat(activeCube.style.top) || 0;
  const { left, top } = clampPosition(activeCube, currentLeft, currentTop);
  activeCube.style.left = `${left}px`;
  activeCube.style.top = `${top}px`;

  activeCube.style.zIndex = "";
  activeCube = null;
  if (container) {
    container.classList.remove("active");
  }
});
```[cite: 12, 14]

Isko paste karke submit karein.