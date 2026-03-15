import { HistorySection } from "./types";

export const HISTORY_SECTIONS: HistorySection[] = [
  {
    id: "biodata",
    label: "Biodata",
    icon: "👤",
    color: "#1a3a5c",
    accent: "#4a9eda",
    subsections: [
      {
        title: "Patient Details",
        fields: [
          { id: "name", label: "Full Name", type: "text", placeholder: "Patient name" },
          { id: "age", label: "Age", type: "number", placeholder: "Years" },
          { id: "gender", label: "Gender", type: "select", options: ["Male", "Female", "Other"] },
          { id: "occupation", label: "Occupation", type: "text", placeholder: "Patient's job" },
          { id: "marital_status", label: "Marital Status", type: "select", options: ["Single", "Married", "Divorced", "Widowed"] },
          { id: "address", label: "Address / Region", type: "text", placeholder: "City / Area" },
          { id: "religion", label: "Religion", type: "text", placeholder: "Optional" },
          { id: "informant", label: "Informant", type: "select", options: ["Patient (reliable)", "Patient (unreliable)", "Relative", "Carer", "Notes only"] },
          { id: "date", label: "Date of Presentation", type: "date" },
        ],
      },
    ],
  },
  {
    id: "presenting_complaint",
    label: "Presenting Complaint",
    icon: "💬",
    color: "#2d1b4e",
    accent: "#9b59b6",
    subsections: [
      {
        title: "Chief Complaint",
        fields: [
          { id: "pc_main", label: "Main Complaint (in patient's own words)", type: "textarea", placeholder: "e.g. 'Pain in my right side for 3 days'" },
          { id: "pc_duration", label: "Duration", type: "text", placeholder: "e.g. 3 days, 2 weeks, 6 months" },
          { id: "pc_onset", label: "Mode of Onset", type: "select", options: ["Sudden / Acute", "Gradual / Insidious", "Intermittent", "Progressive"] },
        ],
      },
      {
        title: "Additional Complaints",
        fields: [
          { id: "pc2", label: "2nd Complaint", type: "text", placeholder: "e.g. vomiting" },
          { id: "pc2_duration", label: "Duration", type: "text", placeholder: "Duration" },
          { id: "pc3", label: "3rd Complaint", type: "text", placeholder: "e.g. fever" },
          { id: "pc3_duration", label: "Duration", type: "text", placeholder: "Duration" },
          { id: "pc4", label: "4th Complaint", type: "text", placeholder: "e.g. loss of appetite" },
          { id: "pc4_duration", label: "Duration", type: "text", placeholder: "Duration" },
        ],
      },
    ],
  },
  {
    id: "hopc",
    label: "HOPC — SOCRATES",
    icon: "🔬",
    color: "#1a4a3a",
    accent: "#27ae60",
    subsections: [
      {
        title: "S — Site",
        fields: [
          { id: "site_location", label: "Site of Complaint", type: "select", options: ["Epigastric", "Right Upper Quadrant", "Left Upper Quadrant", "Right Iliac Fossa", "Left Iliac Fossa", "Hypogastrium", "Umbilical", "Generalised Abdomen", "Right Loin / Flank", "Left Loin / Flank", "Right Chest", "Left Chest", "Neck", "Right Arm", "Left Arm", "Right Leg", "Left Leg", "Perineum / Groin", "Back", "Multiple Sites"] },
          { id: "site_localised", label: "Localised or Diffuse?", type: "select", options: ["Localised to one point", "Localised to one quadrant", "Diffuse / Generalised", "Starts localised then spreads"] },
          { id: "site_notes", label: "Additional Site Notes", type: "text", placeholder: "Any specific description of location" },
        ],
      },
      {
        title: "O — Onset",
        fields: [
          { id: "onset_speed", label: "Speed of Onset", type: "select", options: ["Sudden / Instantaneous", "Within minutes", "Within hours", "Over days", "Over weeks", "Over months", "Insidious (years)"] },
          { id: "onset_trigger", label: "Precipitating Factor", type: "select", options: ["None identified", "After eating / meal", "After fatty food", "After alcohol", "After trauma / injury", "After exercise", "After lifting", "After stress", "After sexual intercourse", "After bowel movement", "After urination", "Woke from sleep", "Other"] },
          { id: "onset_trigger_other", label: "If Other — specify", type: "text", placeholder: "Describe trigger" },
        ],
      },
      {
        title: "C — Character",
        fields: [
          { id: "char_type", label: "Character of Pain", type: "select", options: ["Colicky (comes and goes in waves)", "Constant dull ache", "Sharp / stabbing", "Burning", "Cramping", "Gnawing", "Throbbing / pulsatile", "Pressure / squeezing", "Tearing", "Shooting", "No pain — other symptom"] },
          { id: "char_quality", label: "Additional Quality Description", type: "text", placeholder: "Patient's own description of pain quality" },
        ],
      },
      {
        title: "R — Radiation",
        fields: [
          { id: "radiation", label: "Does Pain Radiate?", type: "select", options: ["No radiation", "To right shoulder / tip", "To left shoulder / tip", "To both shoulders", "To back / interscapular", "To loin / flank", "To groin / scrotum", "To inner thigh", "To perineum", "To jaw / left arm (cardiac!)", "To epigastrium", "To umbilicus", "Circumferential / band-like", "Radiates downward", "Other"] },
          { id: "radiation_notes", label: "Radiation Notes", type: "text", placeholder: "Additional radiation description" },
        ],
      },
      {
        title: "A — Associated Symptoms",
        fields: [
          { id: "assoc_nausea", label: "Nausea", type: "select", options: ["Absent", "Present", "Severe"] },
          { id: "assoc_vomit", label: "Vomiting", type: "select", options: ["Absent", "Present — food contents", "Present — bilious (green)", "Present — blood (haematemesis)", "Present — coffee ground", "Present — faeculent", "Projectile"] },
          { id: "assoc_bowel", label: "Bowel Habit Change", type: "select", options: ["No change", "Constipation", "Diarrhoea", "Alternating", "Absolute constipation (no flatus)", "Blood in stool", "Melaena", "Mucus in stool", "Pale / steatorrhoea"] },
          { id: "assoc_urinary", label: "Urinary Symptoms", type: "select", options: ["None", "Dysuria", "Haematuria", "Frequency / urgency", "Retention / poor stream", "Pneumaturia", "Loin pain"] },
          { id: "assoc_fever", label: "Fever", type: "select", options: ["Absent", "Low grade (<38.5°C)", "High grade (>38.5°C)", "Swinging fever (abscess)", "Rigors / chills"] },
          { id: "assoc_jaundice", label: "Jaundice", type: "select", options: ["Absent", "Present — mild", "Present — deep", "Fluctuating", "Associated pale stools + dark urine"] },
          { id: "assoc_dysphagia", label: "Dysphagia", type: "select", options: ["Absent", "To solids only", "To solids then liquids", "To liquids also", "Odynophagia (painful swallowing)", "Regurgitation"] },
          { id: "assoc_distension", label: "Abdominal Distension", type: "select", options: ["Absent", "Mild", "Moderate", "Severe / tense", "Associated with visible peristalsis"] },
          { id: "assoc_mass", label: "Lump / Mass Noticed", type: "select", options: ["None", "Patient noticed lump", "Increasing in size", "Painful lump", "Painless lump", "Reducible lump", "Irreducible lump"] },
          { id: "assoc_bleeding", label: "External Bleeding", type: "select", options: ["None", "Wound bleeding", "Haematuria", "Haemoptysis", "Per rectal bleeding", "Vaginal bleeding", "From skin lesion"] },
        ],
      },
      {
        title: "T — Timing",
        fields: [
          { id: "timing_pattern", label: "Timing Pattern", type: "select", options: ["Constant since onset", "Intermittent episodes", "Progressive worsening", "Episodic (comes and goes)", "Diurnal variation (worse at specific time)", "Post-prandial (after meals)", "Nocturnal (wakes from sleep)", "Related to menstrual cycle", "Random"] },
          { id: "timing_duration_episode", label: "Duration of Each Episode", type: "select", options: ["Seconds", "Minutes", "Hours", "Days", "Constant", "Variable"] },
          { id: "timing_frequency", label: "Frequency of Episodes", type: "select", options: ["First episode", "Daily", "Weekly", "Monthly", "Infrequent / occasional", "Constant"] },
        ],
      },
      {
        title: "E — Exacerbating & Relieving Factors",
        fields: [
          { id: "exac_factors", label: "Exacerbating Factors", type: "multicheck", options: ["Eating / food", "Fatty food", "Alcohol", "Movement / walking", "Breathing / coughing", "Lying flat", "Standing", "Stress", "Physical exertion", "Defecation", "Urination", "Menstruation", "Touch / palpation", "Nothing specific"] },
          { id: "reliev_factors", label: "Relieving Factors", type: "multicheck", options: ["Antacids", "Eating food", "Fasting", "Defecation", "Passing flatus", "Lying still", "Bending forward", "Heat application", "Analgesia", "Vomiting", "Urination", "Nothing relieves it"] },
        ],
      },
      {
        title: "S — Severity",
        fields: [
          { id: "severity_score", label: "Pain Score (0–10)", type: "select", options: ["0 — No pain", "1–2 — Minimal", "3–4 — Mild", "5–6 — Moderate", "7–8 — Severe", "9–10 — Worst imaginable"] },
          { id: "severity_function", label: "Effect on Daily Activities", type: "select", options: ["No effect", "Mild limitation", "Moderate limitation", "Unable to work", "Unable to mobilise", "Bed-bound"] },
          { id: "severity_nocturnal", label: "Does it Wake from Sleep?", type: "select", options: ["No — does not wake from sleep", "Yes — wakes from sleep (ORGANIC)"] },
          { id: "severity_progression", label: "Trend Over Time", type: "select", options: ["Stable / unchanged", "Gradually improving", "Gradually worsening", "Rapidly worsening", "Sudden deterioration", "Improving then worsening"] },
        ],
      },
    ],
  },
  {
    id: "systemic",
    label: "Systemic Enquiry",
    icon: "🌡️",
    color: "#4a1a1a",
    accent: "#e74c3c",
    subsections: [
      {
        title: "Constitutional / B-Symptoms",
        fields: [
          { id: "sys_weight_loss", label: "Weight Loss", type: "select", options: ["None", "Mild (<5% body weight)", "Moderate (5–10%)", "Severe (>10% in 6 months) — RED FLAG", "Unknown"] },
          { id: "sys_appetite", label: "Appetite", type: "select", options: ["Normal", "Reduced / anorexia", "Complete loss of appetite", "Increased appetite"] },
          { id: "sys_night_sweats", label: "Night Sweats", type: "select", options: ["Absent", "Mild sweating", "Drenching night sweats — RED FLAG"] },
          { id: "sys_fatigue", label: "Fatigue / Lethargy", type: "select", options: ["None", "Mild", "Moderate", "Severe — limiting activity"] },
          { id: "sys_fever_pattern", label: "Fever Pattern", type: "select", options: ["None", "Continuous", "Remittent", "Intermittent", "Pel-Ebstein (cyclical)", "Swinging (abscess)", "Rigors / chills"] },
        ],
      },
      {
        title: "Cardiovascular",
        fields: [
          { id: "cvs_chest_pain", label: "Chest Pain", type: "select", options: ["None", "Central crushing (cardiac)", "Pleuritic (sharp on breathing)", "Positional", "Radiating to jaw/arm"] },
          { id: "cvs_sob", label: "Shortness of Breath", type: "select", options: ["None", "On exertion", "At rest", "Orthopnoea (lying flat)", "PND (paroxysmal nocturnal)"] },
          { id: "cvs_palpitations", label: "Palpitations", type: "select", options: ["None", "Present — irregular", "Present — fast", "Present — occasional"] },
          { id: "cvs_oedema", label: "Peripheral Oedema", type: "select", options: ["None", "Ankle oedema", "Bilateral leg oedema", "Generalised oedema"] },
          { id: "cvs_claudication", label: "Claudication (Leg Pain on Walking)", type: "select", options: ["None", "Present — calf", "Present — thigh/buttock", "Rest pain", "Ulceration / gangrene"] },
        ],
      },
      {
        title: "Respiratory",
        fields: [
          { id: "resp_cough", label: "Cough", type: "select", options: ["None", "Dry cough", "Productive cough", "Haemoptysis (blood)", "Nocturnal cough"] },
          { id: "resp_wheeze", label: "Wheeze / Stridor", type: "select", options: ["None", "Wheeze", "Stridor (inspiratory noise)", "Both"] },
          { id: "resp_dyspnoea", label: "Dyspnoea", type: "select", options: ["None", "Mild — on heavy exertion", "Moderate — on mild exertion", "Severe — at rest", "Sudden onset"] },
        ],
      },
      {
        title: "Neurological",
        fields: [
          { id: "neuro_headache", label: "Headache", type: "select", options: ["None", "Mild / tension-type", "Severe / thunderclap", "Migraine", "Progressive"] },
          { id: "neuro_weakness", label: "Weakness / Paralysis", type: "select", options: ["None", "Unilateral arm/leg", "Bilateral", "Facial", "Generalised"] },
          { id: "neuro_sensory", label: "Sensory Changes", type: "select", options: ["None", "Numbness / tingling", "Loss of sensation", "Dermatomal pattern", "Glove & stocking"] },
          { id: "neuro_confusion", label: "Confusion / Altered Consciousness", type: "select", options: ["None", "Mild confusion", "Disorientation", "Reduced GCS", "Syncope / collapse"] },
        ],
      },
      {
        title: "Musculoskeletal",
        fields: [
          { id: "msk_joint_pain", label: "Joint Pain / Arthralgia", type: "select", options: ["None", "Single joint (monoarthritis)", "Few joints (oligoarthritis)", "Many joints (polyarthritis)", "Migratory arthralgia", "Axial (spine/sacroiliac)"] },
          { id: "msk_swelling", label: "Joint Swelling", type: "select", options: ["None", "Present — single", "Present — multiple", "With redness / warmth"] },
          { id: "msk_back_pain", label: "Back Pain", type: "select", options: ["None", "Mechanical (worse movement)", "Inflammatory (worse at rest)", "Radicular / sciatica", "Pathological (constant, night pain)"] },
        ],
      },
      {
        title: "Genitourinary",
        fields: [
          { id: "gu_urinary", label: "Urinary Symptoms", type: "select", options: ["None", "Dysuria", "Frequency / urgency", "Haematuria", "Hesitancy / poor stream", "Retention", "Incontinence", "Nocturia"] },
          { id: "gu_sexual", label: "Sexual / Reproductive Symptoms", type: "select", options: ["None / not applicable", "Testicular lump (male)", "Scrotal pain", "Erectile dysfunction", "Vaginal discharge (female)", "Dyspareunia", "Intermenstrual bleeding", "Post-menopausal bleeding"] },
        ],
      },
    ],
  },
  {
    id: "past_history",
    label: "Past History",
    icon: "📜",
    color: "#34495e",
    accent: "#95a5a6",
    subsections: [
      {
        title: "Medical History",
        fields: [
          { id: "pmh_conditions", label: "Chronic Conditions", type: "multicheck", options: ["Hypertension", "Diabetes Mellitus", "Asthma", "COPD", "Ischaemic Heart Disease", "Stroke / TIA", "Epilepsy", "CKD", "Liver Disease", "Tuberculosis", "HIV / AIDS", "None"] },
          { id: "pmh_other", label: "Other Medical Conditions", type: "textarea", placeholder: "List other conditions" },
        ],
      },
      {
        title: "Surgical History",
        fields: [
          { id: "psh_previous", label: "Previous Surgeries", type: "textarea", placeholder: "Operation, Year, Indication, Complications" },
          { id: "psh_anaesthesia", label: "Anaesthesia Problems", type: "select", options: ["None", "Known difficult airway", "Malignant hyperthermia risk", "Post-op nausea/vomiting", "Delayed recovery"] },
        ],
      },
    ],
  },
  {
    id: "medications",
    label: "Meds & Allergies",
    icon: "💊",
    color: "#c0392b",
    accent: "#e67e22",
    subsections: [
      {
        title: "Current Medications",
        fields: [
          { id: "meds_list", label: "Medication List", type: "textarea", placeholder: "Drug, Dose, Frequency" },
          { id: "meds_anticoagulants", label: "Anticoagulants / Antiplatelets", type: "select", options: ["None", "Aspirin", "Clopidogrel", "Warfarin", "DOAC (Apixaban/Rivaroxaban)", "Heparin"] },
          { id: "meds_steroids", label: "Steroids / Immunosuppressants", type: "select", options: ["None", "Prednisolone", "Dexamethasone", "Methotrexate", "Azathioprine", "Other"] },
        ],
      },
      {
        title: "Allergies",
        fields: [
          { id: "allergies_drugs", label: "Drug Allergies", type: "text", placeholder: "e.g. Penicillin (Anaphylaxis)" },
          { id: "allergies_other", label: "Other Allergies", type: "text", placeholder: "Latex, Iodine, Food" },
        ],
      },
    ],
  },
  {
    id: "social",
    label: "Social History",
    icon: "🏠",
    color: "#16a085",
    accent: "#1abc9c",
    subsections: [
      {
        title: "Habits",
        fields: [
          { id: "sh_smoking", label: "Smoking Status", type: "select", options: ["Never smoked", "Ex-smoker", "Current smoker", "Vaping only"] },
          { id: "sh_smoking_pack_years", label: "Pack Years", type: "number", placeholder: "Packs/day * years" },
          { id: "sh_alcohol", label: "Alcohol Intake", type: "select", options: ["None", "Occasional / Social", "Regular (within limits)", "Excessive / Dependent"] },
          { id: "sh_drugs", label: "Recreational Drugs", type: "text", placeholder: "Type and frequency" },
        ],
      },
      {
        title: "Living Situation",
        fields: [
          { id: "sh_living", label: "Lives With", type: "select", options: ["Alone", "Partner / Spouse", "Family", "Care home / Nursing home"] },
          { id: "sh_mobility", label: "Baseline Mobility", type: "select", options: ["Independent", "Uses stick/frame", "Wheelchair bound", "Bed bound"] },
          { id: "sh_stairs", label: "Stairs at Home", type: "select", options: ["None / Bungalow", "Few steps", "Flight of stairs", "Multiple flights"] },
        ],
      },
    ],
  },
];
