"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const schema = z.object({
  name: z.string().min(2, "Nom requis"),
  stageName: z.string().optional(),
  email: z.string().email("Email invalide"),
  phone: z.string().optional(),
  projectType: z.string().min(1, "Choisissez un type"),
  date: z.string().optional(),
  location: z.string().optional(),
  message: z.string().min(10, "Merci de détailler un peu votre projet"),
});

type FormData = z.infer<typeof schema>;

const PROJECT_TYPES = [
  "Recap événement",
  "Captation full set",
  "Clip / aftermovie",
  "Photo",
  "Autre",
];

const fieldCls =
  "mt-2 w-full border-b border-gris-900 bg-transparent py-3 text-blanc placeholder:text-gris-500 focus:border-blanc focus:outline-none";
const labelCls = "block text-xs uppercase tracking-[0.2em] text-gris-500";

export function ContactForm() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<FormData>({ resolver: zodResolver(schema) });

  const [status, setStatus] = useState<"idle" | "ok" | "error">("idle");

  async function onSubmit(data: FormData) {
    setStatus("idle");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error("Request failed");
      reset();
      setStatus("ok");
    } catch {
      setStatus("error");
    }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label className={labelCls}>Nom / Prénom</label>
          <input className={fieldCls} {...register("name")} />
          {errors.name && <p className="mt-1 text-xs text-or">{errors.name.message}</p>}
        </div>
        <div>
          <label className={labelCls}>Nom de scène (optionnel)</label>
          <input className={fieldCls} {...register("stageName")} />
        </div>
        <div>
          <label className={labelCls}>Email</label>
          <input type="email" className={fieldCls} {...register("email")} />
          {errors.email && <p className="mt-1 text-xs text-or">{errors.email.message}</p>}
        </div>
        <div>
          <label className={labelCls}>Téléphone</label>
          <input type="tel" className={fieldCls} {...register("phone")} />
        </div>
      </div>

      <div>
        <label className={labelCls}>Type de projet</label>
        <div className="mt-3 flex flex-wrap gap-3">
          {PROJECT_TYPES.map((t) => (
            <label
              key={t}
              className="inline-flex cursor-pointer items-center gap-2 border border-gris-900 px-4 py-2 text-sm text-gris-500 transition-colors has-[:checked]:border-or has-[:checked]:text-or"
              data-cursor="hover"
            >
              <input type="radio" value={t} className="sr-only" {...register("projectType")} />
              {t}
            </label>
          ))}
        </div>
        {errors.projectType && (
          <p className="mt-2 text-xs text-or">{errors.projectType.message}</p>
        )}
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label className={labelCls}>Date approximative</label>
          <input type="date" className={fieldCls} {...register("date")} />
        </div>
        <div>
          <label className={labelCls}>Lieu</label>
          <input className={fieldCls} {...register("location")} />
        </div>
      </div>

      <div>
        <label className={labelCls}>Message</label>
        <textarea rows={5} className={cn(fieldCls, "resize-none")} {...register("message")} />
        {errors.message && <p className="mt-1 text-xs text-or">{errors.message.message}</p>}
      </div>

      <div className="flex items-center gap-6">
        <Button type="submit" variant="gold" size="lg" disabled={isSubmitting}>
          {isSubmitting ? "Envoi..." : "Envoyer →"}
        </Button>
        {status === "ok" && (
          <span className="text-sm text-gris-500">Message envoyé, Bertrand vous répondra vite.</span>
        )}
        {status === "error" && (
          <span className="text-sm text-or">Erreur d'envoi. Réessayez ou écrivez-lui directement.</span>
        )}
      </div>
    </form>
  );
}
