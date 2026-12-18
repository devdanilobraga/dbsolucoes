// Isometric glass stack. Reuse geometry across layers.
export const art=`<svg class="art" viewBox="0 0 640 600" aria-hidden="true">
<defs>
<pattern id="mesh" width="84" height="48" patternUnits="userSpaceOnUse"><path d="M0 0L84 48M0 48L84 0" stroke="#469eff" opacity=".23" fill="none"/></pattern>
<radialGradient id="fade"><stop offset=".4" stop-color="white"/><stop offset="1"/></radialGradient>
<mask id="mask"><rect width="640" height="600" fill="url(#fade)"/></mask>
<linearGradient id="glass" x2=".85" y2="1"><stop stop-color="#70ebff"/><stop offset=".22" stop-color="#106dff"/><stop offset=".6" stop-color="#082385"/><stop offset="1" stop-color="#117afe"/></linearGradient>
<linearGradient id="edge"><stop stop-color="#aafaff"/><stop offset=".08" stop-color="#0744b8"/><stop offset=".46" stop-color="#008bff"/><stop offset=".5" stop-color="#8cfaff"/><stop offset=".54" stop-color="#1368ed"/><stop offset=".94" stop-color="#07195f"/><stop offset="1" stop-color="#77ddff"/></linearGradient>
<filter id="blur" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="12"/></filter>
<path id="tile" d="M112 218Q89 205 112 192L297 86Q320 73 343 86L528 192Q551 205 528 218L343 324Q320 337 297 324Z"/>
<g id="layer" stroke="#74dfff"><path d="M100.5 205V226Q101 232 112 239L297 345Q320 358 343 345L528 239Q540 232 539.5 226V205" fill="url(#edge)"/><use href="#tile" fill="url(#glass)" fill-opacity=".76"/><use href="#tile" transform="translate(16 10) scale(.95)" fill="none" opacity=".5"/></g>
</defs>
<g mask="url(#mask)"><rect width="640" height="600" fill="url(#mesh)"/>
${Array.from({length:44},(_,i)=>`<circle cx="${i*153.7%640}" cy="${i*i*13.4%580}" r="${i%3+.5}" fill="#68ceff"/>`).join('')}
<g stroke="#3297ff" fill="none" stroke-width="2">${[1,-1].map(x=>`<path transform="translate(320 0) scale(${x} 1)" d="M0 380L260 530M0 420L163 514H224L320 570M0 344L250 488H330M0 310L320 125M0 270L190 160V90L320 15"/>`).join('')}</g></g>
${[186,124,62,0].map((y,i)=>`<g transform="translate(0 ${y})"><g class="plate p${i}"><use href="#tile" stroke="#00adff" stroke-width="19" filter="url(#blur)" fill="#006bff"/><use href="#layer"/>${i===3?`<g transform="matrix(1 .57 -1 .57 287 133)" fill="#fafcff"><path fill-rule="evenodd" d="M0 0H40A46 46 0 0 1 40 92H0ZM22 21V71H40A25 25 0 0 0 40 21ZM95 0H143Q185 2 163 43Q193 87 145 92H95ZM117 19V36H140Q158 27 140 19ZM117 54V73H142Q164 64 142 54Z"/></g>`:''}</g></g>`).join('')}
${[[85,331],[523,135],[470,476],[170,115],[566,336],[235,501]].map(([x,y])=>`<g transform="translate(${x} ${y})"><circle r="10" fill="#00baff" filter="url(#blur)"/><circle r="4" fill="#bafaff"/></g>`).join('')}</svg>`
