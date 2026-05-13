
document.addEventListener("DOMContentLoaded", function() {
    // Seleciona todas as abas (os itens da lista <li>)
    const tabs = document.querySelectorAll('.cmp-tabs__tab');
    // Seleciona todos os painéis de conteúdo
    const panels = document.querySelectorAll('.cmp-tabs__tabpanel');

    tabs.forEach(tab => {
        tab.addEventListener('click', function() {
            // 1. Remove o estado ativo de todas as abas
            tabs.forEach(t => {
                t.classList.remove('cmp-tabs__tab--active');
                t.setAttribute('aria-selected', 'false');
                t.setAttribute('tabindex', '-1');
            });

            // 2. Esconde todos os painéis
            panels.forEach(p => {
                p.classList.remove('cmp-tabs__tabpanel--active');
                p.setAttribute('aria-hidden', 'true');
            });

            // 3. Ativa a aba clicada
            this.classList.add('cmp-tabs__tab--active');
            this.setAttribute('aria-selected', 'true');
            this.setAttribute('tabindex', '0');

            // 4. Mostra o painel correspondente usando o ID do aria-controls
            const panelId = this.getAttribute('aria-controls');
            const targetPanel = document.getElementById(panelId);
            
            if (targetPanel) {
                targetPanel.classList.add('cmp-tabs__tabpanel--active');
                targetPanel.setAttribute('aria-hidden', 'false');
            }
        });
    });
});