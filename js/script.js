let jobs = [
  { id: 1, company: "Mobile First Corp", role: "React Native Developer", status: "not-applied" },
  { id: 2, company: "WebFlow Agency", role: "Web Designer", status: "not-applied" },
  { id: 3, company: "DataViz Solutions", role: "Data Specialist", status: "not-applied" },
  { id: 4, company: "CloudFirst Inc", role: "Backend Developer", status: "not-applied" },
  { id: 5, company: "Innovatech Labs", role: "UI/UX Expert", status: "not-applied" },
  { id: 6, company: "MegaCorp", role: "JS Developer", status: "not-applied" },
  { id: 7, company: "StartupXYZ", role: "Full Stack Engineer", status: "not-applied" },
  { id: 8, company: "TechCorp Industries", role: "Senior Frontend Dev", status: "not-applied" }
];

let currentFilter = "all";

const container = document.getElementById("jobContainer");
const totalCount = document.getElementById("totalCount");
const interviewCount = document.getElementById("interviewCount");
const rejectedCount = document.getElementById("rejectedCount");
const jobCountText = document.getElementById("jobCountText");
const emptyState = document.getElementById("emptyState");

function updateDashboard() {
  totalCount.textContent = jobs.length;
  interviewCount.textContent = jobs.filter(j => j.status === "interview").length;
  rejectedCount.textContent = jobs.filter(j => j.status === "rejected").length;
}

function renderJobs() {
  container.innerHTML = "";

  let filtered =
    currentFilter === "all"
      ? jobs
      : jobs.filter(j => j.status === currentFilter);

  jobCountText.textContent = filtered.length + " jobs";

  if (filtered.length === 0) {
    emptyState.classList.remove("hidden");
  } else {
    emptyState.classList.add("hidden");
  }

  filtered.forEach(job => {
    const div = document.createElement("div");
    div.className = "job-card";

    div.innerHTML = `
      <span class="delete" onclick="deleteJob(${job.id})">✖</span>
      <h4>${job.company}</h4>
      <p>${job.role}</p>
      <span class="status ${job.status}">
        ${job.status.toUpperCase()}
      </span>
      <div class="actions">
        <button class="btn-interview" onclick="changeStatus(${job.id}, 'interview')">INTERVIEW</button>
        <button class="btn-reject" onclick="changeStatus(${job.id}, 'rejected')">REJECTED</button>
      </div>
    `;

    container.appendChild(div);
  });

  updateDashboard();
}

function changeStatus(id, newStatus) {
  const job = jobs.find(j => j.id === id);
  if (job) job.status = newStatus;
  renderJobs();
}

function deleteJob(id) {
  jobs = jobs.filter(j => j.id !== id);
  renderJobs();
}

document.querySelectorAll(".tab").forEach(tab => {
  tab.addEventListener("click", () => {
    document.querySelectorAll(".tab").forEach(t => t.classList.remove("active"));
    tab.classList.add("active");
    currentFilter = tab.dataset.filter;
    renderJobs();
  });
});

renderJobs();