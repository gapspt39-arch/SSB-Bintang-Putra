// JavaScript for SSB Bintang Putra website

// Loading animation functionality
document.addEventListener("DOMContentLoaded", function () {
  // Create loading overlay
  const loadingOverlay = document.createElement("div");
  loadingOverlay.className = "loading-overlay";
  loadingOverlay.innerHTML = `
    <div class="loading-content">
      <img src="Logo SSB BP.png" alt="SSB Bintang Putra logo" class="loading-logo">
      <div class="loading-text">SSB Bintang Putra</div>
      <div class="loading-subtitle">Memuat...</div>
    </div>
  `;

  // Add loading class to body
  document.body.classList.add("loading");

  // Insert loading overlay at the beginning of body
  document.body.insertBefore(loadingOverlay, document.body.firstChild);

  // Remove loading overlay after animation completes
  setTimeout(() => {
    loadingOverlay.remove();
    document.body.classList.remove("loading");
  }, 5000); // 5 seconds total (3s animation + 2s display)
});

// Mobile menu toggle functionality
document.addEventListener("DOMContentLoaded", function () {
  // Create mobile menu button
  const headerInner = document.querySelector(".header-inner");
  const mainNav = document.querySelector(".main-nav");
  const logo = document.querySelector(".logo");

  // Admin mode toggle (click logo 3 times within 2 seconds) - DISABLED TEMPORARILY
  /*
  let clickCount = 0;
  let clickTimer;
  logo.addEventListener("click", function () {
    clickCount++;
    clearTimeout(clickTimer);
    clickTimer = setTimeout(() => {
      if (clickCount >= 3) {
        const isAdmin = localStorage.getItem("isAdmin") === "true";
        localStorage.setItem("isAdmin", isAdmin ? "false" : "true");
        alert(isAdmin ? "Mode admin dinonaktifkan" : "Mode admin diaktifkan");
        location.reload(); // Reload to apply changes
      }
      clickCount = 0;
    }, 2000);
  });
  */

  // Create hamburger menu button
  const mobileMenuBtn = document.createElement("button");
  mobileMenuBtn.className = "mobile-menu-btn";
  mobileMenuBtn.innerHTML = "☰";
  mobileMenuBtn.setAttribute("aria-label", "Toggle mobile menu");
  mobileMenuBtn.style.display = "none"; // Hidden by default

  // Insert mobile menu button at the end of header-inner (right side)
  headerInner.appendChild(mobileMenuBtn);

  // Toggle mobile menu
  mobileMenuBtn.addEventListener("click", function () {
    mainNav.classList.toggle("mobile-menu-open");
    mobileMenuBtn.classList.toggle("mobile-menu-open");
    mobileMenuBtn.innerHTML = mainNav.classList.contains("mobile-menu-open")
      ? "✕"
      : "☰";
  });

  // Close mobile menu when clicking outside or on a link
  document.addEventListener("click", function (e) {
    if (
      !headerInner.contains(e.target) &&
      mainNav.classList.contains("mobile-menu-open")
    ) {
      mainNav.classList.remove("mobile-menu-open");
      mobileMenuBtn.classList.remove("mobile-menu-open");
      mobileMenuBtn.innerHTML = "☰";
    }
  });

  // Close mobile menu when a nav link is clicked
  mainNav.addEventListener("click", function (e) {
    if (e.target.classList.contains("nav-btn")) {
      mainNav.classList.remove("mobile-menu-open");
      mobileMenuBtn.classList.remove("mobile-menu-open");
      mobileMenuBtn.innerHTML = "☰";
    }
  });

  // Function to check screen size and show/hide mobile menu
  function checkScreenSize() {
    if (window.innerWidth <= 768) {
      mobileMenuBtn.style.display = "block";
      mainNav.classList.add("mobile-menu");
    } else {
      mobileMenuBtn.style.display = "none";
      mainNav.classList.remove("mobile-menu", "mobile-menu-open");
      mobileMenuBtn.classList.remove("mobile-menu-open");
      mobileMenuBtn.innerHTML = "☰";
    }
  }

  // Check screen size on load and resize
  checkScreenSize();
  window.addEventListener("resize", checkScreenSize);
});

// Comments functionality for day pages
document.addEventListener("DOMContentLoaded", function () {
  const commentForm = document.getElementById("comment-form");
  const commentInput = document.getElementById("comment-input");
  const commentsList = document.getElementById("comments-list");

  if (commentForm && commentInput && commentsList) {
    const pageKey = window.location.pathname
      .split("/")
      .pop()
      .replace(".html", "");
    const storageKey = `comments-${pageKey}`;

    let isSelectionMode = false;
    let selectedComments = new Set();

    // Create selection controls
    const createSelectionControls = () => {
      const controlsDiv = document.createElement("div");
      controlsDiv.className = "selection-controls";
      controlsDiv.innerHTML = `
        <button id="select-all-btn" class="select-btn">Pilih Semua</button>
        <button id="delete-selected-btn" class="delete-selected-btn" disabled>Hapus Terpilih</button>
        <button id="cancel-selection-btn" class="cancel-selection-btn">Batal</button>
      `;
      return controlsDiv;
    };

    // Toggle selection mode
    const toggleSelectionMode = () => {
      isSelectionMode = !isSelectionMode;
      selectedComments.clear();
      loadComments();
    };

    // Load existing comments
    const loadComments = () => {
      let comments = JSON.parse(localStorage.getItem(storageKey) || "[]");

      // Add sample comments only if localStorage is empty (first time)
      if (localStorage.getItem(storageKey) === null) {
        const now = new Date().toISOString();
        if (pageKey === "day1") {
          comments = [
            {
              id: 1,
              username: "Pemain1",
              text: "Latihan hari ini sangat menyenangkan!",
              isAdmin: false,
              createdAt: now,
            },
            {
              id: 2,
              username: "Coach Reza",
              text: "Perlu lebih fokus pada passing.",
              isAdmin: true,
              createdAt: now,
            },
            {
              id: 3,
              username: "Pemain2",
              text: "Coach memberikan motivasi yang bagus.",
              isAdmin: false,
              createdAt: now,
            },
          ];
        } else if (pageKey === "day2") {
          comments = [
            {
              id: 1,
              username: "Pemain3",
              text: "Teknik shooting perlu diperbaiki.",
              isAdmin: false,
              createdAt: now,
            },
            {
              id: 2,
              username: "Pemain4",
              text: "Semua pemain antusias!",
              isAdmin: false,
              createdAt: now,
            },
            {
              id: 3,
              username: "Coach Aldo",
              text: "Cuaca panas membuat latihan lebih menantang.",
              isAdmin: true,
              createdAt: now,
            },
          ];
        } else if (pageKey === "day3") {
          comments = [
            {
              id: 1,
              username: "Pemain5",
              text: "Latihan fisik hari ini berat tapi bermanfaat.",
              isAdmin: false,
              createdAt: now,
            },
            {
              id: 2,
              username: "Pemain6",
              text: "Koordinasi tim semakin baik.",
              isAdmin: false,
              createdAt: now,
            },
            {
              id: 3,
              username: "Admin",
              text: "Tak sabar untuk pertandingan berikutnya.",
              isAdmin: true,
              createdAt: now,
            },
          ];
        }
        localStorage.setItem(storageKey, JSON.stringify(comments));
      }

      commentsList.innerHTML = "";

      // Add selection controls if in selection mode
      if (isSelectionMode) {
        const controlsDiv = createSelectionControls();
        commentsList.appendChild(controlsDiv);

        // Add event listeners for selection controls
        const selectAllBtn = controlsDiv.querySelector("#select-all-btn");
        const deleteSelectedBtn = controlsDiv.querySelector(
          "#delete-selected-btn"
        );
        const cancelSelectionBtn = controlsDiv.querySelector(
          "#cancel-selection-btn"
        );

        selectAllBtn.addEventListener("click", () => {
          if (selectedComments.size === comments.length) {
            selectedComments.clear();
          } else {
            selectedComments.clear();
            comments.forEach((comment) => selectedComments.add(comment.id));
          }
          loadComments();
        });

        deleteSelectedBtn.addEventListener("click", () => {
          if (selectedComments.size > 0) {
            showDeleteSelectedModal();
          }
        });

        cancelSelectionBtn.addEventListener("click", () => {
          toggleSelectionMode();
        });
      }

      if (comments.length === 0) {
        commentsList.innerHTML +=
          '<p class="no-comments">Tidak ada komentar</p>';
      } else {
        comments.forEach((comment) => {
          // Ensure createdAt exists, set to now if not
          if (!comment.createdAt) {
            comment.createdAt = new Date().toISOString();
          }
          const createdAt = new Date(comment.createdAt).toLocaleString("id-ID");
          const editedIndicator = comment.editedAt
            ? `<span class="edited-indicator">telah diedit pada ${new Date(
                comment.editedAt
              ).toLocaleString("id-ID")}</span>`
            : "";
          const isSelected = selectedComments.has(comment.id);
          const div = document.createElement("div");
          div.className = `comment-item ${isSelected ? "selected" : ""}`;
          div.innerHTML = `
              <div class="comment-header">
                ${
                  isSelectionMode
                    ? `<input type="checkbox" class="comment-checkbox" data-id="${
                        comment.id
                      }" ${isSelected ? "checked" : ""}>`
                    : ""
                }
                <strong>${comment.username}</strong>
                ${
                  comment.isAdmin
                    ? '<span class="admin-badge">Admin</span>'
                    : ""
                }
                <span class="comment-time">${createdAt}</span>
                ${editedIndicator}
              </div>
              <div class="comment-text">${comment.text}</div>
              <div class="comment-actions">
                ${
                  isSelectionMode
                    ? ""
                    : `<button class="edit-btn" data-id="${comment.id}">Edit</button>
                <button class="delete-btn" data-id="${comment.id}">Hapus</button>`
                }
              </div>
            `;
          commentsList.appendChild(div);

          // Add event listeners for this comment's buttons
          if (!isSelectionMode) {
            const editBtn = div.querySelector(".edit-btn");
            const deleteBtn = div.querySelector(".delete-btn");

            editBtn.addEventListener("click", () => editComment(comment.id));
            deleteBtn.addEventListener("click", () =>
              deleteComment(comment.id)
            );
          } else {
            const checkbox = div.querySelector(".comment-checkbox");
            checkbox.addEventListener("change", () => {
              if (checkbox.checked) {
                selectedComments.add(comment.id);
              } else {
                selectedComments.delete(comment.id);
              }
              loadComments();
            });
          }
        });
        // Save updated comments back to localStorage
        localStorage.setItem(storageKey, JSON.stringify(comments));
      }
    };

    const editComment = (id) => {
      const commentDiv = document
        .querySelector(`.edit-btn[data-id="${id}"]`)
        .closest(".comment-item");
      const commentTextDiv = commentDiv.querySelector(".comment-text");
      const commentActionsDiv = commentDiv.querySelector(".comment-actions");

      const originalText = commentTextDiv.textContent;

      // Replace text with textarea
      commentTextDiv.innerHTML = `<textarea class="edit-textarea">${originalText}</textarea>`;

      // Replace actions with Save and Cancel buttons
      commentActionsDiv.innerHTML = `
        <button class="save-btn" data-id="${id}">Simpan</button>
        <button class="edit-cancel-btn" data-id="${id}">Batal</button>
      `;

      // Add event listeners
      const saveBtn = commentActionsDiv.querySelector(".save-btn");
      const cancelBtn = commentActionsDiv.querySelector(".edit-cancel-btn");
      const textarea = commentTextDiv.querySelector(".edit-textarea");

      saveBtn.addEventListener("click", () => {
        const newText = textarea.value.trim();
        if (newText !== "") {
          const comments = JSON.parse(localStorage.getItem(storageKey) || "[]");
          const comment = comments.find((c) => c.id === id);
          if (comment) {
            comment.text = newText;
            comment.editedAt = new Date().toISOString();
            localStorage.setItem(storageKey, JSON.stringify(comments));
          }
        }
        loadComments();
      });

      cancelBtn.addEventListener("click", () => {
        loadComments();
      });
    };

    const deleteComment = (id) => {
      showDeleteModal(id);
    };

    const showDeleteModal = (id) => {
      // Create modal elements
      const modalOverlay = document.createElement("div");
      modalOverlay.className = "modal-overlay";
      modalOverlay.innerHTML = `
        <div class="modal-content">
          <p>Apakah Anda yakin ingin menghapus komentar ini?</p>
          <div class="modal-actions">
            <button class="cancel-btn">Batalkan</button>
            <button class="confirm-delete-btn">Hapus</button>
          </div>
        </div>
      `;

      document.body.appendChild(modalOverlay);

      // Add event listeners
      const cancelBtn = modalOverlay.querySelector(".cancel-btn");
      const confirmBtn = modalOverlay.querySelector(".confirm-delete-btn");
      const modalContent = modalOverlay.querySelector(".modal-content");

      cancelBtn.addEventListener("click", () => {
        if (document.body.contains(modalOverlay)) {
          document.body.removeChild(modalOverlay);
        }
      });

      confirmBtn.addEventListener("click", () => {
        let comments = JSON.parse(localStorage.getItem(storageKey) || "[]");
        comments = comments.filter((c) => c.id !== id);
        localStorage.setItem(storageKey, JSON.stringify(comments));
        loadComments();
        if (document.body.contains(modalOverlay)) {
          document.body.removeChild(modalOverlay);
        }
      });

      // Close modal when clicking overlay
      modalOverlay.addEventListener("click", (e) => {
        if (e.target === modalOverlay) {
          if (document.body.contains(modalOverlay)) {
            document.body.removeChild(modalOverlay);
          }
        }
      });
    };

    const showDeleteSelectedModal = () => {
      const modalOverlay = document.createElement("div");
      modalOverlay.className = "modal-overlay";
      modalOverlay.innerHTML = `
        <div class="modal-content">
          <p>Apakah Anda yakin ingin menghapus ${selectedComments.size} komentar terpilih?</p>
          <div class="modal-actions">
            <button class="cancel-btn">Batalkan</button>
            <button class="confirm-delete-btn">Hapus Semua</button>
          </div>
        </div>
      `;

      document.body.appendChild(modalOverlay);

      const cancelBtn = modalOverlay.querySelector(".cancel-btn");
      const confirmBtn = modalOverlay.querySelector(".confirm-delete-btn");

      cancelBtn.addEventListener("click", () => {
        if (document.body.contains(modalOverlay)) {
          document.body.removeChild(modalOverlay);
        }
      });

      confirmBtn.addEventListener("click", () => {
        let comments = JSON.parse(localStorage.getItem(storageKey) || "[]");
        comments = comments.filter((c) => !selectedComments.has(c.id));
        localStorage.setItem(storageKey, JSON.stringify(comments));
        selectedComments.clear();
        toggleSelectionMode();
        if (document.body.contains(modalOverlay)) {
          document.body.removeChild(modalOverlay);
        }
      });

      modalOverlay.addEventListener("click", (e) => {
        if (e.target === modalOverlay) {
          if (document.body.contains(modalOverlay)) {
            document.body.removeChild(modalOverlay);
          }
        }
      });
    };

    // Add select comments button (admin only) - DISABLED TEMPORARILY
    /*
    const isAdmin = localStorage.getItem("isAdmin") === "true";
    if (isAdmin) {
      const selectCommentsBtn = document.createElement("button");
      selectCommentsBtn.type = "button";
      selectCommentsBtn.className = "select-comments-btn";
      selectCommentsBtn.textContent = "Pilih Komentar";
      selectCommentsBtn.addEventListener("click", toggleSelectionMode);

      // Insert the button before the comments list
      const commentsSection = document.querySelector(".comments-section");
      if (commentsSection) {
        const commentsSectionH2 = commentsSection.querySelector("h2");
        commentsSectionH2.insertAdjacentElement("afterend", selectCommentsBtn);
      }
    }
    */

    loadComments();

    // Handle form submit
    commentForm.addEventListener("submit", function (e) {
      e.preventDefault();
      const comment = commentInput.value.trim();
      if (comment) {
        const comments = JSON.parse(localStorage.getItem(storageKey) || "[]");
        const newId =
          comments.length > 0 ? Math.max(...comments.map((c) => c.id)) + 1 : 1;
        comments.push({
          id: newId,
          username: "User", // Default username for new comments
          text: comment,
          isAdmin: false,
          createdAt: new Date().toISOString(),
        });
        localStorage.setItem(storageKey, JSON.stringify(comments));
        commentInput.value = "";
        loadComments();
      }
    });
  }
});
