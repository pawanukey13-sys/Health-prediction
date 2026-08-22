console.log("js loaded");

/* =========================================================
   Theme toggle — persisted, respects system preference on first visit
   ========================================================= */
(function initTheme(){
  const stored = localStorage.getItem("theme");
  const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  const initial = stored || (prefersDark ? "dark" : "light");
  document.documentElement.setAttribute("data-theme", initial);

  window.addEventListener("DOMContentLoaded", () => {
    const toggle = document.getElementById("theme-toggle");
    if (!toggle) return;
    toggle.setAttribute("aria-pressed", initial === "dark");
    toggle.addEventListener("click", () => {
      const current = document.documentElement.getAttribute("data-theme");
      const next = current === "dark" ? "light" : "dark";
      document.documentElement.setAttribute("data-theme", next);
      localStorage.setItem("theme", next);
      toggle.setAttribute("aria-pressed", next === "dark");
    });
  });
})();

/* =========================================================
   Shared result-rendering helper (lab-report style readout)
   ========================================================= */
function renderResult(boxId, { state, statusLabel, resultLabel, confidence, errorText }) {
  const box = document.getElementById(boxId);
  if (!box) return;

  box.classList.add("visible");
  box.classList.remove("state-ok", "state-danger", "state-error");
  box.classList.add(`state-${state}`);

  if (state === "error") {
    box.innerHTML = `
      <div class="result-head">
        <span>Result</span>
        <span class="result-pill">Error</span>
      </div>
      <div class="result-body">
        <p class="result-error-text">${errorText}</p>
      </div>`;
    return;
  }

  box.innerHTML = `
    <div class="result-head">
      <span>Result</span>
      <span class="result-pill">${statusLabel}</span>
    </div>
    <div class="result-body">
      <div class="result-label">${resultLabel}</div>
      <div class="confidence-row">
        <div class="confidence-track">
          <div class="confidence-fill" style="width:${confidence}%"></div>
        </div>
        <div class="confidence-value">${confidence}%</div>
      </div>
    </div>`;
}

/* Simple required-field guard so blank inputs don't silently become 0/NaN */
function fieldsAreFilled(ids) {
  for (const id of ids) {
    const el = document.getElementById(id);
    if (!el || el.value.trim() === "") return false;
  }
  return true;
}

/* =========================================================
   Heart
   ========================================================= */
function predictHeart() {
  const requiredIds = ["age", "trestbps", "chol", "thalch", "oldpeak"];
  if (!fieldsAreFilled(requiredIds)) {
    renderResult("heart_result", { state: "error", errorText: "Please fill in every field before predicting." });
    return;
  }

  let data = {
    age: parseFloat(document.getElementById("age").value),
    sex: document.getElementById("sex").value,
    cp: document.getElementById("cp").value,
    trestbps: Number(document.getElementById("trestbps").value),
    chol: Number(document.getElementById("chol").value),
    fbs: document.getElementById("fbs").value,
    restecg: document.getElementById("restecg").value,
    thalch: Number(document.getElementById("thalch").value),
    exang: document.getElementById("exang").value,
    oldpeak: Number(document.getElementById("oldpeak").value),
    slope: document.getElementById("slope").value,
    ca: document.getElementById("ca").value,
    thal: document.getElementById("thal").value
  };

  fetch("/predict_heart", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data)
  })
    .then(response => {
      if (!response.ok) throw new Error("Server error");
      return response.json();
    })
    .then(result => {
      if (result.prediction !== undefined) {
        const detected = result.prediction.toLowerCase().includes("disease detected") && !result.prediction.toLowerCase().startsWith("no");
        renderResult("heart_result", {
          state: detected ? "danger" : "ok",
          statusLabel: detected ? "Detected" : "Not detected",
          resultLabel: result.prediction,
          confidence: result.probablity
        });
      } else {
        renderResult("heart_result", { state: "error", errorText: result.error });
      }
    })
    .catch(err => {
      renderResult("heart_result", { state: "error", errorText: err.message });
    });
}

/* =========================================================
   Diabetes
   ========================================================= */
function Diabetespredict() {
  const requiredIds = ["Pregnancies", "Glucose", "BloodPressure", "SkinThickness", "Insulin", "BMI", "DiabetesPedigreeFunction", "Diabetes_Age"];
  if (!fieldsAreFilled(requiredIds)) {
    renderResult("Diabetes_result", { state: "error", errorText: "Please fill in every field before predicting." });
    return;
  }

  let data = {
    Pregnancies: Number(document.getElementById("Pregnancies").value),
    Glucose: Number(document.getElementById("Glucose").value),
    BloodPressure: Number(document.getElementById("BloodPressure").value),
    SkinThickness: Number(document.getElementById("SkinThickness").value),
    Insulin: Number(document.getElementById("Insulin").value),
    BMI: Number(document.getElementById("BMI").value),
    DiabetesPedigreeFunction: Number(document.getElementById("DiabetesPedigreeFunction").value),
    Diabetes_Age: parseFloat(document.getElementById("Diabetes_Age").value)
  };

  fetch("/predict_diabetes", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data)
  })
    .then(response => {
      if (!response.ok) throw new Error("Server error");
      return response.json();
    })
    .then(result => {
      if (result.prediction !== undefined) {
        const detected = !result.prediction.toLowerCase().startsWith("no");
        renderResult("Diabetes_result", {
          state: detected ? "danger" : "ok",
          statusLabel: detected ? "Detected" : "Not detected",
          resultLabel: result.prediction,
          confidence: result.probablity
        });
      } else {
        renderResult("Diabetes_result", { state: "error", errorText: result.error });
      }
    })
    .catch(err => {
      renderResult("Diabetes_result", { state: "error", errorText: err.message });
    });
}

/* =========================================================
   Liver
   ========================================================= */
function liverpredict() {
  const requiredIds = ["liver_Age", "Total_Bilirubin", "Direct_Bilirubin", "Alkaline_Phosphotase", "Alamine_Aminotransferase", "Aspartate_Aminotransferase", "Total_Protiens", "Albumin", "Albumin_and_Globulin_Ratio"];
  if (!fieldsAreFilled(requiredIds)) {
    renderResult("liver_result", { state: "error", errorText: "Please fill in every field before predicting." });
    return;
  }

  let data = {
    liver_Age: parseFloat(document.getElementById("liver_Age").value),
    Gender: document.getElementById("Gender").value,
    Total_Bilirubin: Number(document.getElementById("Total_Bilirubin").value),
    Direct_Bilirubin: Number(document.getElementById("Direct_Bilirubin").value),
    Alkaline_Phosphotase: Number(document.getElementById("Alkaline_Phosphotase").value),
    Alamine_Aminotransferase: Number(document.getElementById("Alamine_Aminotransferase").value),
    Aspartate_Aminotransferase: Number(document.getElementById("Aspartate_Aminotransferase").value),
    Total_Protiens: Number(document.getElementById("Total_Protiens").value),
    Albumin: Number(document.getElementById("Albumin").value),
    Albumin_and_Globulin_Ratio: Number(document.getElementById("Albumin_and_Globulin_Ratio").value)
  };

  fetch("/predict_liver_disease", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data)
  })
    .then(response => {
      if (!response.ok) throw new Error("Server error");
      return response.json();
    })
    .then(result => {
      if (result.prediction !== undefined) {
        const detected = !result.prediction.toLowerCase().startsWith("no");
        renderResult("liver_result", {
          state: detected ? "danger" : "ok",
          statusLabel: detected ? "Detected" : "Not detected",
          resultLabel: result.prediction,
          confidence: result.probablity
        });
      } else {
        renderResult("liver_result", { state: "error", errorText: result.error });
      }
    })
    .catch(err => {
      renderResult("liver_result", { state: "error", errorText: err.message });
    });
}

/* =========================================================
   Mental health
   ========================================================= */
function mentalpredict() {
  const requiredIds = ["gender", "mental_Age", "course", "year", "CGPA", "Marital_status", "Anxiety", "treatment"];
  if (!fieldsAreFilled(requiredIds)) {
    renderResult("mental_model", { state: "error", errorText: "Please fill in every field before predicting." });
    return;
  }

  let data = {
    gender: document.getElementById("gender").value,
    mental_Age: parseFloat(document.getElementById("mental_Age").value),
    course: document.getElementById("course").value,
    year: document.getElementById("year").value,
    CGPA: document.getElementById("CGPA").value,
    Marital_status: document.getElementById("Marital_status").value,
    Anxiety: document.getElementById("Anxiety").value,
    treatment: document.getElementById("treatment").value
  };

  fetch("/predict_mental_disease", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data)
  })
    .then(response => {
      if (!response.ok) throw new Error("Server error");
      return response.json();
    })
    .then(result => {
      if (result.prediction !== undefined) {
        const detected = !result.prediction.toLowerCase().startsWith("no");
        renderResult("mental_model", {
          state: detected ? "danger" : "ok",
          statusLabel: detected ? "Detected" : "Not detected",
          resultLabel: result.prediction,
          confidence: result.probablity
        });
      } else {
        renderResult("mental_model", { state: "error", errorText: result.error });
      }
    })
    .catch(err => {
      renderResult("mental_model", { state: "error", errorText: err.message });
    });
}