"use client";
import { useState } from "react";
import { Button } from "@/components/ui/button";

const fields = [
  ["name", "Your name", "text", "Enter your name."],
  [
    "email",
    "Email address",
    "email",
    "Enter a valid email, like name@example.com.",
  ],
  ["message", "Message", "textarea", "Write a short message."],
];

export default function ContactForm() {
  const [errors, setErrors] = useState({});
  const [done, setDone] = useState(false);
  function submit(e) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const found = {};
    for (const [key, , type, msg] of fields) {
      const v = String(data.get(key)).trim();
      if (!v || (type === "email" && !/^\S+@\S+\.\S+$/.test(v)))
        found[key] = msg;
    }
    setErrors(found);
    const ok = !Object.keys(found).length;
    setDone(ok);
    if (ok) e.currentTarget.reset();
  }
  return (
    <form onSubmit={submit} noValidate className="space-y-4">
      {fields.map(([key, label, type]) => {
        const Tag = type === "textarea" ? "textarea" : "input";
        return (
          <div key={key}>
            <label htmlFor={key} className="text-sm font-semibold">
              {label}
            </label>
            <Tag
              id={key}
              name={key}
              type={type === "textarea" ? undefined : type}
              rows={type === "textarea" ? 4 : undefined}
              aria-invalid={!!errors[key]}
              aria-describedby={errors[key] ? `${key}-error` : undefined}
              className="mt-1 min-h-11 w-full rounded-lg border border-slate bg-white px-3 py-2 text-base"
            />
            {errors[key] && (
              <p id={`${key}-error`} className="mt-1 text-sm font-semibold">
                Error: {errors[key]}
              </p>
            )}
          </div>
        );
      })}
      <Button type="submit">Check my message</Button>
      <p role="status" className="text-sm font-semibold text-primary">
        {done && "Your details look good. This is a demo, so nothing was sent."}
      </p>
    </form>
  );
}
