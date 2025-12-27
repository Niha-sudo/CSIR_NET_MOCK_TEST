// DATA FOR ALL SECTIONS
const data = {
  A: [
    {
      q: "If 5 : x = 15 : 3, find x",
      options: ["1", "2", "3", "5"],
      answer: 3
    }
  ],
  B: [
    {
      q: "Powerhouse of the cell is:",
      options: ["Nucleus", "Mitochondria", "Ribosome", "ER"],
      answer: 1
    }
  ],
  C: [
    {
      q: "Experiment proving semi-conservative replication:",
      options: ["Griffith", "Hershey-Chase", "Meselson-Stahl", "Avery"],
      answer: 2
    }
  ]
};

let currentSection = "A";
let currentIndex = 0;

// Store responses
const responses = {
  A: {},
  B: {},
  C: {}
};

// LOAD QUESTION
function loadQuestion() {
  const qData = data[currentSection][currentIndex];

  document.getElementById("sectionTitle").innerText = "Part " + currentSection;
  document.getElementById("questionText").innerText = qData.q;

  qData.options.forEach((opt, i) => {
    document.getElementById("opt" + i).innerText = opt;
  });

  // Restore saved answer
  const saved = responses[currentSection][currentIndex];
  document.querySelectorAll("input[name='option']").forEach(radio => {
    radio.checked = saved == radio.value;
  });
}

// SAVE & NEXT
function saveAndNext() {
  const selected = document.querySelector("input[name='option']:checked");
  if (selected) {
    responses[currentSection][currentIndex] = selected.value;
  }

  alert("Answer Saved");
}

// CLEAR RESPONSE
function clearResponse() {
  delete responses[currentSection][currentIndex];
  document.querySelectorAll("input[name='option']").forEach(radio => {
    radio.checked = false;
  });
}

// MARK FOR REVIEW
function markReview() {
  alert("Marked for Review (logic will be added later)");
}

// SWITCH SECTION
function switchSection(sec) {
  currentSection = sec;
  currentIndex = 0;
  loadQuestion();
}

// INITIAL LOAD
loadQuestion();