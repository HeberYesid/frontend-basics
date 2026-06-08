/**
 * AcademiaPro - main.js
 * Lógica de formulario: validación, UX, accesibilidad
 * ============================================================
 */

"use strict";

/* ============================================================
   CONSTANTES Y CONFIGURACIÓN
   ============================================================ */

/** Mensajes de error personalizados por campo */
const ERROR_MESSAGES = {
  firstName: {
    valueMissing: "El nombre es obligatorio.",
    tooShort: "El nombre debe tener al menos 2 caracteres.",
  },
  lastName: {
    valueMissing: "El apellido es obligatorio.",
    tooShort: "El apellido debe tener al menos 2 caracteres.",
  },
  email: {
    valueMissing: "El correo electrónico es obligatorio.",
    typeMismatch: "Ingresa un correo electrónico válido (ej: tu@correo.com).",
  },
  password: {
    valueMissing: "La contraseña es obligatoria.",
    tooShort: "La contraseña debe tener mínimo 8 caracteres.",
  },
  confirmPassword: {
    valueMissing: "Confirma tu contraseña.",
    mismatch: "Las contraseñas no coinciden.",
  },
  birthDate: {
    valueMissing: "La fecha de nacimiento es obligatoria.",
    rangeUnderflow: "La fecha mínima permitida es el 01/01/1940.",
    rangeOverflow: "Debes haber nacido antes del 31/12/2010.",
  },
  phone: {
    valueMissing: "El teléfono es obligatorio.",
    patternMismatch: "Formato inválido. Usa: +57 300 123 4567 o 3001234567.",
  },
  country: {
    valueMissing: "Selecciona tu país de residencia.",
  },
  studyLevel: {
    valueMissing: "Selecciona tu nivel de estudios.",
  },
  experience: {
    rangeUnderflow: "El valor mínimo es 0 años.",
    rangeOverflow: "El valor máximo es 50 años.",
  },
  hoursPerWeek: {
    rangeUnderflow: "Mínimo 1 hora por semana.",
    rangeOverflow: "Máximo 168 horas (horas en una semana).",
  },
  website: {
    typeMismatch: "Ingresa una URL válida que empiece con https://",
  },
  interest: {
    valueMissing: "Selecciona tu área de interés principal.",
  },
  terms: {
    valueMissing: "Debes aceptar los términos y condiciones para continuar.",
  },
  ageConfirm: {
    valueMissing: "Debes confirmar que tienes al menos 14 años.",
  },
};

/** Lista de campos a trackear para la barra de progreso */
const TRACKABLE_FIELDS = [
  "firstName",
  "lastName",
  "birthDate",
  "phone",
  "country",
  "email",
  "password",
  "confirmPassword",
  "studyLevel",
  "interest",
  "terms",
  "ageConfirm",
];

/* ============================================================
   UTILIDADES
   ============================================================ */

/**
 * Obtiene el elemento de error asociado a un campo.
 * @param {string} fieldId
 * @returns {HTMLElement|null}
 */
const getErrorEl = (fieldId) => document.getElementById(`${fieldId}-error`);

/**
 * Muestra un mensaje de error en el campo indicado.
 * @param {HTMLElement} field
 * @param {string} message
 */
function showError(field, message) {
  field.classList.add("is-invalid");
  field.classList.remove("is-valid");
  field.setAttribute("aria-invalid", "true");

  const errEl = getErrorEl(field.id || field.name);
  if (errEl) {
    errEl.textContent = message;
  }

  // Shake animation
  const wrapper =
    field.closest(".field-group") || field.closest(".checkbox-option");
  if (wrapper) {
    wrapper.classList.remove("shake");
    void wrapper.offsetWidth; // reflow para reiniciar animación
    wrapper.classList.add("shake");
    setTimeout(() => wrapper.classList.remove("shake"), 450);
  }
}

/**
 * Limpia el error de un campo.
 * @param {HTMLElement} field
 */
function clearError(field) {
  field.classList.remove("is-invalid");
  field.classList.add("is-valid");
  field.setAttribute("aria-invalid", "false");

  const errEl = getErrorEl(field.id || field.name);
  if (errEl) errEl.textContent = "";
}

/**
 * Muestra un error en un contenedor genérico (no directamente un input).
 * @param {string} containerId - id del span de error
 * @param {string} message
 */
function showGenericError(containerId, message) {
  const errEl = document.getElementById(`${containerId}-error`);
  if (errEl) errEl.textContent = message;
}

function clearGenericError(containerId) {
  const errEl = document.getElementById(`${containerId}-error`);
  if (errEl) errEl.textContent = "";
}

/* ============================================================
   VALIDACIONES INDIVIDUALES
   ============================================================ */

/**
 * Valida un campo de texto/email/url/etc. estándar.
 * @param {HTMLInputElement|HTMLSelectElement} field
 * @returns {boolean}
 */
function validateField(field) {
  const id = field.id;
  const msgs = ERROR_MESSAGES[id] || {};
  const validity = field.validity;

  if (validity.valueMissing) {
    showError(field, msgs.valueMissing || "Este campo es obligatorio.");
    return false;
  }
  if (validity.typeMismatch) {
    showError(field, msgs.typeMismatch || "Formato inválido.");
    return false;
  }
  if (validity.tooShort) {
    showError(field, msgs.tooShort || "El valor es demasiado corto.");
    return false;
  }
  if (validity.patternMismatch) {
    showError(field, msgs.patternMismatch || "El formato no es válido.");
    return false;
  }
  if (validity.rangeUnderflow) {
    showError(field, msgs.rangeUnderflow || "El valor es demasiado bajo.");
    return false;
  }
  if (validity.rangeOverflow) {
    showError(field, msgs.rangeOverflow || "El valor es demasiado alto.");
    return false;
  }

  clearError(field);
  return true;
}

/**
 * Valida que las contraseñas coincidan.
 * @returns {boolean}
 */
function validatePasswordMatch() {
  const pw = document.getElementById("password");
  const cpw = document.getElementById("confirmPassword");

  if (!cpw.value) {
    showError(cpw, ERROR_MESSAGES.confirmPassword.valueMissing);
    return false;
  }
  if (pw.value !== cpw.value) {
    showError(cpw, ERROR_MESSAGES.confirmPassword.mismatch);
    return false;
  }
  clearError(cpw);
  return true;
}

/**
 * Valida el grupo de radio buttons.
 * @returns {boolean}
 */
function validateInterest() {
  const radios = document.querySelectorAll('input[name="interest"]');
  const isSelected = [...radios].some((r) => r.checked);
  if (!isSelected) {
    showGenericError("interest", ERROR_MESSAGES.interest.valueMissing);
    return false;
  }
  clearGenericError("interest");
  return true;
}

/**
 * Valida los checkboxes requeridos.
 * @returns {boolean}
 */
function validateTerms() {
  const terms = document.getElementById("terms");
  const ageConfirm = document.getElementById("ageConfirm");
  let isValid = true;

  if (!terms.checked) {
    showGenericError("terms", ERROR_MESSAGES.terms.valueMissing);
    isValid = false;
  } else {
    clearGenericError("terms");
  }

  if (!ageConfirm.checked) {
    // Usa el mismo contenedor de error para simplificar
    if (isValid)
      showGenericError("terms", ERROR_MESSAGES.ageConfirm.valueMissing);
    isValid = false;
  }

  return isValid;
}

/* ============================================================
   FORTALEZA DE CONTRASEÑA
   ============================================================ */

/**
 * Calcula la fortaleza de la contraseña (1-4).
 * @param {string} value
 * @returns {number}
 */
function getPasswordStrength(value) {
  if (!value) return 0;
  let score = 0;
  if (value.length >= 8) score++;
  if (/[a-z]/.test(value) && /[A-Z]/.test(value)) score++;
  if (/\d/.test(value)) score++;
  if (/[^a-zA-Z0-9]/.test(value)) score++;
  return score;
}

const STRENGTH_LABELS = {
  1: { text: "Débil", cls: "weak" },
  2: { text: "Regular", cls: "fair" },
  3: { text: "Buena", cls: "good" },
  4: { text: "Fuerte", cls: "strong" },
};

/**
 * Actualiza la UI del indicador de fortaleza.
 * @param {string} value
 */
function updatePasswordStrength(value) {
  const barsContainer = document.querySelector(".strength-bars");
  const label = document.getElementById("strengthLabel");
  const desc = document.getElementById("password-strength-desc");

  const score = getPasswordStrength(value);

  // Limpiar clases
  barsContainer.className = "strength-bars";

  if (!value) {
    label.textContent = "";
    label.className = "strength-label";
    desc.textContent = "";
    return;
  }

  barsContainer.classList.add(`strength-${score}`);
  const info = STRENGTH_LABELS[score] || STRENGTH_LABELS[1];
  label.textContent = info.text;
  label.className = `strength-label ${info.cls}`;
  desc.textContent = `Fortaleza de contraseña: ${info.text}`;
}

/* ============================================================
   BARRA DE PROGRESO
   ============================================================ */

/**
 * Calcula y actualiza el porcentaje de completitud del formulario.
 */
function updateProgress() {
  const form = document.getElementById("registrationForm");
  let completed = 0;

  TRACKABLE_FIELDS.forEach((id) => {
    const el = form.elements[id];
    if (!el) return;

    if (el.type === "radio") {
      const radios = form.querySelectorAll(`input[name="${id}"]`);
      if ([...radios].some((r) => r.checked)) completed++;
    } else if (el.type === "checkbox") {
      if (el.checked) completed++;
    } else if (el.value && el.value.trim() !== "") {
      completed++;
    }
  });

  const pct = Math.round((completed / TRACKABLE_FIELDS.length) * 100);
  const fill = document.getElementById("progressFill");
  const text = document.getElementById("progressText");

  fill.style.width = `${pct}%`;
  fill.closest(".progress-bar").setAttribute("aria-valuenow", pct);
  text.textContent = `${pct}% completado`;
}

/* ============================================================
   CONTADOR DE CARACTERES (TEXTAREA)
   ============================================================ */

function initCharCounter() {
  const textarea = document.getElementById("bio");
  const counter = document.getElementById("bio-counter");
  const MAX = parseInt(textarea.getAttribute("maxlength")) || 500;

  function update() {
    const len = textarea.value.length;
    counter.textContent = `${len} / ${MAX}`;
    counter.classList.remove("near-limit", "at-limit");
    if (len >= MAX) counter.classList.add("at-limit");
    else if (len >= MAX * 0.85) counter.classList.add("near-limit");
  }

  textarea.addEventListener("input", update);
  update();
}

/* ============================================================
   TOGGLE DE CONTRASEÑA
   ============================================================ */

function initTogglePassword() {
  const toggles = [
    { btn: "togglePassword", input: "password" },
    { btn: "toggleConfirmPassword", input: "confirmPassword" },
  ];

  toggles.forEach(({ btn, input }) => {
    const button = document.getElementById(btn);
    const field = document.getElementById(input);
    if (!button || !field) return;

    button.addEventListener("click", () => {
      const isHidden = field.type === "password";
      field.type = isHidden ? "text" : "password";
      button.setAttribute("aria-pressed", isHidden ? "true" : "false");
      button.setAttribute(
        "aria-label",
        isHidden ? "Ocultar contraseña" : "Mostrar contraseña",
      );
      button.querySelector("span").textContent = isHidden ? "🙈" : "👁️";
    });
  });
}

/* ============================================================
   VALIDACIÓN EN TIEMPO REAL (blur / input)
   ============================================================ */

function initRealtimeValidation() {
  const form = document.getElementById("registrationForm");

  // Campos de texto, email, url, tel, date, number, select
  const standardFields = [
    "firstName",
    "lastName",
    "email",
    "password",
    "birthDate",
    "phone",
    "country",
    "studyLevel",
    "experience",
    "hoursPerWeek",
    "website",
  ];

  standardFields.forEach((id) => {
    const el = document.getElementById(id);
    if (!el) return;

    // Validar al perder el foco
    el.addEventListener("blur", () => {
      validateField(el);
      if (id === "password") updatePasswordStrength(el.value);
      if (id === "confirmPassword") validatePasswordMatch();
      updateProgress();
    });

    // Para password también actualizar fortaleza mientras se escribe
    if (id === "password") {
      el.addEventListener("input", () => {
        updatePasswordStrength(el.value);
        updateProgress();
      });
    }

    // Limpiar error mientras se escribe (si ya tenía error)
    el.addEventListener("input", () => {
      if (el.classList.contains("is-invalid")) {
        if (el.checkValidity()) clearError(el);
      }
      updateProgress();
    });
  });

  // Radio buttons
  document.querySelectorAll('input[name="interest"]').forEach((radio) => {
    radio.addEventListener("change", () => {
      validateInterest();
      updateProgress();

      // Estilo visual highlight
      document.querySelectorAll(".radio-option").forEach((opt) => {
        opt.classList.remove("newly-selected");
      });
      radio.closest(".radio-option").classList.add("newly-selected");
    });
  });

  // Checkboxes
  [
    "terms",
    "ageConfirm",
    "notifications",
    "newsletter",
    "shareProgress",
  ].forEach((id) => {
    const el = document.getElementById(id);
    if (el) {
      el.addEventListener("change", () => {
        if (["terms", "ageConfirm"].includes(id)) validateTerms();
        updateProgress();
      });
    }
  });

  // confirmPassword: validar en tiempo real al escribir
  const cpw = document.getElementById("confirmPassword");
  if (cpw) {
    cpw.addEventListener("input", () => {
      if (cpw.value && document.getElementById("password").value) {
        validatePasswordMatch();
      }
      updateProgress();
    });
  }
}

/* ============================================================
   ENVÍO DEL FORMULARIO
   ============================================================ */

function initFormSubmit() {
  const form = document.getElementById("registrationForm");
  const submit = document.getElementById("submitBtn");
  const modal = document.getElementById("successModal");
  const modalClose = document.getElementById("modalClose");

  form.addEventListener("submit", async (e) => {
    e.preventDefault();

    // Ejecutar todas las validaciones
    let isValid = true;

    [
      "firstName",
      "lastName",
      "email",
      "password",
      "birthDate",
      "phone",
      "country",
      "studyLevel",
      "experience",
      "hoursPerWeek",
      "website",
    ].forEach((id) => {
      const el = document.getElementById(id);
      if (el && !validateField(el)) isValid = false;
    });

    if (!validatePasswordMatch()) isValid = false;
    if (!validateInterest()) isValid = false;
    if (!validateTerms()) isValid = false;

    if (!isValid) {
      // Scroll al primer error
      const firstError = form.querySelector(
        '.is-invalid, [aria-invalid="true"]',
      );
      if (firstError) {
        firstError.scrollIntoView({ behavior: "smooth", block: "center" });
        firstError.focus();
      }

      // Anuncio para lectores de pantalla
      announceToSR(
        "Hay errores en el formulario. Por favor revisa los campos marcados.",
      );
      return;
    }

    // Simular envío
    submit.classList.add("is-loading");
    submit.setAttribute("aria-busy", "true");

    await new Promise((resolve) => setTimeout(resolve, 1500));

    submit.classList.remove("is-loading");
    submit.setAttribute("aria-busy", "false");

    // Mostrar modal de éxito
    modal.hidden = false;
    document.getElementById("modalClose").focus();
    announceToSR("¡Cuenta creada exitosamente! Revisa tu correo electrónico.");
  });

  // Cerrar modal
  if (modalClose) {
    modalClose.addEventListener("click", () => {
      modal.hidden = true;
      form.reset();
      document.getElementById("progressFill").style.width = "0%";
      document.getElementById("progressText").textContent = "0% completado";
      updatePasswordStrength("");
      document.getElementById("bio-counter").textContent = "0 / 500";
      document.getElementById("firstName").focus();

      // Limpiar estados
      form.querySelectorAll(".is-valid, .is-invalid").forEach((el) => {
        el.classList.remove("is-valid", "is-invalid");
      });
    });
  }

  // Cerrar modal con Escape
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !modal.hidden) {
      modal.hidden = true;
      submit.focus();
    }
  });

  // Cerrar al clic en el overlay
  modal.addEventListener("click", (e) => {
    if (e.target === modal) modal.hidden = true;
  });
}

/* ============================================================
   ANUNCIO A LECTORES DE PANTALLA (live region programático)
   ============================================================ */

let srAnnouncer = null;

function initSRAnnouncer() {
  srAnnouncer = document.createElement("div");
  srAnnouncer.setAttribute("aria-live", "assertive");
  srAnnouncer.setAttribute("aria-atomic", "true");
  srAnnouncer.className = "sr-only";
  srAnnouncer.id = "sr-announcer";
  document.body.appendChild(srAnnouncer);
}

function announceToSR(message) {
  if (!srAnnouncer) return;
  srAnnouncer.textContent = "";
  requestAnimationFrame(() => {
    srAnnouncer.textContent = message;
  });
}

/* ============================================================
   HIGHLIGHT ANIMADO EN FIELDSETS (Intersection Observer)
   ============================================================ */

function initFieldsetObserver() {
  if (!("IntersectionObserver" in window)) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.style.opacity = "1";
          entry.target.style.transform = "translateY(0)";
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1 },
  );

  document.querySelectorAll(".form-fieldset").forEach((fs, i) => {
    fs.style.opacity = "0";
    fs.style.transform = "translateY(20px)";
    fs.style.transition = `opacity 0.5s ${i * 0.1}s ease, transform 0.5s ${i * 0.1}s ease`;
    observer.observe(fs);
  });
}

/* ============================================================
   INICIALIZACIÓN PRINCIPAL
   ============================================================ */

document.addEventListener("DOMContentLoaded", () => {
  initSRAnnouncer();
  initCharCounter();
  initTogglePassword();
  initRealtimeValidation();
  initFormSubmit();
  initFieldsetObserver();
  updateProgress();
});
