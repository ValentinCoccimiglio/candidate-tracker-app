export type Language = "es" | "en";
export type CandidateStatus = "Applied" | "Interview" | "Hired";

interface Translations {
  home: string;
  appTitle: string;
  description: string;
  candidates: string;
  all: string;
  addCandidate: string;
  nextStatus: string;
  deleteCandidate: string;
  candidateName: string;
  position: string;
  filterByStatus: string;
  noCandidates: string;
  loadingCandidates: string;
  candidatesLoadError: string;
  candidatesSaveError: string;
  language: string;
  navigation: string;
  statuses: Record<CandidateStatus, string>;
}

export const translations: Record<Language, Translations> = {
  es: {
    home: "Inicio",
    appTitle: "Seguimiento de candidatos",
    description: "Sistema de gestión de selección de personal creado con Next.js y TypeScript",
    candidates: "Candidatos",
    all: "Todos",
    addCandidate: "Agregar candidato",
    nextStatus: "Siguiente estado",
    deleteCandidate: "Eliminar",
    candidateName: "Nombre del candidato",
    position: "Puesto",
    filterByStatus: "Filtrar por estado",
    noCandidates: "No hay candidatos disponibles para este puesto",
    loadingCandidates: "Cargando candidatos…",
    candidatesLoadError: "No se pudieron recuperar los candidatos guardados. Se muestra la lista de ejemplo. Los cambios de esta sesión no se guardarán para evitar sobrescribir los datos anteriores.",
    candidatesSaveError: "No se pudieron guardar los cambios. Los candidatos siguen disponibles en esta página, pero los últimos cambios pueden perderse al recargar o salir.",
    language: "Idioma",
    navigation: "Navegación principal",
    statuses: { Applied: "Postulado", Interview: "En entrevista", Hired: "Contratado" },
  },
  en: {
    home: "Home",
    appTitle: "Candidate Tracker App",
    description: "Recruitment workflow system built with Next.js and TypeScript",
    candidates: "Candidates",
    all: "All",
    addCandidate: "Add Candidate",
    nextStatus: "Next Status",
    deleteCandidate: "Delete",
    candidateName: "Candidate name",
    position: "Position",
    filterByStatus: "Filter by status",
    noCandidates: "No candidates available for this position",
    loadingCandidates: "Loading candidates…",
    candidatesLoadError: "Saved candidates could not be loaded. The sample list is shown. Changes in this session will not be saved to avoid overwriting previous data.",
    candidatesSaveError: "Changes could not be saved. Candidates remain available on this page, but the latest changes may be lost when you reload or leave.",
    language: "Language",
    navigation: "Main navigation",
    statuses: { Applied: "Applied", Interview: "Interview", Hired: "Hired" },
  },
};
