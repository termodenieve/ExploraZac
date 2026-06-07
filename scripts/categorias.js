    const buttons = document.querySelectorAll('.categoria-btn');
    const secciones = document.querySelectorAll('.categoria');

    buttons.forEach(btn => {
      btn.addEventListener('click', () => {
        buttons.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const cat = btn.dataset.categoria;

        secciones.forEach(section => {
          section.style.display = section.dataset.categoria === cat ? 'flex' : 'none';
        });
      });
    });