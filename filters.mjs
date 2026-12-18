const categories={
 'Sites e eventos':['julia','convites'],
 'Sistemas':['operacao','logistica','cardapio','fluxoeasy','prospect'],
 'Aplicativos':['coletor','aprova10','agenda'],
 'Jogos':['royal','rinhas'],
 'Produtos próprios':['royal','fluxoeasy','prospect'],
 'Comerciais':['julia','agenda','play','convites']
}
export const filters=`<div class="filters" hidden role="group" aria-label="Filtrar projetos">
<button aria-pressed="true" data-ids="">Todos</button>
${Object.entries(categories).map(([label,ids])=>`<button aria-pressed="false" data-ids="${ids.join(' ')}">${label}</button>`).join('')}
</div><p id="results" role="status"></p>`
