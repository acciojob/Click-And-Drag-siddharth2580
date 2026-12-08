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

  const containerRect = container.getBoundingClientRect();
  const cubeRect = cube.getBoundingClientRect();

  // Cube's top-left when left = 0 and top = 0
  const originLeft = cubeRect.left - currentLeft;
  const originTop = cubeRect.top - currentTop;

  const innerLeft = containerRect.left + container.clientLeft;
  const innerRight = innerLeft + container.clientWidth;
  const innerTop = containerRect.top + container.clientTop;
  const innerBottom = innerTop + container.clientHeight;

  const minLeft = innerLeft - originLeft;
  const maxLeft = innerRight - cubeRect.width - originLeft;

  const minTop = innerTop - originTop;
  const maxTop = innerBottom - cubeRect.height - originTop;

  const finalMinLeft = Math.min(minLeft, maxLeft);
  const finalMaxLeft = Math.max(minLeft, maxLeft);

  const finalMinTop = Math.min(minTop, maxTop);
  const finalMaxTop = Math.max(minTop, maxTop);

  return {
    left: Math.min(Math.max(left, finalMinLeft), finalMaxLeft),
    top: Math.min(Math.max(top, finalMinTop), finalMaxTop),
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