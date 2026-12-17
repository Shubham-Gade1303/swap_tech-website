"use client";
import { useState } from "react";
import { useSearchParams } from "next/navigation";
import { company, services, projects } from "@/content/company";
import { Label } from "./ui/label";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";
import { Button } from "./ui/button";
export default function Form() {
  const params = useSearchParams();
  const project = projects.find((p) => p.slug === params.get("project"));
  const [name, setName] = useState(""),
    [details, setDetails] = useState(
      project ? "I’m interested in a project like " + project.title + "." : "",
    ),
    [id, select] = useState(project?.category || params.get("service") || ""),
    [status, set] = useState("");
  const service = services.find((s) => s.id === id);
  const message =
    service && name.trim() && details.trim()
      ? "Hello " +
        company.name +
        ", I’m " +
        name.trim() +
        ".\nService: " +
        service.title +
        "\n\n" +
        details.trim()
      : "";
  async function copy() {
    try {
      await navigator.clipboard.writeText(message);
      set("Message copied.");
    } catch {
      set("Select the preview text and copy it manually.");
    }
  }
  return (
    <form
      className="grid gap-4 border rounded-2xl bg-background p-5 sm:p-8"
      onChange={() => set("")}
      onSubmit={(e) => e.preventDefault()}
    >
      <Label htmlFor="service">Service</Label>
      <select
        id="service"
        required
        value={id}
        onChange={(e) => select(e.target.value)}
      >
        <option value="">Select a service</option>
        {services.map((s) => (
          <option key={s.id} value={s.id}>
            {s.title}
          </option>
        ))}
      </select>
      <Label htmlFor="name">Your name</Label>
      <Input
        id="name"
        autoComplete="name"
        required
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <Label htmlFor="details">Project details</Label>
      <Textarea
        id="details"
        rows={4}
        required
        value={details}
        onChange={(e) => setDetails(e.target.value)}
      />
      <h3>Message preview</h3>
      <output className="whitespace-pre-wrap break-all rounded-xl bg-muted p-4 text-sm">
        {message ||
          "Choose a service and fill in both fields to preview your message."}
      </output>
      <div className="actions">
        <Button
          type="button"
          disabled={!message}
          onClick={copy}
          className="act outlineBtn"
        >
          Copy message
        </Button>
        {message && company.whatsapp && (
          <a
            className="act"
            target="_blank"
            rel="noreferrer"
            href={
              "https://wa.me/" +
              company.whatsapp.replace(/\D/g, "") +
              "?text=" +
              encodeURIComponent(message)
            }
          >
            Open WhatsApp draft
          </a>
        )}
      </div>
      <small role="status">{status}</small>
    </form>
  );
}
