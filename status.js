// Load reports from localStorage
function loadReports() {
  return JSON.parse(localStorage.getItem("sheReports") || "[]");
}

document.getElementById("checkBtn").addEventListener("click", function () {
  const id = document.getElementById("complaintIdInput").value.trim();
  const result = document.getElementById("result");

  if (!id) {
    result.style.display = "block";
    result.innerHTML = `<span style="color:#c2185b;">Please enter a Complaint ID</span>`;
    return;
  }

  const reports = loadReports();
  const report = reports.find(r => r.id === id);

  if (!report) {
    result.style.display = "block";
    result.innerHTML = `<span style="color:#c2185b;">No complaint found with ID: <strong>${id}</strong></span>`;
    return;
  }

  // ✅ If found — show details
  result.style.display = "block";
  result.innerHTML = `
      <p><strong>Complaint ID:</strong> ${report.id}</p>
      <p><strong>Topic:</strong> ${report.topic}</p>
      <p><strong>Date:</strong> ${new Date(report.createdAt).toLocaleString()}</p>
      <p><strong>Status:</strong> ${report.status}</p>
  `;
});


function checkStatus() {
    const compId = document.getElementById("compIdInput").value.trim();
    const resultEl = document.getElementById("statusResult");

    if (!compId) {
        resultEl.textContent = "⚠ Please enter a Complaint ID.";
        resultEl.style.color = "red";
        return;
    }

    // Load saved complaints
    const reports = JSON.parse(localStorage.getItem("sheReports") || "[]");

    // Find complaint
    const found = reports.find(r => r.id === compId);

    if (!found) {
        resultEl.innerHTML = `❌ No complaint found for ID <b>${compId}</b>`;
        resultEl.style.color = "red";
        return;
    }

    // Display details
    resultEl.innerHTML = `
        ✅ <b>Complaint Found!</b><br><br>
        <b>ID:</b> ${found.id}<br>
        <b>Status:</b> ${found.status}<br>
        <b>Topic:</b> ${found.topic}<br>
        <b>Date:</b> ${new Date(found.createdAt).toLocaleString()}<br>
        <b>Message:</b> ${found.message}
    `;
    resultEl.style.color = "green";
}
