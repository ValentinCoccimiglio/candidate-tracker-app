"use client";

import { useEffect, useState } from "react";
import { useLanguage } from "../i18n/language-provider";
import type { CandidateStatus } from "../i18n/translations";

const STORAGE_KEY = "candidate-tracker-candidates";

function isCandidateList(value: unknown): value is Candidate[] {
  return Array.isArray(value) && value.every((candidate) =>
    candidate !== null &&
    typeof candidate === "object" &&
    typeof candidate.id === "number" &&
    Number.isFinite(candidate.id) &&
    typeof candidate.name === "string" &&
    typeof candidate.position === "string" &&
    ["Applied", "Interview", "Hired"].includes(candidate.status)
  ) && new Set(value.map((candidate) => candidate.id)).size === value.length;
}

interface Candidate {
  id: number;
  name: string;
  position: string;
  status: CandidateStatus;
}

export default function CandidatesPage() {
  const { t } = useLanguage();
  const [candidates, setCandidates] = useState<Candidate[]>([
    {
      id: 1,
      name: "Lucas Fernandez",
      position: "Frontend Developer",
      status: "Applied",
    },
    {
      id: 2,
      name: "Martina Lopez",
      position: "UI Designer",
      status: "Interview",
    },
  ]);

  const [name, setName] = useState("");
  const [position, setPosition] = useState("");
  const [selectedStatus, setSelectedStatus] = useState("all");
  const [isLoaded, setIsLoaded] = useState(false);
  const [canPersist, setCanPersist] = useState(false);
  const [storageError, setStorageError] = useState<"load" | "save" | null>(null);

  useEffect(() => {
    // Hydrate client-only storage after mounting, before enabling persistence.
    /* eslint-disable react-hooks/set-state-in-effect */
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored !== null) {
        const parsed: unknown = JSON.parse(stored);
        if (!isCandidateList(parsed)) throw new Error("Invalid stored candidates");
        setCandidates(parsed);
      }
      setCanPersist(true);
    } catch {
      // Never replace unreadable saved data with the initial list.
      setCanPersist(false);
      setStorageError("load");
    }
    setIsLoaded(true);
    /* eslint-enable react-hooks/set-state-in-effect */
  }, []);

  useEffect(() => {
    if (!isLoaded || !canPersist) return;
    /* eslint-disable react-hooks/set-state-in-effect */
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(candidates));
      setStorageError(null);
    } catch {
      // The list remains usable in memory when storage is unavailable or full.
      setStorageError("save");
    }
    /* eslint-enable react-hooks/set-state-in-effect */
  }, [candidates, isLoaded, canPersist]);

  const filteredCandidates = candidates.filter((candidate) =>
    selectedStatus === "all" || candidate.status === selectedStatus
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const newCandidate: Candidate = {
      id: Date.now(),
      name,
      position,
      status: "Applied",
    };

    setCandidates((current) => [...current, newCandidate]);
    setName("");
    setPosition("");
  };

  const deleteCandidate = (id: number) => {
    setCandidates((current) =>
      current.filter((candidate) => candidate.id !== id)
    );
  };

  const nextStatus = (id: number) => {
    setCandidates((current) =>
      current.map((candidate) => {
        if (candidate.id !== id) return candidate;

        if (candidate.status === "Applied") {
          return { ...candidate, status: "Interview" };
        }

        if (candidate.status === "Interview") {
          return { ...candidate, status: "Hired" };
        }

        return candidate;
      })
    );
  };

  if (!isLoaded) return <main><h1>{t.candidates}</h1><p>{t.loadingCandidates}</p></main>;

  return (
    <main>
      <h1>{t.candidates}</h1>

      {storageError && (
        <p role="alert">
          {storageError === "load" ? t.candidatesLoadError : t.candidatesSaveError}
        </p>
      )}

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          aria-label={t.candidateName}
          placeholder={t.candidateName}
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          type="text"
          aria-label={t.position}
          placeholder={t.position}
          value={position}
          onChange={(e) => setPosition(e.target.value)}
        />

        <button type="submit">{t.addCandidate}</button>
      </form>

      <label htmlFor="candidate-status">{t.filterByStatus}: </label>
      <select
        id="candidate-status"
        value={selectedStatus}
        onChange={(event) => setSelectedStatus(event.target.value)}
      >
        <option value="all">{t.all}</option>
        <option value="Applied">{t.statuses.Applied}</option>
        <option value="Interview">{t.statuses.Interview}</option>
        <option value="Hired">{t.statuses.Hired}</option>
      </select>

      {filteredCandidates.length === 0 && <p>{t.noCandidates}</p>}

      {filteredCandidates.map((candidate) => (
        <div key={candidate.id}>
          <h3>{candidate.name}</h3>
          <p>{candidate.position}</p>
          <p>{t.statuses[candidate.status]}</p>

          <button onClick={() => nextStatus(candidate.id)}>
            {t.nextStatus}
          </button>

          <button onClick={() => deleteCandidate(candidate.id)}>
            {t.deleteCandidate}
          </button>
        </div>
      ))}
    </main>
  );
}
