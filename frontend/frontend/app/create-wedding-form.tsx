"use client";

import { useEffect, useMemo, useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";

const weddingFormSchema = z.object({
  groomName: z
    .string()
    .trim()
    .min(1, "Groom name is required.")
    .max(100, "Groom name must be 100 characters or fewer."),
  brideName: z
    .string()
    .trim()
    .min(1, "Bride name is required.")
    .max(100, "Bride name must be 100 characters or fewer."),
  slug: z
    .string()
    .trim()
    .min(1, "Wedding URL is required.")
    .max(100, "Wedding URL must be 100 characters or fewer.")
    .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "Use lowercase letters, numbers, and hyphens only."),
});

type WeddingFormValues = z.infer<typeof weddingFormSchema>;

const defaultValues: WeddingFormValues = {
  groomName: "",
  brideName: "",
  slug: "",
};

const apiBaseUrl = process.env.NEXT_PUBLIC_API_BASE_URL ?? "http://localhost:8080";

function normalizeSlugPart(value: string) {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function buildWeddingSlug(groomName: string, brideName: string) {
  return [normalizeSlugPart(groomName), normalizeSlugPart(brideName)]
    .filter(Boolean)
    .join("-");
}

function FieldError({ message }: { message?: string }) {
  if (!message) {
    return null;
  }

  return <p className="mt-2 text-sm text-[#a2534a]">{message}</p>;
}

export default function CreateWeddingForm() {
  const router = useRouter();
  const [slugEditedManually, setSlugEditedManually] = useState(false);

  const {
    control,
    register,
    handleSubmit,
    setValue,
    setError,
    formState: { errors, isSubmitting, isValid },
  } = useForm<WeddingFormValues>({
    defaultValues,
    mode: "onChange",
    resolver: zodResolver(weddingFormSchema),
  });

  const groomName = useWatch({ control, name: "groomName" });
  const brideName = useWatch({ control, name: "brideName" });
  const slug = useWatch({ control, name: "slug" });

  const generatedSlug = useMemo(
    () => buildWeddingSlug(groomName, brideName),
    [groomName, brideName],
  );

  useEffect(() => {
    if (slugEditedManually) {
      return;
    }

    setValue("slug", generatedSlug, {
      shouldDirty: true,
      shouldValidate: true,
    });
  }, [generatedSlug, setValue, slugEditedManually]);

  const onSubmit = handleSubmit(async (values) => {
    try {
      const response = await fetch(`${apiBaseUrl}/api/weddings`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          brideName: values.brideName,
          groomName: values.groomName,
          slug: values.slug,
        }),
      });

      const payload = (await response.json().catch(() => null)) as
        | {
            id?: string;
            message?: string;
            errors?: Record<string, string>;
            brideName?: string;
            groomName?: string;
            slug?: string;
            }
        | null;

      if (!response.ok) {
        if (response.status === 409) {
          setError("slug", {
            type: "server",
            message: payload?.message ?? "This wedding URL is already taken.",
          });
          return;
        }

        if (response.status === 400 && payload?.errors) {
          for (const [field, message] of Object.entries(payload.errors)) {
            if (field === "brideName" || field === "groomName" || field === "slug") {
              setError(field, {
                type: "server",
                message,
              });
            }
          }

          return;
        }

        throw new Error(payload?.message ?? "Failed to create wedding.");
      }

    const createdAt = new Date().toISOString();
    const updatedAt = new Date().toISOString();

    const queryParams = new URLSearchParams({
        id: payload?.id ?? "",
        groomName: payload?.groomName ?? values.groomName,
        brideName: payload?.brideName ?? values.brideName,
        createdAt,
        updatedAt,
    });
    router.push(
        `/wedding/${payload?.slug ?? values.slug}?${queryParams.toString()}`
        );
    } catch {
      setError("root", {
        type: "server",
        message: "Unable to connect to the wedding service. Please try again.",
      });
    }
  });

  return (
    <main className="relative isolate min-h-screen overflow-hidden bg-[radial-gradient(circle_at_top,_rgba(255,255,255,0.95),_rgba(247,241,234,1)_50%,_rgba(237,226,213,1)_100%)] px-4 py-10 text-[#2f2623] sm:px-6 lg:px-8 lg:py-14">
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -left-20 top-12 h-56 w-56 rounded-full bg-[#e8cdb8]/40 blur-3xl" />
        <div className="absolute right-0 top-40 h-72 w-72 rounded-full bg-[#d8e2cf]/35 blur-3xl" />
        <div className="absolute bottom-0 left-1/2 h-64 w-64 -translate-x-1/2 rounded-full bg-[#f1ddd2]/50 blur-3xl" />
      </div>

      <div className="relative mx-auto flex min-h-[calc(100vh-5rem)] w-full max-w-6xl items-center">
        <section className="grid w-full gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10">
          <div className="flex flex-col justify-center rounded-[2rem] border border-white/70 bg-white/35 p-6 shadow-[0_20px_80px_rgba(121,92,70,0.12)] backdrop-blur md:p-8 lg:p-10">
            <span className="mb-5 inline-flex w-fit items-center rounded-full border border-[#d9c6b7] bg-white/70 px-4 py-2 text-xs font-medium uppercase tracking-[0.28em] text-[#8e6e59]">
              Wedding setup
            </span>
            <h1 className="max-w-xl font-display text-5xl leading-[0.95] tracking-tight text-[#2b211e] sm:text-6xl lg:text-7xl">
              Create your wedding
            </h1>
            <p className="mt-5 max-w-lg text-base leading-8 text-[#66574f] sm:text-lg">
              Let&apos;s begin by creating your wedding.
              <br />
              You can edit these details later.
            </p>

            <div className="mt-8 grid gap-4 sm:grid-cols-3">
              {[
                ["Names", "Start with the couple details"],
                ["Wedding URL", "We generate it automatically"],
                ["Next", "Continue when everything is valid"],
              ].map(([title, detail]) => (
                <div
                  key={title}
                  className="rounded-[1.35rem] border border-white/75 bg-[#fffaf6]/90 p-4 shadow-[0_12px_40px_rgba(121,92,70,0.08)]"
                >
                  <p className="text-sm font-semibold text-[#3a2d28]">{title}</p>
                  <p className="mt-2 text-sm leading-6 text-[#6f6057]">{detail}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-[2rem] border border-white/85 bg-[rgba(255,252,248,0.96)] p-6 shadow-[0_24px_90px_rgba(121,92,70,0.14)] md:p-8 lg:p-10">
            <form className="space-y-6" onSubmit={onSubmit} noValidate>
              <div className="grid gap-5 md:grid-cols-2">
                <label className="block">
                  <span className="mb-2 block text-sm font-medium text-[#4a3d37]">Groom name</span>
                  <input
                    type="text"
                    placeholder="Enter Groom Name"
                    maxLength={100}
                    autoComplete="given-name"
                    className="h-12 w-full rounded-2xl border border-[#dccdc0] bg-white/80 px-4 text-base text-[#2f2623] outline-none transition placeholder:text-[#a89689] focus:border-[#b78567] focus:bg-white focus:shadow-[0_0_0_4px_rgba(183,133,103,0.14)]"
                    {...register("groomName")}
                  />
                  <FieldError message={errors.groomName?.message} />
                </label>

                <label className="block">
                  <span className="mb-2 block text-sm font-medium text-[#4a3d37]">Bride name</span>
                  <input
                    type="text"
                    placeholder="Enter Bride Name"
                    maxLength={100}
                    autoComplete="given-name"
                    className="h-12 w-full rounded-2xl border border-[#dccdc0] bg-white/80 px-4 text-base text-[#2f2623] outline-none transition placeholder:text-[#a89689] focus:border-[#b78567] focus:bg-white focus:shadow-[0_0_0_4px_rgba(183,133,103,0.14)]"
                    {...register("brideName")}
                  />
                  <FieldError message={errors.brideName?.message} />
                </label>
              </div>

              <label className="block">
                <span className="mb-2 block text-sm font-medium text-[#4a3d37]">Wedding URL</span>
                <input
                  type="text"
                  placeholder="sagar-krithika"
                  maxLength={100}
                  spellCheck={false}
                  autoCapitalize="none"
                  autoComplete="off"
                  className="h-12 w-full rounded-2xl border border-[#dccdc0] bg-white/80 px-4 text-base text-[#2f2623] outline-none transition placeholder:text-[#a89689] focus:border-[#b78567] focus:bg-white focus:shadow-[0_0_0_4px_rgba(183,133,103,0.14)]"
                  {...register("slug", {
                    onChange: () => {
                      setSlugEditedManually(true);
                    },
                  })}
                />
                <div className="mt-2 flex flex-wrap items-center justify-between gap-3 text-sm text-[#716159]">
                  <p>Lowercase letters, numbers, and hyphens only.</p>
                  <p className="rounded-full bg-[#f7ede4] px-3 py-1 text-xs font-medium uppercase tracking-[0.22em] text-[#9a755e]">
                    Auto-generated from names
                  </p>
                </div>
                <FieldError message={errors.slug?.message} />
              </label>

              <div className="rounded-[1.5rem] border border-[#eadbcc] bg-[#fff8f1] px-4 py-4 text-sm leading-6 text-[#6d5c53]">
                <p className="font-medium text-[#4d4039]">Current Wedding URL</p>
                <p className="mt-1 break-all text-base text-[#2f2623]">{slug || generatedSlug || "—"}</p>
              </div>

              <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-sm leading-6 text-[#705f55]">
                  We will keep the URL in sync until you edit it manually.
                </p>

                <button
                  type="submit"
                  disabled={!isValid || isSubmitting}
                  className="inline-flex h-12 min-w-36 items-center justify-center rounded-full bg-[#2f2623] px-6 text-sm font-semibold text-white shadow-[0_16px_32px_rgba(47,38,35,0.18)] transition duration-200 hover:-translate-y-0.5 hover:bg-[#41352f] disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0"
                >
                  {isSubmitting ? (
                    <span className="inline-flex items-center gap-3">
                      <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                      Saving
                    </span>
                  ) : (
                    "Continue"
                  )}
                </button>
              </div>

              {!isValid && !isSubmitting ? (
                <p className="text-sm text-[#8f6d58]">
                  Complete all required fields to continue.
                </p>
              ) : null}

              {errors.root?.message ? (
                <p className="rounded-[1.25rem] border border-[#e3c2bb] bg-[#fff4f2] px-4 py-3 text-sm text-[#a2534a]">
                  {errors.root.message}
                </p>
              ) : null}
            </form>
          </div>
        </section>
      </div>
    </main>
  );
}