document.addEventListener("DOMContentLoaded", () => {
  const modal = document.getElementById("modalOverlay");
  const openBtn = document.getElementById("openModal");
  const closeBtn = document.getElementById("closeModal");
  const cancelBtn = document.getElementById("cancelModal");

  const searchInput = document.getElementById("searchInput");
  const statusFilter = document.getElementById("statusFilter");
  const bookCards = document.querySelectorAll(".book-card");
  const emptyState = document.getElementById("emptyState");

  let previousFocus = null;

  function openModal() {
    previousFocus = document.activeElement;
    modal.hidden = false;
    document.body.style.overflow = "hidden";
    document.getElementById("bookName").focus();
  }

  function closeModal() {
    modal.hidden = true;
    document.body.style.overflow = "";
    previousFocus?.focus();
  }

  openBtn.addEventListener("click", openModal);
  closeBtn.addEventListener("click", closeModal);
  cancelBtn.addEventListener("click", closeModal);

  modal.addEventListener("click", (event) => {
    if (event.target === modal) {
      closeModal();
    }
  });

  document.addEventListener("keydown", (event) => {
    if (modal.hidden) return;

    if (event.key === "Escape") {
      closeModal();
      return;
    }

    if (event.key === "Tab") {
      const focusable = Array.from(
        modal.querySelectorAll(
          'button:not([disabled]), input:not([disabled])'
        )
      );

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }
  });

  function filterBooks() {
    const search = searchInput.value.trim().toLowerCase();
    const status = statusFilter.value;

    let visibleCount = 0;

    bookCards.forEach((card) => {
      const name = card.dataset.name;
      const author = card.dataset.author;
      const bookStatus = card.dataset.status;

      const matchesSearch =
        name.includes(search) || author.includes(search);

      const matchesStatus =
        status === "All" || bookStatus === status;

      const visible = matchesSearch && matchesStatus;

      card.hidden = !visible;

      if (visible) {
        visibleCount++;
      }
    });

    emptyState.hidden = visibleCount > 0;
  }

  searchInput.addEventListener("input", filterBooks);
  statusFilter.addEventListener("change", filterBooks);

  document.querySelectorAll("[data-filter-link]").forEach((link) => {
    link.addEventListener("click", () => {
      statusFilter.value = link.dataset.filterLink;
      filterBooks();
    });
  });

  document.querySelectorAll(".delete-form").forEach((form) => {
    form.addEventListener("submit", (event) => {
      const confirmed = window.confirm(
        "Are you sure you want to delete this book?"
      );

      if (!confirmed) {
        event.preventDefault();
      }
    });
  });

  filterBooks();
});