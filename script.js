const form = document.getElementById("admissionForm");
const statusBox = document.getElementById("status");

function getData() {
  return {
    "Full Name": document.getElementById("fullName").value.trim(),
    "Father / Guardian Name": document.getElementById("fatherName").value.trim(),
    "Date of Birth": document.getElementById("dob").value,
    "Gender": document.getElementById("gender").value,
    "Class Applying For": document.getElementById("className").value,
    "Previous School": document.getElementById("previousSchool").value.trim(),
    "Mobile Number": document.getElementById("phone").value.trim(),
    "Email": document.getElementById("email").value.trim(),
    "CNIC / B-Form": document.getElementById("cnic").value.trim(),
    "Occupation": document.getElementById("occupation").value.trim(),
    "Home Address": document.getElementById("address").value.trim(),
    "Emergency Contact": document.getElementById("emergency").value.trim(),
    "How did you hear about us": document.getElementById("source").value
  };
}

function downloadFile() {
  const data = getData();
  const lines = [
    "NOBLE SMART ACADEMY",
    "STUDENT ADMISSION FORM",
    "================================",
    ...Object.entries(data).map(([key, value]) => `${key}: ${value || "Not provided"}`)
  ];
  const blob = new Blob([lines.join("\n")], {type:"text/plain;charset=utf-8"});
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "Noble-Smart-Academy-Admission.txt";
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}

form.addEventListener("submit", (e) => {
  e.preventDefault();
  if (!form.checkValidity()) {
    form.reportValidity();
    return;
  }
  downloadFile();
  statusBox.textContent = "Admission form completed successfully. Your file has been downloaded.";
  statusBox.style.color = "#0f766e";
});

document.getElementById("downloadBtn").addEventListener("click", () => {
  if (!form.checkValidity()) {
    form.reportValidity();
    return;
  }
  downloadFile();
});

document.getElementById("printBtn").addEventListener("click", () => window.print());

form.addEventListener("reset", () => {
  statusBox.textContent = "";
});
