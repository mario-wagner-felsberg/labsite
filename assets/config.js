window.$docsify = {
  name: 'Wagner AI Strategy Lab',
  nameLink: '#/',
  homepage: 'README.md',
  loadSidebar: true,
  alias: { '/.*/_sidebar.md': '/_sidebar.md' },
  routerMode: 'hash',
  auto2top: true,
  subMaxLevel: 0,
  maxLevel: 3,
  relativePath: false,
  themeColor: '#087b77',
  notFoundPage: '404.md',
  search: {
    paths: 'auto',
    placeholder: 'Studien durchsuchen …',
    noData: 'Keine Treffer gefunden.',
    depth: 4,
    maxAge: 86400000,
    namespace: 'wagner-ai-strategy-lab-v1'
  },
  plugins: [
    function(hook) {
      hook.doneEach(function() {
        document.querySelectorAll('.markdown-section table').forEach(function(table) {
          if (table.parentElement.classList.contains('table-scroll')) return;
          var wrapper = document.createElement('div');
          wrapper.className = 'table-scroll';
          table.parentNode.insertBefore(wrapper, table);
          wrapper.appendChild(table);
        });
      });
    }
  ]
};
