"use client";

import { useState } from "react";

interface Candidate {
  id: number;
  name: string;
  position: string;
  status: string;
}

export default function CandidatesPage() {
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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const newCandidate: Candidate = {
      id: Date.now(),
      name,
      position,
      status: "Applied",
    };

    setCandidates([...candidates, newCandidate]);
    setName("");
    setPosition("");
  };

  const deleteCandidate = (id: number) => {
    setCandidates(
      candidates.filter((candidate) => candidate.id !== id)
    );
  };

  const nextStatus = (id: number) => {
    setCandidates(
      candidates.map((candidate) => {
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

  return (
    <main>
      <h1>Candidates</h1>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Candidate name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          type="text"
          placeholder="Position"
          value={position}
          onChange={(e) => setPosition(e.target.value)}
        />

        <button type="submit">Add Candidate</button>
      </form>

      {candidates.map((candidate) => (
        <div key={candidate.id}>
          <h3>{candidate.name}</h3>
          <p>{candidate.position}</p>
          <p>{candidate.status}</p>

          <button onClick={() => nextStatus(candidate.id)}>
            Next Status
          </button>

          <button onClick={() => deleteCandidate(candidate.id)}>
            Delete
          </button>
        </div>
      ))}
    </main>
  );
}