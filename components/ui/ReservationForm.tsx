"use client";
import { useEffect, useState } from "react";
import { RESERVATION } from "@/data/copy";

type Fields = { name: string; email: string; phone: string; people: string; date: string; time: string };
const EMPTY: Fields = { name: "", email: "", phone: "", people: "", date: "", time: "" };
const LABELS: Array<{ key: keyof Fields; label: string; type: string; placeholder: string }> = [
  { key: "name", label: "NAME", type: "text", placeholder: "Jane Smith" },
  { key: "email", label: "EMAIL", type: "email", placeholder: "example@email.com" },
  { key: "phone", label: "PHONE NUMBER", type: "tel", placeholder: "+251 123 456 789" },
  { key: "people", label: "PEOPLE", type: "number", placeholder: "1-10" },
  { key: "date", label: "DATE", type: "date", placeholder: "" },
  { key: "time", label: "TIME", type: "time", placeholder: "" },
];

export function ReservationForm() {
  const [fields, setFields] = useState<Fields>(EMPTY);
  const [errors, setErrors] = useState<Partial<Record<keyof Fields, string>>>({});
  const [done, setDone] = useState(false);

  useEffect(() => {
    try { setDone(localStorage.getItem("eyeta-reservation") === "confirmed"); } catch {}
  }, []);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const next: Partial<Record<keyof Fields, string>> = {};
    if (!fields.name.trim()) next.name = "Please enter your name.";
    if (!/^\S+@\S+\.\S+$/.test(fields.email)) next.email = "Please enter a valid email.";
    if (!fields.phone.trim()) next.phone = "Please enter a phone number.";
    const people = Number(fields.people);
    if (!Number.isInteger(people) || people < 1 || people > 10) next.people = "Choose between 1 and 10 people.";
    if (!fields.date) next.date = "Choose a date.";
    if (!fields.time) next.time = "Choose a time.";
    setErrors(next);
    if (Object.keys(next).length === 0) {
      try { localStorage.setItem("eyeta-reservation", "confirmed"); } catch {}
      setDone(true);
    }
  };

  if (done) {
    return (
      <div className="reservation-confirm" role="status">
        <p className="eyebrow">RESERVATION</p>
        <p>{RESERVATION.confirmation}</p>
        <button type="button" className="pill ghost" onClick={() => { try { localStorage.removeItem("eyeta-reservation"); } catch {} setFields(EMPTY); setDone(false); }}>BOOK ANOTHER TOUR</button>
      </div>
    );
  }

  return (
    <form className="reservation-form" onSubmit={submit} noValidate>
      {LABELS.map((f) => (
        <label key={f.key} className="field">
          <span>{f.label}</span>
          <input
            type={f.type}
            min={f.key === "people" ? 1 : undefined}
            max={f.key === "people" ? 10 : undefined}
            value={fields[f.key]}
            placeholder={f.placeholder}
            aria-invalid={!!errors[f.key]}
            aria-describedby={errors[f.key] ? f.key + "-error" : undefined}
            onChange={(e) => setFields((v) => ({ ...v, [f.key]: e.target.value }))}
          />
          {errors[f.key] && <small id={f.key + "-error"} className="error">{errors[f.key]}</small>}
        </label>
      ))}
      <button type="submit" className="submit-btn">{RESERVATION.submit}</button>
    </form>
  );
}