// Shared initialisation entry point
document.addEventListener("DOMContentLoaded", () => {
  initGallery();
  initQuiz();
  initKanban();
  initTableGenerator();
  initNestedTable();
});

// === Task 1: Image Gallery with Filtering and Modal ===

const galleryItems = [
  {
    id: 1,
    title: "Forest Morning Light",
    category: "Nature",
    imageURL: "https://images.pexels.com/photos/167684/pexels-photo-167684.jpeg?auto=compress&cs=tinysrgb&w=600",
    description: "Soft sunlight cutting through the trees on a misty morning trail."
  },
  {
    id: 2,
    title: "Mountain Lake",
    category: "Nature",
    imageURL: "https://images.pexels.com/photos/209807/pexels-photo-209807.jpeg?auto=compress&cs=tinysrgb&w=600",
    description: "Crystal clear alpine lake reflecting snow-capped peaks."
  },
  {
    id: 3,
    title: "City Skyline at Dusk",
    category: "Architecture",
    imageURL: "https://images.pexels.com/photos/3408353/pexels-photo-3408353.jpeg?auto=compress&cs=tinysrgb&w=600",
    description: "Modern skyscrapers glowing as the sun sets behind the city."
  },
  {
    id: 4,
    title: "Historic Stone Bridge",
    category: "Architecture",
    imageURL: "https://images.pexels.com/photos/235654/pexels-photo-235654.jpeg?auto=compress&cs=tinysrgb&w=600",
    description: "Old stone bridge arching across a quiet river in the old town."
  },
  {
    id: 5,
    title: "Curious Red Fox",
    category: "Animals",
    imageURL: "https://images.pexels.com/photos/2295744/pexels-photo-2295744.jpeg?auto=compress&cs=tinysrgb&w=600",
    description: "A curious fox standing still and watching the camera."
  },
  {
    id: 6,
    title: "Eagle in Flight",
    category: "Animals",
    imageURL: "https://images.pexels.com/photos/417173/pexels-photo-417173.jpeg?auto=compress&cs=tinysrgb&w=600",
    description: "A majestic eagle gliding through the sky with wings wide open."
  }
];

function initGallery() {
  const grid = document.getElementById("galleryGrid");
  if (!grid) return; // Not on a gallery page

  const dynamicFilterButtons = document.getElementById("dynamicFilterButtons");
  const controlsWrapper = document.querySelector(".gallery-controls");
  const modal = document.getElementById("imageModal");
  const modalImg = document.getElementById("modalImage");
  const modalTitle = document.getElementById("modalTitle");
  const modalDescription = document.getElementById("modalDescription");
  const galleryForm = document.getElementById("galleryForm");
  const imageUrlInput = document.getElementById("imageUrlInput");
  const imageTitleInput = document.getElementById("imageTitleInput");
  const imageDescriptionInput = document.getElementById("imageDescriptionInput");
  const imageCategorySelect = document.getElementById("imageCategorySelect");

  let currentFilter = "all";

  // Create dynamic filter buttons from categories
  const categories = Array.from(new Set(galleryItems.map((item) => item.category)));
  if (dynamicFilterButtons) {
    categories.forEach((cat) => {
      const btn = document.createElement("button");
      btn.className = "btn filter-btn";
      btn.dataset.filter = cat;
      btn.textContent = cat;
      dynamicFilterButtons.appendChild(btn);
    });
  }

  function getFilteredItems() {
    if (currentFilter === "all") return galleryItems;
    return galleryItems.filter((item) => item.category === currentFilter);
  }

  function renderGallery() {
    grid.classList.add("gallery-filtering");
    const itemsToShow = getFilteredItems();
    grid.innerHTML = "";

    itemsToShow.forEach((item) => {
      const card = document.createElement("div");
      card.className = "gallery-item";
      card.dataset.id = String(item.id);
      card.dataset.category = item.category;

      const figure = document.createElement("figure");
      const img = document.createElement("img");
      img.src = item.imageURL;
      img.alt = item.title;
      const caption = document.createElement("figcaption");
      caption.textContent = item.title;

      figure.appendChild(img);
      figure.appendChild(caption);
      card.appendChild(figure);
      grid.appendChild(card);
    });

    // Remove animation class after a short delay
    setTimeout(() => grid.classList.remove("gallery-filtering"), 200);
  }

  renderGallery();

  if (galleryForm && imageUrlInput && imageTitleInput && imageCategorySelect) {
    galleryForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const url = imageUrlInput.value.trim();
      const title = imageTitleInput.value.trim();
      const description = (imageDescriptionInput && imageDescriptionInput.value.trim()) || "-";
      const category = imageCategorySelect.value;

      if (!url || !title) {
        return;
      }

      const nextId = galleryItems.length ? galleryItems[galleryItems.length - 1].id + 1 : 1;
      const newItem = {
        id: nextId,
        title,
        category,
        imageURL: url,
        description
      };

      galleryItems.push(newItem);
      renderGallery();

      imageUrlInput.value = "";
      imageTitleInput.value = "";
      if (imageDescriptionInput) imageDescriptionInput.value = "";
      imageUrlInput.focus();
    });
  }

  if (controlsWrapper) {
    controlsWrapper.addEventListener("click", (event) => {
      const target = event.target.closest(".filter-btn");
      if (!target) return;
      const filterValue = target.dataset.filter || "all";
      currentFilter = filterValue;

      document.querySelectorAll(".filter-btn").forEach((btn) => {
        btn.classList.toggle("active", btn === target);
      });

      renderGallery();
    });
  }

  function openModal(item) {
    if (!modal || !modalImg || !modalTitle || !modalDescription) return;
    modalImg.src = item.imageURL;
    modalImg.alt = item.title;
    modalTitle.textContent = item.title;
    modalDescription.textContent = item.description;
    modal.classList.remove("hidden");
  }

  function closeModal() {
    if (!modal) return;
    modal.classList.add("hidden");
  }

  if (modal) {
    modal.addEventListener("click", (event) => {
      const closeTarget = event.target.closest("[data-modal-close]");
      if (closeTarget) {
        closeModal();
      }
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && !modal.classList.contains("hidden")) {
        closeModal();
      }
    });
  }

  grid.addEventListener("click", (event) => {
    const card = event.target.closest(".gallery-item");
    if (!card) return;
    const id = Number(card.dataset.id);
    const item = galleryItems.find((g) => g.id === id);
    if (item) {
      openModal(item);
    }
  });
}

// === Task 2: Interactive Quiz with Scoreboard ===

const quizQuestions = [
  {
    question: "Which HTML tag is used to link an external JavaScript file?",
    options: ["<js>", "<script>", "<javascript>", "<link>"],
    correctIndex: 1
  },
  {
    question: "Which method is used to select an element by its ID in JavaScript?",
    options: ["querySelectorAll()", "getElementByClass()", "getElementById()", "select()"],
    correctIndex: 2
  },
  {
    question: "What does DOM stand for?",
    options: [
      "Document Object Model",
      "Data Object Manager",
      "Document Oriented Markup",
      "Dynamic Object Map"
    ],
    correctIndex: 0
  },
  {
    question: "Which property is used to change the text of an element?",
    options: ["innerHTML", "textContent", "innerText", "All of the above"],
    correctIndex: 3
  },
  {
    question: "Which event fires when a user clicks on an element?",
    options: ["hover", "keyup", "click", "change"],
    correctIndex: 2
  },
  {
    question: "Which method adds a new element to the end of an array?",
    options: ["push()", "add()", "append()", "insert()"],
    correctIndex: 0
  }
];

function initQuiz() {
  const quizContainer = document.getElementById("quizContainer");
  if (!quizContainer) return; // Not on quiz page

  const prevBtn = document.getElementById("prevQuestionBtn");
  const nextBtn = document.getElementById("nextQuestionBtn");
  const submitBtn = document.getElementById("submitQuizBtn");
  const progressBar = document.getElementById("quizProgressBar");
  const scoreboardSection = document.getElementById("scoreboardSection");
  const scoreboardTableBody = document.querySelector("#scoreboardTable tbody");
  const totalScoreText = document.getElementById("totalScoreText");

  let currentQuestionIndex = 0;
  const selectedAnswers = new Array(quizQuestions.length).fill(null);

  function updateProgress() {
    if (!progressBar) return;
    const progress = ((currentQuestionIndex + 1) / quizQuestions.length) * 100;
    progressBar.style.width = `${progress}%`;
  }

  function renderQuestion() {
    const q = quizQuestions[currentQuestionIndex];
    const selectedAnswer = selectedAnswers[currentQuestionIndex];

    const letters = ["A", "B", "C", "D"];

    quizContainer.innerHTML = "";

    const questionEl = document.createElement("div");
    questionEl.className = "quiz-question-text";
    questionEl.textContent = `${currentQuestionIndex + 1}. ${q.question}`;

    const optionsWrapper = document.createElement("div");
    optionsWrapper.className = "quiz-options";

    q.options.forEach((opt, index) => {
      const optionDiv = document.createElement("div");
      optionDiv.className = "quiz-option";
      optionDiv.dataset.index = String(index);
      if (selectedAnswer === index) {
        optionDiv.classList.add("selected");
      }

      const labelCircle = document.createElement("span");
      labelCircle.className = "label-circle";
      labelCircle.textContent = letters[index] || "";

      const textSpan = document.createElement("span");
      textSpan.textContent = opt;

      optionDiv.appendChild(labelCircle);
      optionDiv.appendChild(textSpan);
      optionsWrapper.appendChild(optionDiv);
    });

    quizContainer.appendChild(questionEl);
    quizContainer.appendChild(optionsWrapper);
  }

  function updateButtons() {
    if (prevBtn) {
      prevBtn.disabled = currentQuestionIndex === 0;
    }
    if (nextBtn && submitBtn) {
      const isLast = currentQuestionIndex === quizQuestions.length - 1;
      nextBtn.classList.toggle("hidden", isLast);
      submitBtn.classList.toggle("hidden", !isLast);
    }
  }

  function handleOptionClick(event) {
    const optionDiv = event.target.closest(".quiz-option");
    if (!optionDiv) return;

    const index = Number(optionDiv.dataset.index);
    selectedAnswers[currentQuestionIndex] = index;

    const siblings = quizContainer.querySelectorAll(".quiz-option");
    siblings.forEach((el) => el.classList.remove("selected"));
    optionDiv.classList.add("selected");
  }

  quizContainer.addEventListener("click", handleOptionClick);

  if (prevBtn) {
    prevBtn.addEventListener("click", () => {
      if (currentQuestionIndex > 0) {
        currentQuestionIndex -= 1;
        renderQuestion();
        updateProgress();
        updateButtons();
      }
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener("click", () => {
      if (currentQuestionIndex < quizQuestions.length - 1) {
        currentQuestionIndex += 1;
        renderQuestion();
        updateProgress();
        updateButtons();
      }
    });
  }

  if (submitBtn) {
    submitBtn.addEventListener("click", () => {
      // Build scoreboard
      if (!scoreboardSection || !scoreboardTableBody || !totalScoreText) return;

      scoreboardTableBody.innerHTML = "";
      let totalScore = 0;

      quizQuestions.forEach((q, index) => {
        const userAnswerIndex = selectedAnswers[index];
        const isCorrect = userAnswerIndex === q.correctIndex;
        if (isCorrect) totalScore += 1;

        const row = document.createElement("tr");
        row.classList.add(isCorrect ? "score-row-correct" : "score-row-incorrect");

        const qNumCell = document.createElement("td");
        qNumCell.textContent = String(index + 1);

        const questionCell = document.createElement("td");
        questionCell.textContent = q.question;

        const userAnswerCell = document.createElement("td");
        userAnswerCell.textContent =
          userAnswerIndex == null ? "Not answered" : q.options[userAnswerIndex];

        const correctAnswerCell = document.createElement("td");
        correctAnswerCell.textContent = q.options[q.correctIndex];

        const marksCell = document.createElement("td");
        marksCell.textContent = isCorrect ? "1" : "0";

        row.appendChild(qNumCell);
        row.appendChild(questionCell);
        row.appendChild(userAnswerCell);
        row.appendChild(correctAnswerCell);
        row.appendChild(marksCell);

        scoreboardTableBody.appendChild(row);
      });

      totalScoreText.textContent = `You scored ${totalScore} / ${quizQuestions.length}`;
      scoreboardSection.classList.remove("hidden");
      // Disable navigation after submission
      if (prevBtn) prevBtn.disabled = true;
      if (nextBtn) nextBtn.disabled = true;
      submitBtn.disabled = true;
    });
  }

  // Initial render
  renderQuestion();
  updateProgress();
  updateButtons();
}

// === Task 3: Mini Kanban Board ===

function initKanban() {
  const board = document.querySelector(".kanban-board");
  if (!board) return; // Not on kanban page

  const form = document.getElementById("kanbanForm");
  const titleInput = document.getElementById("taskTitleInput");
  const priorityInput = document.getElementById("taskPriorityInput");
  const todoColumn = document.getElementById("todoColumn");
  const inProgressColumn = document.getElementById("inProgressColumn");
  const doneColumn = document.getElementById("doneColumn");

  if (!form || !titleInput || !priorityInput || !todoColumn || !inProgressColumn || !doneColumn) {
    return;
  }

  let kanbanTasks = [];
  let draggedTaskId = null;

  function saveKanbanState() {
    try {
      localStorage.setItem("lab7_kanban_tasks", JSON.stringify(kanbanTasks));
    } catch (err) {
      // Ignore storage errors in restricted environments
    }
  }

  function findColumnElement(columnKey) {
    if (columnKey === "todo") return todoColumn;
    if (columnKey === "in-progress") return inProgressColumn;
    if (columnKey === "done") return doneColumn;
    return todoColumn;
  }

  function createTaskElement(task) {
    const taskEl = document.createElement("div");
    taskEl.className = `kanban-task priority-${task.priority}`;
    taskEl.draggable = true;
    taskEl.dataset.id = task.id;

    const main = document.createElement("div");
    main.className = "kanban-task-main";

    const titleSpan = document.createElement("span");
    titleSpan.className = "kanban-task-title";
    titleSpan.textContent = task.title;

    const badge = document.createElement("span");
    badge.className = "priority-badge";
    badge.textContent = task.priority.toUpperCase();

    main.appendChild(titleSpan);
    main.appendChild(badge);

    const deleteBtn = document.createElement("button");
    deleteBtn.className = "kanban-delete-btn";
    deleteBtn.type = "button";
    deleteBtn.textContent = "×";

    taskEl.appendChild(main);
    taskEl.appendChild(deleteBtn);

    taskEl.addEventListener("dragstart", () => {
      draggedTaskId = task.id;
      taskEl.classList.add("dragging");
    });

    taskEl.addEventListener("dragend", () => {
      draggedTaskId = null;
      taskEl.classList.remove("dragging");
    });

    return taskEl;
  }

  function renderTask(task) {
    const columnEl = findColumnElement(task.column);
    const taskEl = createTaskElement(task);
    columnEl.appendChild(taskEl);
  }

  function loadKanbanState() {
    try {
      const stored = localStorage.getItem("lab7_kanban_tasks");
      if (!stored) {
        // Seed with one example task for the lab description
        kanbanTasks = [
          {
            id: String(Date.now()),
            title: "Exam preparation",
            priority: "high",
            column: "todo"
          }
        ];
        kanbanTasks.forEach(renderTask);
        saveKanbanState();
        return;
      }
      kanbanTasks = JSON.parse(stored) || [];
      kanbanTasks.forEach(renderTask);
    } catch (err) {
      kanbanTasks = [];
    }
  }

  board.addEventListener("click", (event) => {
    const deleteBtn = event.target.closest(".kanban-delete-btn");
    if (!deleteBtn) return;
    const taskEl = deleteBtn.closest(".kanban-task");
    if (!taskEl) return;
    const id = taskEl.dataset.id;
    kanbanTasks = kanbanTasks.filter((t) => t.id !== id);
    taskEl.remove();
    saveKanbanState();
  });

  const columnBodies = board.querySelectorAll(".kanban-column-body");
  columnBodies.forEach((col) => {
    col.addEventListener("dragover", (event) => {
      event.preventDefault();
      col.classList.add("drag-over");
    });

    col.addEventListener("dragleave", () => {
      col.classList.remove("drag-over");
    });

    col.addEventListener("drop", () => {
      col.classList.remove("drag-over");
      if (!draggedTaskId) return;
      const taskEl = board.querySelector(`.kanban-task[data-id="${draggedTaskId}"]`);
      if (!taskEl) return;
      col.appendChild(taskEl);
      const columnKey = col.id === "todoColumn" ? "todo" : col.id === "inProgressColumn" ? "in-progress" : "done";
      kanbanTasks = kanbanTasks.map((t) =>
        t.id === draggedTaskId
          ? {
              ...t,
              column: columnKey
            }
          : t
      );
      saveKanbanState();
    });
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const title = titleInput.value.trim();
    const priority = priorityInput.value;
    if (!title) {
      titleInput.focus();
      return;
    }
    const newTask = {
      id: String(Date.now()),
      title,
      priority,
      column: "todo"
    };
    kanbanTasks.push(newTask);
    renderTask(newTask);
    saveKanbanState();
    titleInput.value = "";
    titleInput.focus();
  });

  loadKanbanState();
}

// === Task 4: Dynamic Table Generator ===

function initTableGenerator() {
  const form = document.getElementById("tableForm");
  if (!form) return; // Not on table page

  const rowsInput = document.getElementById("rowsInput");
  const colsInput = document.getElementById("colsInput");
  const tableContainer = document.getElementById("tableContainer");
  const errorText = document.getElementById("tableError");

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!rowsInput || !colsInput || !tableContainer || !errorText) return;

    const rows = Number(rowsInput.value);
    const cols = Number(colsInput.value);

    if (!Number.isInteger(rows) || !Number.isInteger(cols) || rows <= 0 || cols <= 0) {
      errorText.textContent = "Please enter valid positive integers for rows and columns.";
      return;
    }

    const maxSize = 30;
    if (rows > maxSize || cols > maxSize) {
      errorText.textContent = `Maximum allowed size is ${maxSize} x ${maxSize}.`;
      return;
    }

    errorText.textContent = "";
    tableContainer.innerHTML = "";

    const table = document.createElement("table");

    // Optional header row
    const thead = document.createElement("thead");
    const headerRow = document.createElement("tr");
    const headerCell = document.createElement("th");
    headerCell.colSpan = cols;
    headerCell.textContent = "Dynamic Table (row, col)";
    headerRow.appendChild(headerCell);
    thead.appendChild(headerRow);
    table.appendChild(thead);

    const tbody = document.createElement("tbody");

    for (let r = 1; r <= rows; r += 1) {
      const row = document.createElement("tr");
      row.className = r % 2 === 0 ? "row-even" : "row-odd";

      for (let c = 1; c <= cols; c += 1) {
        const cell = document.createElement("td");
        cell.textContent = `(${r}, ${c})`;

        // Hover effects using JavaScript (not CSS :hover)
        cell.addEventListener("mouseenter", () => {
          cell.dataset.originalBg = cell.style.backgroundColor || "";
          cell.dataset.originalColor = cell.style.color || "";
          cell.style.backgroundColor = "#facc15";
          cell.style.color = "#111827";
        });

        cell.addEventListener("mouseleave", () => {
          cell.style.backgroundColor = cell.dataset.originalBg || "";
          cell.style.color = cell.dataset.originalColor || "";
        });

        row.appendChild(cell);
      }

      tbody.appendChild(row);
    }

    table.appendChild(tbody);
    tableContainer.appendChild(table);
  });
}

// === Task 5: Nested Table with Sort & Search ===

const nestedTableStudents = [
  { id: 1, name: "Ali", courses: [{ name: "Math", score: 45 }, { name: "English", score: 72 }, { name: "Physics", score: 38 }] },
  { id: 2, name: "Sara", courses: [{ name: "Math", score: 88 }, { name: "Chemistry", score: 92 }, { name: "Biology", score: 55 }] },
  { id: 3, name: "Omar", courses: [{ name: "English", score: 42 }, { name: "History", score: 65 }, { name: "Geography", score: 78 }] },
  { id: 4, name: "Fatima", courses: [{ name: "Math", score: 95 }, { name: "Physics", score: 48 }, { name: "CS", score: 90 }] },
  { id: 5, name: "Hassan", courses: [{ name: "Chemistry", score: 33 }, { name: "Biology", score: 61 }, { name: "English", score: 70 }] }
];

function initNestedTable() {
  const tbody = document.getElementById("nestedTableBody");
  const table = document.getElementById("nestedTable");
  const searchInput = document.getElementById("studentSearchInput");
  if (!tbody || !table) return;

  let sortCol = null;
  let sortDir = "asc";
  let searchTerm = "";

  function filterStudents(students) {
    if (!searchTerm.trim()) return students;
    const q = searchTerm.trim().toLowerCase();
    return students.filter((s) => {
      const nameMatch = s.name.toLowerCase().includes(q);
      const courseMatch = s.courses.some((c) => c.name.toLowerCase().includes(q));
      return nameMatch || courseMatch;
    });
  }

  function getFlatRows(students) {
    const flat = [];
    students.forEach((student) => {
      student.courses.forEach((course, idx) => {
        flat.push({ student, course, isFirst: idx === 0 });
      });
    });
    return flat;
  }

  function sortFlatRows(flat, col, dir) {
    const mult = dir === "asc" ? 1 : -1;
    flat.sort((a, b) => {
      let va, vb;
      if (col === "name") {
        va = a.student.name;
        vb = b.student.name;
        return mult * (va.localeCompare(vb));
      }
      if (col === "course") {
        va = a.course.name;
        vb = b.course.name;
        return mult * (va.localeCompare(vb));
      }
      if (col === "score") {
        va = a.course.score;
        vb = b.course.score;
        return mult * (va - vb);
      }
      return 0;
    });
  }

  function renderTable() {
    const filtered = filterStudents([...nestedTableStudents]);
    let flat = getFlatRows(filtered);
    if (sortCol) {
      sortFlatRows(flat, sortCol, sortDir);
    }

    tbody.innerHTML = "";
    const studentToFirstRow = new Map();

    flat.forEach(({ student, course, isFirst }) => {
      if (isFirst) {
        const mainRow = tbody.insertRow();
        mainRow.className = "nested-student-row";
        mainRow.dataset.studentId = student.id;
        const cellName = mainRow.insertCell(0);
        cellName.colSpan = 1;
        cellName.innerHTML = `<button type="button" class="expand-btn" aria-label="Toggle courses">−</button> <strong>${escapeHtml(student.name)}</strong>`;
        const cellCourse = mainRow.insertCell(1);
        cellCourse.textContent = course.name;
        const cellScore = mainRow.insertCell(2);
        cellScore.textContent = course.score;
        if (course.score < 50) {
          mainRow.classList.add("score-low");
        }
        studentToFirstRow.set(student.id, { row: mainRow, count: 1 });
      } else {
        const prev = studentToFirstRow.get(student.id);
        const detailRow = tbody.insertRow();
        detailRow.className = "nested-detail-row";
        detailRow.dataset.studentId = student.id;
        const c1 = detailRow.insertCell(0);
        c1.textContent = "";
        const c2 = detailRow.insertCell(1);
        c2.textContent = course.name;
        const c3 = detailRow.insertCell(2);
        c3.textContent = course.score;
        if (course.score < 50) {
          detailRow.classList.add("score-low");
        }
        if (prev) prev.count += 1;
      }
    });

  }

  tbody.addEventListener("click", (e) => {
    const btn = e.target.closest(".expand-btn");
    if (!btn) return;
    const row = btn.closest("tr");
    const sid = row.dataset.studentId;
    const isExpanded = btn.textContent === "−";
    const nextRows = [];
    let r = row.nextElementSibling;
    while (r && r.dataset.studentId === sid && r.classList.contains("nested-detail-row")) {
      nextRows.push(r);
      r = r.nextElementSibling;
    }
    nextRows.forEach((r) => r.classList.toggle("hidden", isExpanded));
    btn.textContent = isExpanded ? "+" : "−";
  });

  function escapeHtml(s) {
    const div = document.createElement("div");
    div.textContent = s;
    return div.innerHTML;
  }

  table.querySelectorAll("th.sortable").forEach((th) => {
    th.addEventListener("click", () => {
      const col = th.dataset.sort;
      if (sortCol === col) sortDir = sortDir === "asc" ? "desc" : "asc";
      else sortDir = "asc";
      sortCol = col;
      table.querySelectorAll("th.sortable .sort-icon").forEach((span) => { span.textContent = ""; });
      const icon = th.querySelector(".sort-icon");
      if (icon) icon.textContent = sortDir === "asc" ? " ▲" : " ▼";
      renderTable();
    });
  });

  if (searchInput) {
    searchInput.addEventListener("input", () => {
      searchTerm = searchInput.value;
      renderTable();
    });
  }

  renderTable();
}

