const slider = document.querySelector("#slider");
const span = 8;

function render() {
  const e = Number(slider.value);
  const x = 2 ** e;
  const gap = 2 ** (e - 52);
  document.querySelector("#exponent").textContent = e;
  document.querySelector("#values").textContent =
    `x = ${x.toLocaleString("en-US")} · Next float = ${(x + gap).toLocaleString("en-US")} · Gap = 2^(${e} − 52) = ${gap}`;
  const dots = document.querySelector("#dots");
  dots.replaceChildren();
  for (let offset = 0; offset <= span; offset += gap) {
    const dot = document.createElement("i");
    dot.style.left = (100 * offset / span) + "%";
    dots.append(dot);
  }
  document.querySelector("#bracket").style.width = (100 * gap / span) + "%";
  const reason = gap === 2 ? "One unit lands halfway between two floats. Ties round to the float with an even last significand bit, here x." :
    gap > 2 ? "One unit is less than half a gap, so the nearest float is x." :
    `One unit spans exactly ${1 / gap} representable step${gap === 1 ? "" : "s"}.`;
  document.querySelector("#addition").textContent =
    `In binary64, x + 1 = ${(x + 1).toLocaleString("en-US")}. ${reason}`;
}

slider.addEventListener("input", render);
render();
