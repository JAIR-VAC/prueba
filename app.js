document.addEventListener("DOMContentLoaded", () => {
  const views = document.querySelectorAll(".view");
  const navTabs = document.querySelectorAll(".nav-tab");
  const btnBack = document.getElementById("btnBack");
  const topTitle = document.getElementById("topTitle");

  const titles = {
    inicio: "INUNDAALERTA · Perú",
    rutas: "Rutas Alternativas",
    refugios: "Puntos de Refugio",
    ayuda: "Prevención y Ayuda",
    confirmacion: "Confirmación"
  };

  let lastView = "inicio";

  function showView(viewName) {
    views.forEach((v) => v.classList.remove("active"));
    const target = document.getElementById(`view-${viewName}`);
    if (target) target.classList.add("active");

    topTitle.textContent = titles[viewName] || "INUNDAALERTA";

    // Mostrar botón atrás solo en la vista de confirmación
    if (viewName === "confirmacion") {
      btnBack.classList.remove("hidden");
    } else {
      btnBack.classList.add("hidden");
      lastView = viewName;
    }

    // Actualizar pestaña activa en barra inferior
    navTabs.forEach((tab) => {
      tab.classList.toggle("active", tab.dataset.tab === viewName);
    });
  }

  // Navegación desde barra inferior
  navTabs.forEach((tab) => {
    tab.addEventListener("click", () => showView(tab.dataset.tab));
  });

  // Navegación desde tarjetas y botones internos
  document.querySelectorAll("[data-goto]").forEach((el) => {
    el.addEventListener("click", () => showView(el.dataset.goto));
  });

  // Botón volver en confirmación
  btnBack.addEventListener("click", () => showView(lastView));

  // Selección interactiva de chips (Distrito y Horario)
  let selectedDistrito = "Chosica";
  const btnConfirmarRuta = document.getElementById("btnConfirmarRuta");

  document.querySelectorAll("#distritoChips .chip").forEach((chip) => {
    chip.addEventListener("click", () => {
      document.querySelectorAll("#distritoChips .chip").forEach((c) => c.classList.remove("active"));
      chip.classList.add("active");
      selectedDistrito = chip.textContent.trim();
      btnConfirmarRuta.textContent = `Confirmar ruta segura · ${selectedDistrito}`;
    });
  });

  document.querySelectorAll("#rutaChips .chip").forEach((chip) => {
    chip.addEventListener("click", () => {
      document.querySelectorAll("#rutaChips .chip").forEach((c) => c.classList.remove("active"));
      chip.classList.add("active");
    });
  });

  // Confirmar ruta (Pantalla 2 -> Pantalla 5)
  btnConfirmarRuta.addEventListener("click", () => {
    const destino = document.getElementById("puntoDestino").value || "Refugio Municipal";
    document.getElementById("confirmTitle").textContent = "Ruta segura confirmada";
    document.getElementById("confirmDesc").textContent =
      `Tu recorrido en ${selectedDistrito} hacia "${destino}" se encuentra habilitado y libre de desbordes.`;
    showView("confirmacion");
  });

  // Selección interactiva de refugios (Pantalla 3)
  document.querySelectorAll("#refugioList .select-row").forEach((row) => {
    row.addEventListener("click", () => {
      document.querySelectorAll("#refugioList .select-row").forEach((r) => {
        r.classList.remove("selected");
        const badge = r.querySelector("span");
        badge.className = "status-pill";
        badge.textContent = "Abierto";
      });
      row.classList.add("selected");
      const badge = row.querySelector("span");
      badge.className = "status-selected";
      badge.textContent = "Seleccionado";
      document.getElementById("puntoDestino").value = row.dataset.refugio;
    });
  });

  // Reportar incidencia (Pantalla 4 -> Pantalla 5)
  document.getElementById("btnReportar").addEventListener("click", () => {
    document.getElementById("confirmTitle").textContent = "Incidencia reportada";
    document.getElementById("confirmDesc").textContent =
      "Tu alerta ha sido enviada al centro de monitoreo local para orientar a otros ciudadanos.";
    showView("confirmacion");
  });
});
