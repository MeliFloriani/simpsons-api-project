"use strict";(()=>{async function s(){let r="https://api.sampleapis.com/simpsons/quotes";try{let n=await fetch(r);if(!n.ok)throw new Error("Error al obtener datos de la API");return await n.json()}catch(n){return console.error("Hubo un error:",n),[]}}function e(r){return`
    <div class="character-card">
      <img src="${r.image}" alt="${r.character}">
      <h2>${r.character}</h2>
      <p><strong>Frase:</strong> ${r.quote}</p>
      <p><strong>Direcci\xF3n:</strong> ${r.characterDirection}</p>
    </div>
  `}function o(r){let n=document.getElementById("characters-container");n&&(n.innerHTML=r.slice(0,10).map(e).join(""))}async function t(){let r=await s();o(r)}t();})();
//# sourceMappingURL=bundle.js.map
