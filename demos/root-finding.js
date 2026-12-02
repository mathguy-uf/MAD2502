"use strict";
const el = id => document.getElementById(id);
const cubic = () => el("fn").value === "cubic";
const newton = () => el("method").value === "newton";
const f = x => cubic() ? x ** 3 - 2 : Math.cbrt(x);
const slope = x => cubic() ? 3 * x * x : 1 / (3 * Math.cbrt(x) ** 2);
const fmt = x => Number(x.toPrecision(8)).toString();
let states = [];
let step = 0;

function restart() {
  step = 0;
  states = [{x: Number(el("x").value), a: el("a").valueAsNumber, b: el("b").valueAsNumber}];
  el("feedback").textContent = "";
  draw();
}

function stopReason({x,a,b}) {
  if (newton()) {
    if (Math.abs(f(x)) < 1e-10) return "Root reached within residual tolerance 10⁻¹⁰.";
    if (step >= Number(el("steps").value)) return "Selected step count reached.";
    if (slope(x) === 0) return "Horizontal tangent. Choose a different starting guess.";
  } else {
    if (![a,b].every(v => Number.isFinite(v) && Math.abs(v) <= 10) || a >= b)
      return "Enter ordered endpoints between −10 and 10.";
    if (f(a) === 0 || f(b) === 0) return "An endpoint is an exact root.";
    if (Math.sign(f(a)) === Math.sign(f(b))) return "Choose endpoints with opposite signs.";
    if (f((a+b)/2) === 0) return "The midpoint is an exact root.";
    if ((b-a)/2 < 1e-8) return "Midpoint error bound is below 10⁻⁸.";
  }
  return step >= 40 ? "Reached the 40-step exploration limit." : "";
}

function advance(side) {
  const current = states[step];
  if (stopReason(current)) return;
  let {x,a,b} = current;
  if (newton()) {
    x -= f(x) / slope(x);
  } else {
    const mid = (a+b)/2;
    const keepLeft = Math.sign(f(a)) !== Math.sign(f(mid));
    if ((side === "left") !== keepLeft) {
      el("feedback").textContent = "Those endpoints have the same sign. Check the other half.";
      return;
    }
    if (keepLeft) b = mid;
    else a = mid;
  }
  states.splice(step+1, states.length, {x,a,b});
  step++;
  el("feedback").textContent = newton() ? "The tangent intercept becomes the new approximation." : "Opposite signs retained. The bracket width has halved.";
  draw();
}

function newtonBounds() {
  const root = cubic() ? Math.cbrt(2) : 0;
  const guesses = states.slice(0, step + 1).map(state => state.x);
  const left = Math.min(root, ...guesses);
  const right = Math.max(root, ...guesses);
  const pad = right === left ? 0.5 : (right - left) * 0.18;
  return [left - pad, right + pad];
}

function graph(s) {
  const pts = newton() ? newtonBounds() : [s.a,s.b];
  let lo = Math.min(...pts), hi = Math.max(...pts);
  const pad = newton() ? 0 : Math.max((hi-lo)*.18, 1e-12);
  lo -= pad; hi += pad;
  const low = Math.min(0,f(lo)), high = Math.max(0,f(hi));
  const margin = Math.max((high-low)*.08,1e-14);
  const X = v => 58+620*(v-lo)/(hi-lo);
  const Y = v => 308-280*(v-low+margin)/(high-low+2*margin);
  const line = (a,b,c,d,color,dash="") => '<line x1="'+X(a)+'" y1="'+Y(b)+'" x2="'+X(c)+'" y2="'+Y(d)+'" stroke="'+color+'" stroke-width="2" stroke-dasharray="'+dash+'"/>';
  const point = (x,y,color) => '<circle cx="'+X(x)+'" cy="'+Y(y)+'" r="5" fill="'+color+'"/>';
  const label = (x,y,v) => '<text x="'+x+'" y="'+y+'" text-anchor="middle" fill="#324866" font-size="15">'+v+'</text>';
  let svg = line(lo,0,hi,0,"#8394a9");
  if (lo<=0 && hi>=0) svg += line(0,low,0,high,"#8394a9");
  if (!newton()) svg += '<rect x="'+X(s.a)+'" width="'+(X(s.b)-X(s.a))+'" y="28" height="280" fill="#078268" opacity=".12"/>';
  const coords = Array.from({length:401}, (_,i) => {
    const v = lo+(hi-lo)*i/400;
    return X(v)+","+Y(f(v));
  });
  svg += '<polyline points="'+coords.join(" ")+'" fill="none" stroke="#174694" stroke-width="3"/>';
  if (newton()) {
    svg += '<defs><clipPath id="window"><rect x="58" y="28" width="620" height="280"/></clipPath></defs><g clip-path="url(#window)">';
    for (let i = 1; i <= step; i++) {
      const from = states[i-1].x, to = states[i].x;
      // Clip the infinite tangent to the displayed data rectangle before drawing.
      const derivative = slope(from);
      const tangent = x => derivative * (x - to);
      const left = Math.max(lo, to + (low - margin) / derivative);
      const right = Math.min(hi, to + (high + margin) / derivative);
      const latest = i === step;
      const color = latest ? "#a43e08" : "#596a7e";
      svg += '<g class="tangent" opacity="' + (latest ? 1 : 0.48) + '">'
        + line(left,tangent(left),right,tangent(right),color,latest ? "" : "7 4")
        + point(from,f(from),color) + point(to,0,color)
        + line(to,0,to,f(to),color,"3 4") + '</g>';
    }
    const rootX = X(cubic() ? Math.cbrt(2) : 0), zeroY = Y(0);
    svg += point(s.x,f(s.x),"#152c53")
      + '<path transform="translate('+rootX+' '+zeroY+')" d="M0 -7L7 0 0 7 -7 0Z" fill="none" stroke="#006654" stroke-width="2.5"/></g>';
  } else {
    const m = (s.a+s.b)/2;
    svg += line(m,0,m,f(m),"#966218","4 4")+point(m,f(m),"#966218");
    for (const v of [s.a,s.b]) svg += point(v,f(v),"#00755f");
  }
  svg += label(58,339,fmt(lo))+label(678,339,fmt(hi))+label(368,339,"x")+label(55,20,"f(x)");
  el("plot").innerHTML = svg;
}

function draw() {
  const s = states[step], n = newton(), m = (s.a+s.b)/2;
  for (const id of ["guess","step-setting","run","newton-guide","sequence"]) el(id).hidden = !n;
  el("bisect-guide").hidden = n;
  document.querySelectorAll(".bounds").forEach(e => e.hidden = n);
  el("next").hidden = !n;
  el("left").hidden = el("right").hidden = n;
  el("history").disabled = states.length === 1;
  el("history").max = states.length-1;
  el("history").value = step;
  el("count").textContent = step;
  el("xval").textContent = el("x").value;
  const reason = stopReason(s);
  for (const id of ["next","run","left","right"]) el(id).disabled = Boolean(reason);
  const validBounds = [s.a,s.b].every(Number.isFinite) && s.a<s.b && Math.max(Math.abs(s.a),Math.abs(s.b))<=10;
  el("bracket-view").hidden = n || !validBounds;
  if (!n && validBounds) {
    const original = states[0];
    const width = original.b - original.a;
    el("retained").style.left = (100 * (s.a - original.a) / width) + "%";
    el("retained").style.width = (100 * (s.b - s.a) / width) + "%";
    el("fraction").textContent = "Remaining width = " + fmt(s.b - s.a) + " of the original " + fmt(width) + ".";
  }
  let description = "";
  if (n) {
    description = "Step " + step + " · Current guess = " + fmt(s.x) + " · f(pₙ) = " + fmt(f(s.x));
    el("sequence").textContent = "Guesses from p₀ through step " + step + ": " + states.slice(0,step+1).map(state => fmt(state.x)).join(" → ");
  }
  else if (validBounds) description = "a = "+fmt(s.a)+", m = "+fmt(m)+", b = "+fmt(s.b)+"   ·   f(a) = "+fmt(f(s.a))+", f(m) = "+fmt(f(m))+", f(b) = "+fmt(f(s.b))+"   ·   width = "+fmt(s.b-s.a);
  el("readout").textContent = [description,reason].filter(Boolean).join("   ·   ");
  if (n || validBounds) graph(s);
  else el("plot").replaceChildren();
}
el("fn").onchange = () => {
  el("x").value = 1; el("a").value = cubic()?1:-1; el("b").value = 2; restart();
};
el("method").onchange = restart;
el("steps").onchange = () => {
  const limit = Number(el("steps").value);
  states = states.slice(0, limit + 1);
  step = Math.min(step, limit);
  el("feedback").textContent = "";
  draw();
};
el("run").onclick = () => {
  while (!stopReason(states[step])) advance();
};
el("example").onclick = () => {
  el("method").value = "newton";
  el("fn").value = "cubeRoot";
  el("steps").value = 3;
  el("fn").onchange();
  el("next").focus();
};
for (const id of ["x","a","b"]) el(id).oninput = restart;
el("history").oninput = () => {step = Number(el("history").value); el("feedback").textContent = ""; draw();};
for (const id of ["next","left","right"]) el(id).onclick = () => advance(id);
el("reset").onclick = restart;
restart();
