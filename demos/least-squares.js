const slider = document.querySelector("#slider");
function render() {
  const a = Number(slider.value);
  const data = [[1,2],[2,3],[3,7]];
  const X = x => 45+155*x, Y = y => 220-10*y;
  const residuals = data.map(([x,y]) => y-a*x*x);
  const sum = residuals.reduce((total,r) => total+r*r,0);
  document.querySelector("#values").textContent = 'a = '+a.toFixed(2)+' · residuals = '+residuals.map(r=>r.toFixed(2)).join(', ')+' · SSres = '+sum.toFixed(4);
  const curve = Array.from({length:101},(_,i) => {
    const x = 3.1*i/100;
    return X(x)+','+Y(a*x*x);
  });
  let drawing = '<path d="M45 18V220H560" fill="none" stroke="#52647c"/><text x="560" y="241">x</text><text x="23" y="22">y</text><polyline fill="none" stroke="#164988" stroke-width="3" points="'+curve.join(' ')+'"/>';
  for (const [x,y] of data) drawing += '<line x1="'+X(x)+'" x2="'+X(x)+'" y1="'+Y(y)+'" y2="'+Y(a*x*x)+'" stroke="#ba5309" stroke-width="4"/><circle cx="'+X(x)+'" cy="'+Y(y)+'" r="5" fill="#182943"/><text x="'+X(x)+'" y="242">'+x+'</text>';
  document.querySelector("#plot").innerHTML = drawing;
}
slider.oninput = render;
render();
