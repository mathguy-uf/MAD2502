const slider = document.querySelector("#slider");
function render() {
  const exponent = Number(slider.value);
  const x = 2 ** exponent;
  const gap = 2 ** (exponent-52);
  document.querySelector("#values").textContent = 'e = '+exponent+' · x = '+x+' · next float = '+(x+gap)+' · gap = 2^('+ (exponent-52) +') = '+gap;
  document.querySelector("#plot").innerHTML = '<text x="300" y="55" text-anchor="middle">Local number line · one tick per representable value</text><path d="M30 133H570" stroke="#546781"/>'+[0,1,2,3].map(i => '<circle cx="'+(75+i*150)+'" cy="133" r="6" fill="#164988"/><text text-anchor="middle" x="'+(75+i*150)+'" y="176">'+['x','x + gap','x + 2 gaps','x + 3 gaps'][i]+'</text>').join('');
}
slider.oninput = render;
render();
