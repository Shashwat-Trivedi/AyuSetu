export type Problem = {
  id: string
  problem: string
  namasteCode: string
  icd11Code: string
  status: string
  addedBy: string
  date: string
}

// Seeded sample problems for immediate functionality
// Dates spread over the last 14 days for charts and timeline
const now = Date.now()
const daysAgo = (d: number) => new Date(now - d * 24 * 60 * 60 * 1000).toISOString()

let _problems: Problem[] = [
  {
    id: crypto.randomUUID(),
    problem: "Type 2 Diabetes Mellitus",
    namasteCode: "NM-12045",
    icd11Code: "ICD11-34122",
    status: "Verified",
    addedBy: "Clinician",
    date: daysAgo(1),
  },
  {
    id: crypto.randomUUID(),
    problem: "Hypertension",
    namasteCode: "NM-05543",
    icd11Code: "ICD11-22013",
    status: "Mapped",
    addedBy: "Clinician",
    date: daysAgo(3),
  },
  {
    id: crypto.randomUUID(),
    problem: "Anemia",
    namasteCode: "NM-00987",
    icd11Code: "ICD11-10045",
    status: "Submitted",
    addedBy: "Insurer",
    date: daysAgo(5),
  },
  {
    id: crypto.randomUUID(),
    problem: "Hypothyroidism",
    namasteCode: "NM-33421",
    icd11Code: "ICD11-15234",
    status: "Verified",
    addedBy: "Clinician",
    date: daysAgo(7),
  },
  {
    id: crypto.randomUUID(),
    problem: "Asthma",
    namasteCode: "NM-77210",
    icd11Code: "ICD11-45120",
    status: "Mapped",
    addedBy: "Clinician",
    date: daysAgo(10),
  },
  {
    id: crypto.randomUUID(),
    problem: "Migraine",
    namasteCode: "NM-66331",
    icd11Code: "ICD11-44101",
    status: "Submitted",
    addedBy: "Patient",
    date: daysAgo(12),
  },
  {
    id: crypto.randomUUID(),
    problem: "Osteoarthritis",
    namasteCode: "NM-88922",
    icd11Code: "ICD11-50111",
    status: "Verified",
    addedBy: "Clinician",
    date: daysAgo(13),
  },
  {
    id: crypto.randomUUID(),
    problem: "Depression",
    namasteCode: "NM-11880",
    icd11Code: "ICD11-34001",
    status: "Mapped",
    addedBy: "Clinician",
    date: daysAgo(14),
  },
]

export function addProblems(items: Problem[]) {
  _problems = [...items, ..._problems]
}

export function getProblems() {
  return _problems
}
