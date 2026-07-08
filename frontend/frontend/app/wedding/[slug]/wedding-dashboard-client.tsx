"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

const eventTypeOptions = [
  { label: "Register Marriage", value: "REGISTER_MARRIAGE" },
  { label: "Haldi", value: "HALDI" },
  { label: "Mehendi", value: "MEHENDI" },
  { label: "Sangeet", value: "SANGEET" },
  { label: "Reception", value: "RECEPTION" },
  { label: "Wedding", value: "WEDDING" },
  { label: "Other", value: "OTHER" },
] as const;

const weddingDetailsSchema = z.object({
  eventName: z.string().trim().min(1, "Event name is required.").max(120, "Event name must be 120 characters or fewer."),
  eventType: z.enum(["REGISTER_MARRIAGE", "HALDI", "MEHENDI", "SANGEET", "RECEPTION", "WEDDING", "OTHER"]),
  startDateTime: z.string().trim().min(1, "Start date and time are required."),
  endDateTime: z.string().trim().optional(),
  venueName: z.string().trim().min(1, "Venue name is required.").max(120, "Venue name must be 120 characters or fewer."),
  venueAddress: z.string().trim().max(240, "Venue address must be 240 characters or fewer.").optional(),
  googleMapsUrl: z.string().trim().url("Enter a valid Google Maps link.").optional().or(z.literal("")),
  description: z.string().trim().max(500, "Theme notes must be 500 characters or fewer.").optional(),
  dressCode: z.string().trim().max(100, "Dress code must be 100 characters or fewer.").optional(),
  primaryColor: z.string().trim().min(1, "Primary color is required."),
  secondaryColor: z.string().trim().optional(),
  accentColor: z.string().trim().optional(),
});

type WeddingDetailsFormValues = z.infer<typeof weddingDetailsSchema>;

type WeddingDetailsClientProps = {
  wedding: {
    id: string;
    slug: string;
    groomName: string;
    brideName: string;
    createdAt: string;
    updatedAt: string;
  };
};

type EventResponse = {
  id: string;
  name: string;
  eventType: (typeof eventTypeOptions)[number]["value"];
  startDateTime: string;
  endDateTime?: string | null;
  venueName: string;
  venueAddress?: string | null;
  googleMapsUrl?: string | null;
  description?: string | null;
  dressCode?: string | null;
  displayOrder: number;
};

const defaultValues: WeddingDetailsFormValues = {
  eventName: "",
  eventType: "WEDDING",
  startDateTime: "",
  endDateTime: "",
  venueName: "",
  venueAddress: "",
  googleMapsUrl: "",
  description: "",
  dressCode: "",
  primaryColor: "",
  secondaryColor: "",
  accentColor: "",
};


const apiBaseUrl =
  process.env.NEXT_PUBLIC_API_BASE_URL ?? "http://localhost:8080";

function SectionLabel({ title, description }: { title: string; description: string }) {
  return (
    <div>
      <p className="font-display text-2xl text-[#2b211e]">{title}</p>
      <p className="mt-1 text-sm leading-6 text-[#72645b]">{description}</p>
    </div>
  );
}

function FieldError({ message }: { message?: string }) {
  if (!message) {
    return null;
  }

  return <p className="mt-2 text-sm text-[#a2534a]">{message}</p>;
}

function StatChip({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-[1.25rem] border border-white/75 bg-white/65 px-4 py-3 shadow-[0_12px_30px_rgba(121,92,70,0.08)] backdrop-blur">
      <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#8f6e59]">{label}</p>
      <p className="mt-1 text-sm font-medium text-[#2f2623]">{value}</p>
    </div>
  );
}

function IconBubble({ children }: { children: ReactNode }) {
  return <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#f2e4d7] text-[#2f2623]">{children}</div>;
}

function formatEventDate(value: string) {
  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return "Date unavailable";
  }

  return new Intl.DateTimeFormat("en", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(date);
}

function getEventTypeLabel(value: EventResponse["eventType"]) {
  return eventTypeOptions.find((option) => option.value === value)?.label ?? value;
}

function DetailItem({ label, value }: { label: string; value?: string | null }) {
  return (
    <div>
      <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#94725d]">{label}</p>
      <p className="mt-1 break-words text-sm leading-6 text-[#3f332e]">{value?.trim() || "Not added"}</p>
    </div>
  );
}

function EventAccordionCard({ event }: { event: EventResponse }) {
  return (
    <details className="group rounded-[1.5rem] border border-[#eadbcc] bg-white/80 p-5 shadow-[0_12px_36px_rgba(121,92,70,0.08)]">
      <summary className="flex cursor-pointer list-none flex-col gap-4 marker:hidden sm:flex-row sm:items-center sm:justify-between">
        <div className="min-w-0">
          <p className="font-display text-2xl leading-tight text-[#2b211e]">{event.name}</p>
          <div className="mt-3 flex flex-wrap gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#8f6e59]">
            <span className="rounded-full border border-[#e5d3c4] bg-[#fff8f1] px-3 py-1">{getEventTypeLabel(event.eventType)}</span>
            <span className="rounded-full border border-[#e5d3c4] bg-[#fff8f1] px-3 py-1">{formatEventDate(event.startDateTime)}</span>
          </div>
          <p className="mt-3 text-sm leading-6 text-[#62534c]">{event.venueName}</p>
        </div>
        <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#dccdc0] bg-white text-[#4a3d37] transition group-open:rotate-180">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-5 w-5">
            <path d="m6 9 6 6 6-6" />
          </svg>
        </span>
      </summary>

      <div className="mt-5 grid gap-4 border-t border-[#eadbcc] pt-5 md:grid-cols-2">
        <DetailItem label="Description" value={event.description} />
        <DetailItem label="Dress Code" value={event.dressCode} />
        <DetailItem label="Venue Address" value={event.venueAddress} />
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#94725d]">Google Maps URL</p>
          {event.googleMapsUrl?.trim() ? (
            <a
              href={event.googleMapsUrl}
              target="_blank"
              rel="noreferrer"
              className="mt-1 block break-all text-sm leading-6 text-[#7b4f38] underline decoration-[#c9a58d] underline-offset-4 hover:text-[#4d3325]"
            >
              {event.googleMapsUrl}
            </a>
          ) : (
            <p className="mt-1 text-sm leading-6 text-[#3f332e]">Not added</p>
          )}
        </div>
      </div>
    </details>
  );
}

function CalendarIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-5 w-5">
      <path d="M8 2v3M16 2v3M3 9h18" />
      <rect x="3" y="5" width="18" height="16" rx="3" />
    </svg>
  );
}

function LayersIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-5 w-5">
      <path d="m12 3 9 5-9 5-9-5 9-5Z" />
      <path d="m3 12 9 5 9-5" />
      <path d="m3 16 9 5 9-5" />
    </svg>
  );
}

function UsersIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-5 w-5">
      <path d="M17 21v-2a4 4 0 0 0-4-4H7a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
      <path d="M16 3.13a4 4 0 0 1 0 7.75" />
    </svg>
  );
}

function MailIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-5 w-5">
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3 7 9 6 9-6" />
    </svg>
  );
}

function ClipboardIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-5 w-5">
      <path d="M9 3h6a1 1 0 0 1 1 1v2H8V4a1 1 0 0 1 1-1Z" />
      <rect x="5" y="5" width="14" height="16" rx="2" />
      <path d="m9 12 2 2 4-4" />
    </svg>
  );
}

function ImagesIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-5 w-5">
      <rect x="3" y="4" width="18" height="16" rx="2" />
      <path d="m7 14 2-2 4 4 3-3 3 3" />
      <circle cx="9" cy="9" r="1.5" />
    </svg>
  );
}

function GlobeIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-5 w-5">
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18" />
      <path d="M12 3c3 3 3 15 0 18" />
      <path d="M12 3c-3 3-3 15 0 18" />
    </svg>
  );
}

export default function WeddingDetailsClient({ wedding }: WeddingDetailsClientProps) {
  const [savedMessage, setSavedMessage] = useState<string | null>(null);
  const [saveMessageType, setSaveMessageType] = useState<"success" | "error">("success");
  const [events, setEvents] = useState<EventResponse[]>([]);
  const [isLoadingEvents, setIsLoadingEvents] = useState(true);
  const [eventsError, setEventsError] = useState<string | null>(null);
  const eventFormRef = useRef<HTMLDivElement | null>(null);

  const counts = useMemo(
    () => [
      { label: "Total Events", value: events.length.toString() },
      { label: "Total Guests", value: "0" },
      { label: "Invitations Generated", value: "0" },
      { label: "RSVP Accepted", value: "0" },
      { label: "Photos Uploaded", value: "0" },
      { label: "Website Status", value: "Draft" },
    ],
    [events.length],
  );

  const fetchEvents = useCallback(async () => {
    if (!wedding.id) {
      setEvents([]);
      setEventsError("Wedding id is missing. Create or reopen the wedding before managing events.");
      setIsLoadingEvents(false);
      return;
    }

    setIsLoadingEvents(true);
    setEventsError(null);

    try {
      const response = await fetch(`${apiBaseUrl}/api/weddings/${wedding.id}/events`);
      const payload = await response.json().catch(() => null);

      if (!response.ok) {
        throw new Error(payload?.message ?? "Unable to load events.");
      }

      setEvents(Array.isArray(payload) ? payload : []);
    } catch (error) {
      setEventsError(error instanceof Error ? error.message : "Unable to load events.");
    } finally {
      setIsLoadingEvents(false);
    }
  }, [wedding.id]);

  useEffect(() => {
    const timeoutId = window.setTimeout(() => {
      void fetchEvents();
    }, 0);

    return () => {
      window.clearTimeout(timeoutId);
    };
  }, [fetchEvents]);

  const scrollToEventForm = () => {
    eventFormRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting, isValid },
    reset,
  } = useForm<WeddingDetailsFormValues>({
    defaultValues,
    mode: "onChange",
    resolver: zodResolver(weddingDetailsSchema),
  });

  const onSubmit = handleSubmit(async (values) => {
    try {
      const response = await fetch(
        `${apiBaseUrl}/api/weddings/${wedding.id}/events`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            name: values.eventName,
            eventType: values.eventType,
            startDateTime: new Date(values.startDateTime).toISOString(),
            endDateTime: values.endDateTime
              ? new Date(values.endDateTime).toISOString()
              : null,
            venueName: values.venueName,
            venueAddress: values.venueAddress,
            googleMapsUrl: values.googleMapsUrl,
            description: values.description,
            dressCode: values.dressCode,
          }),
        }
      );

      const payload = await response.json().catch(() => null);

      if (!response.ok) {
        throw new Error(payload?.message ?? "Unable to save event.");
      }

      setSaveMessageType("success");
      setSavedMessage(`${values.eventName} created successfully.`);

      reset(defaultValues);
      await fetchEvents();
    } catch (error) {
      setSaveMessageType("error");
      setSavedMessage(
        error instanceof Error
          ? error.message
          : "Unable to save event."
      );
    }
  });

  return (
    <main className="relative isolate min-h-screen overflow-hidden bg-[radial-gradient(circle_at_top,_rgba(255,255,255,0.95),_rgba(247,241,234,1)_50%,_rgba(237,226,213,1)_100%)] px-4 py-8 text-[#2f2623] sm:px-6 lg:px-8 lg:py-10">
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -left-24 top-16 h-64 w-64 rounded-full bg-[#e4c8b2]/45 blur-3xl" />
        <div className="absolute right-0 top-20 h-72 w-72 rounded-full bg-[#d9e3d1]/35 blur-3xl" />
        <div className="absolute bottom-0 left-1/2 h-80 w-80 -translate-x-1/2 rounded-full bg-[#f2ddd1]/45 blur-3xl" />
      </div>

      <div className="relative mx-auto flex w-full max-w-7xl flex-col gap-8 lg:gap-10">
        <section className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr] lg:items-start">
          <div className="rounded-[2.2rem] border border-white/80 bg-white/60 p-6 shadow-[0_24px_90px_rgba(121,92,70,0.14)] backdrop-blur md:p-8 lg:p-10">
            <span className="inline-flex rounded-full border border-[#d8c5b5] bg-white/70 px-4 py-2 text-xs font-medium uppercase tracking-[0.28em] text-[#8f6e59]">
              Wedding details
            </span>
            <h1 className="mt-5 max-w-3xl font-display text-5xl leading-[0.92] tracking-tight text-[#2b211e] sm:text-6xl lg:text-7xl">
              {wedding.groomName} &amp; {wedding.brideName}
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-8 text-[#66574f] sm:text-lg">
              Manage your wedding details, events, guests, invitations, and
              settings from one place.
            </p>

            <div className="mt-8 grid gap-4 sm:grid-cols-3">
              <StatChip label="Groom Name" value={wedding.groomName} />
              <StatChip label="Bride Name" value={wedding.brideName} />
              <StatChip label="Wedding Slug" value={wedding.slug} />
              <StatChip label="Created Date" value={wedding.createdAt} />
              <StatChip label="Last Updated" value={wedding.updatedAt} />
              <div className="rounded-[1.25rem] border border-[#eadbcc] bg-[#fff8f1] p-4 shadow-[0_12px_30px_rgba(121,92,70,0.08)]">
                <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#8f6e59]">Edit Wedding</p>
                <Link
                  href="/create-wedding"
                  className="mt-2 inline-flex h-11 items-center justify-center rounded-full bg-[#2f2623] px-5 text-sm font-semibold text-white transition duration-200 hover:-translate-y-0.5 hover:bg-[#41352f]"
                >
                  Edit Wedding
                </Link>
              </div>
            </div>
          </div>

          <div
            ref={eventFormRef}
            className="rounded-[2.2rem] border border-white/80 bg-[rgba(255,252,248,0.96)] p-6 shadow-[0_24px_90px_rgba(121,92,70,0.14)] backdrop-blur md:p-8 lg:p-10"
          >
            <SectionLabel
              title="Plan your first event"
              description="Add the event name, timings, venue, and theme details from the schema models."
            />

            <form className="mt-6 space-y-5" onSubmit={onSubmit} noValidate>
              <div className="grid gap-5 md:grid-cols-2">
                <label className="block md:col-span-2">
                  <span className="mb-2 block text-sm font-medium text-[#4a3d37]">Event name</span>
                  <input
                    type="text"
                    placeholder="Reception"
                    className="h-12 w-full rounded-2xl border border-[#dccdc0] bg-white/80 px-4 text-base text-[#2f2623] outline-none transition placeholder:text-[#a89689] focus:border-[#b78567] focus:bg-white focus:shadow-[0_0_0_4px_rgba(183,133,103,0.14)]"
                    {...register("eventName")}
                  />
                  <FieldError message={errors.eventName?.message} />
                </label>

                <label className="block">
                  <span className="mb-2 block text-sm font-medium text-[#4a3d37]">Event type</span>
                  <select
                    className="h-12 w-full rounded-2xl border border-[#dccdc0] bg-white/80 px-4 text-base text-[#2f2623] outline-none transition focus:border-[#b78567] focus:bg-white focus:shadow-[0_0_0_4px_rgba(183,133,103,0.14)]"
                    {...register("eventType")}
                  >
                    {eventTypeOptions.map((option) => (
                      <option key={option.value} value={option.value}>
                        {option.label}
                      </option>
                    ))}
                  </select>
                  <FieldError message={errors.eventType?.message} />
                </label>

                <label className="block">
                  <span className="mb-2 block text-sm font-medium text-[#4a3d37]">Dress code</span>
                  <input
                    type="text"
                    placeholder="Formal pastels"
                    className="h-12 w-full rounded-2xl border border-[#dccdc0] bg-white/80 px-4 text-base text-[#2f2623] outline-none transition placeholder:text-[#a89689] focus:border-[#b78567] focus:bg-white focus:shadow-[0_0_0_4px_rgba(183,133,103,0.14)]"
                    {...register("dressCode")}
                  />
                  <FieldError message={errors.dressCode?.message} />
                </label>

                <label className="block">
                  <span className="mb-2 block text-sm font-medium text-[#4a3d37]">Start date and time</span>
                  <input
                    type="datetime-local"
                    className="h-12 w-full rounded-2xl border border-[#dccdc0] bg-white/80 px-4 text-base text-[#2f2623] outline-none transition focus:border-[#b78567] focus:bg-white focus:shadow-[0_0_0_4px_rgba(183,133,103,0.14)]"
                    {...register("startDateTime")}
                  />
                  <FieldError message={errors.startDateTime?.message} />
                </label>

                <label className="block">
                  <span className="mb-2 block text-sm font-medium text-[#4a3d37]">End date and time</span>
                  <input
                    type="datetime-local"
                    className="h-12 w-full rounded-2xl border border-[#dccdc0] bg-white/80 px-4 text-base text-[#2f2623] outline-none transition focus:border-[#b78567] focus:bg-white focus:shadow-[0_0_0_4px_rgba(183,133,103,0.14)]"
                    {...register("endDateTime")}
                  />
                  <FieldError message={errors.endDateTime?.message} />
                </label>

                <label className="block md:col-span-2">
                  <span className="mb-2 block text-sm font-medium text-[#4a3d37]">Venue name</span>
                  <input
                    type="text"
                    placeholder="The Royal Palace"
                    className="h-12 w-full rounded-2xl border border-[#dccdc0] bg-white/80 px-4 text-base text-[#2f2623] outline-none transition placeholder:text-[#a89689] focus:border-[#b78567] focus:bg-white focus:shadow-[0_0_0_4px_rgba(183,133,103,0.14)]"
                    {...register("venueName")}
                  />
                  <FieldError message={errors.venueName?.message} />
                </label>

                <label className="block md:col-span-2">
                  <span className="mb-2 block text-sm font-medium text-[#4a3d37]">Venue address</span>
                  <input
                    type="text"
                    placeholder="Bangalore, Karnataka"
                    className="h-12 w-full rounded-2xl border border-[#dccdc0] bg-white/80 px-4 text-base text-[#2f2623] outline-none transition placeholder:text-[#a89689] focus:border-[#b78567] focus:bg-white focus:shadow-[0_0_0_4px_rgba(183,133,103,0.14)]"
                    {...register("venueAddress")}
                  />
                  <FieldError message={errors.venueAddress?.message} />
                </label>

                <label className="block md:col-span-2">
                  <span className="mb-2 block text-sm font-medium text-[#4a3d37]">Google Maps URL</span>
                  <input
                    type="url"
                    placeholder="https://maps.google.com/..."
                    className="h-12 w-full rounded-2xl border border-[#dccdc0] bg-white/80 px-4 text-base text-[#2f2623] outline-none transition placeholder:text-[#a89689] focus:border-[#b78567] focus:bg-white focus:shadow-[0_0_0_4px_rgba(183,133,103,0.14)]"
                    {...register("googleMapsUrl")}
                  />
                  <FieldError message={errors.googleMapsUrl?.message} />
                </label>
              </div>

              <div className="grid gap-5 md:grid-cols-2">
                <label className="block md:col-span-2">
                  <span className="mb-2 block text-sm font-medium text-[#4a3d37]">Theme notes</span>
                  <textarea
                    rows={4}
                    placeholder="Soft champagne tones with floral accents"
                    className="w-full rounded-2xl border border-[#dccdc0] bg-white/80 px-4 py-3 text-base text-[#2f2623] outline-none transition placeholder:text-[#a89689] focus:border-[#b78567] focus:bg-white focus:shadow-[0_0_0_4px_rgba(183,133,103,0.14)]"
                    {...register("description")}
                  />
                  <FieldError message={errors.description?.message} />
                </label>

                <label className="block">
                  <span className="mb-2 block text-sm font-medium text-[#4a3d37]">Primary color</span>
                  <input
                    type="text"
                    placeholder="#c8a07a"
                    className="h-12 w-full rounded-2xl border border-[#dccdc0] bg-white/80 px-4 text-base text-[#2f2623] outline-none transition placeholder:text-[#a89689] focus:border-[#b78567] focus:bg-white focus:shadow-[0_0_0_4px_rgba(183,133,103,0.14)]"
                    {...register("primaryColor")}
                  />
                  <FieldError message={errors.primaryColor?.message} />
                </label>

                <label className="block">
                  <span className="mb-2 block text-sm font-medium text-[#4a3d37]">Secondary color</span>
                  <input
                    type="text"
                    placeholder="#f4e5d7"
                    className="h-12 w-full rounded-2xl border border-[#dccdc0] bg-white/80 px-4 text-base text-[#2f2623] outline-none transition placeholder:text-[#a89689] focus:border-[#b78567] focus:bg-white focus:shadow-[0_0_0_4px_rgba(183,133,103,0.14)]"
                    {...register("secondaryColor")}
                  />
                  <FieldError message={errors.secondaryColor?.message} />
                </label>

                <label className="block md:col-span-2">
                  <span className="mb-2 block text-sm font-medium text-[#4a3d37]">Accent color</span>
                  <input
                    type="text"
                    placeholder="#8f6e59"
                    className="h-12 w-full rounded-2xl border border-[#dccdc0] bg-white/80 px-4 text-base text-[#2f2623] outline-none transition placeholder:text-[#a89689] focus:border-[#b78567] focus:bg-white focus:shadow-[0_0_0_4px_rgba(183,133,103,0.14)]"
                    {...register("accentColor")}
                  />
                  <FieldError message={errors.accentColor?.message} />
                </label>
              </div>

              <div className="rounded-[1.5rem] border border-[#eadbcc] bg-[#fff8f1] px-4 py-4 text-sm leading-6 text-[#6d5c53]">
                <p className="font-medium text-[#4d4039]">Theme preview</p>
                <p className="mt-1">A refined palette for your first wedding event and invitation styling.</p>
              </div>

              {savedMessage ? (
                <p
                  className={`rounded-[1.25rem] border px-4 py-3 text-sm ${
                    saveMessageType === "success"
                      ? "border-[#d9e4d4] bg-[#f4fbf0] text-[#4f7050]"
                      : "border-[#e3c2bb] bg-[#fff4f2] text-[#a2534a]"
                  }`}
                >
                  {savedMessage}
                </p>
              ) : null}

              <button
                type="submit"
                disabled={!isValid || isSubmitting}
                className="inline-flex h-12 w-full items-center justify-center rounded-full bg-[#2f2623] px-6 text-sm font-semibold text-white shadow-[0_16px_32px_rgba(47,38,35,0.18)] transition duration-200 hover:-translate-y-0.5 hover:bg-[#41352f] disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0"
              >
                {isSubmitting ? (
                  <span className="inline-flex items-center gap-3">
                    <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                    Saving details
                  </span>
                ) : (
                  "Save wedding details"
                )}
              </button>
            </form>
          </div>
        </section>

        <section
          id="events"
          className="rounded-[2.2rem] border border-white/80 bg-[rgba(255,252,248,0.96)] p-6 shadow-[0_24px_90px_rgba(121,92,70,0.14)] backdrop-blur md:p-8 lg:p-10"
        >
          <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
            <SectionLabel
              title="Events"
              description="View and manage the events saved for this wedding."
            />
            <button
              type="button"
              onClick={scrollToEventForm}
              className="inline-flex h-11 items-center justify-center rounded-full bg-[#2f2623] px-5 text-sm font-semibold text-white transition duration-200 hover:-translate-y-0.5 hover:bg-[#41352f]"
            >
              Add Event
            </button>
          </div>

          <div className="mt-6">
            {isLoadingEvents ? (
              <div className="rounded-[1.5rem] border border-[#eadbcc] bg-white/75 px-5 py-6 text-sm text-[#6f6057]">
                Loading events...
              </div>
            ) : eventsError ? (
              <div className="rounded-[1.5rem] border border-[#e3c2bb] bg-[#fff4f2] px-5 py-5">
                <p className="text-sm font-medium text-[#a2534a]">{eventsError}</p>
                <button
                  type="button"
                  onClick={() => void fetchEvents()}
                  className="mt-4 inline-flex h-10 items-center justify-center rounded-full border border-[#d8b9b2] bg-white px-4 text-sm font-semibold text-[#7f413b] transition hover:bg-[#fff8f6]"
                >
                  Try Again
                </button>
              </div>
            ) : events.length === 0 ? (
              <div className="rounded-[1.5rem] border border-[#eadbcc] bg-[#fff8f1] px-5 py-8 text-center">
                <p className="font-display text-2xl text-[#2b211e]">No events yet</p>
                <p className="mx-auto mt-2 max-w-xl text-sm leading-6 text-[#6f6057]">
                  Add the first ceremony, celebration, or gathering and it will appear here.
                </p>
                <button
                  type="button"
                  onClick={scrollToEventForm}
                  className="mt-5 inline-flex h-11 items-center justify-center rounded-full bg-[#2f2623] px-5 text-sm font-semibold text-white transition duration-200 hover:-translate-y-0.5 hover:bg-[#41352f]"
                >
                  Add Event
                </button>
              </div>
            ) : (
              <div className="space-y-4">
                {events.map((event) => (
                  <EventAccordionCard key={event.id} event={event} />
                ))}
              </div>
            )}
          </div>
        </section>

        <section className="grid gap-4 rounded-[2.2rem] border border-white/80 bg-white/55 p-6 shadow-[0_24px_90px_rgba(121,92,70,0.14)] backdrop-blur md:grid-cols-2 xl:grid-cols-3">
          <div className="space-y-3 rounded-[1.75rem] border border-white/70 bg-white/70 p-5 shadow-[0_12px_40px_rgba(121,92,70,0.08)]">
            <div className="flex items-start gap-4">
              <IconBubble><CalendarIcon /></IconBubble>
              <div>
                <p className="text-xl font-display text-[#2b211e]">Events</p>
                <p className="mt-1 text-sm leading-6 text-[#6f6057]">Create and manage all wedding events.</p>
              </div>
            </div>
            <StatChip label="Total Events" value={counts[0].value} />
            <a href="#events" className="inline-flex h-11 w-full items-center justify-center rounded-full bg-[#2f2623] text-sm font-semibold text-white transition duration-200 hover:-translate-y-0.5 hover:bg-[#41352f]">
              Manage Events
            </a>
          </div>

          <div className="space-y-3 rounded-[1.75rem] border border-white/70 bg-white/70 p-5 shadow-[0_12px_40px_rgba(121,92,70,0.08)]">
            <div className="flex items-start gap-4">
              <IconBubble><LayersIcon /></IconBubble>
              <div>
                <p className="text-xl font-display text-[#2b211e]">Guest Groups</p>
                <p className="mt-1 text-sm leading-6 text-[#6f6057]">Organize guests into groups.</p>
              </div>
            </div>
            <StatChip label="Total Groups" value="0" />
            <Link href={`/wedding/${wedding.slug}/guest-groups`} className="inline-flex h-11 w-full items-center justify-center rounded-full bg-[#2f2623] text-sm font-semibold text-white transition duration-200 hover:-translate-y-0.5 hover:bg-[#41352f]">
              Manage Groups
            </Link>
          </div>

          <div className="space-y-3 rounded-[1.75rem] border border-white/70 bg-white/70 p-5 shadow-[0_12px_40px_rgba(121,92,70,0.08)]">
            <div className="flex items-start gap-4">
              <IconBubble><UsersIcon /></IconBubble>
              <div>
                <p className="text-xl font-display text-[#2b211e]">Guests</p>
                <p className="mt-1 text-sm leading-6 text-[#6f6057]">Manage your guest list.</p>
              </div>
            </div>
            <StatChip label="Total Guests" value={counts[1].value} />
            <Link href={`/wedding/${wedding.slug}/guests`} className="inline-flex h-11 w-full items-center justify-center rounded-full bg-[#2f2623] text-sm font-semibold text-white transition duration-200 hover:-translate-y-0.5 hover:bg-[#41352f]">
              Manage Guests
            </Link>
          </div>

          <div className="space-y-3 rounded-[1.75rem] border border-white/70 bg-white/70 p-5 shadow-[0_12px_40px_rgba(121,92,70,0.08)]">
            <div className="flex items-start gap-4">
              <IconBubble><MailIcon /></IconBubble>
              <div>
                <p className="text-xl font-display text-[#2b211e]">Invitations</p>
                <p className="mt-1 text-sm leading-6 text-[#6f6057]">Generate and manage invitations.</p>
              </div>
            </div>
            <StatChip label="Invitations Generated" value={counts[2].value} />
            <Link href={`/wedding/${wedding.slug}/invitations`} className="inline-flex h-11 w-full items-center justify-center rounded-full bg-[#2f2623] text-sm font-semibold text-white transition duration-200 hover:-translate-y-0.5 hover:bg-[#41352f]">
              Manage Invitations
            </Link>
          </div>

          <div className="space-y-3 rounded-[1.75rem] border border-white/70 bg-white/70 p-5 shadow-[0_12px_40px_rgba(121,92,70,0.08)]">
            <div className="flex items-start gap-4">
              <IconBubble><ClipboardIcon /></IconBubble>
              <div>
                <p className="text-xl font-display text-[#2b211e]">RSVP</p>
                <p className="mt-1 text-sm leading-6 text-[#6f6057]">Track guest responses.</p>
              </div>
            </div>
            <div className="grid gap-3 sm:grid-cols-3">
              <StatChip label="Accepted" value={counts[3].value} />
              <StatChip label="Pending" value="0" />
              <StatChip label="Declined" value="0" />
            </div>
            <Link href={`/wedding/${wedding.slug}/rsvp`} className="inline-flex h-11 w-full items-center justify-center rounded-full bg-[#2f2623] text-sm font-semibold text-white transition duration-200 hover:-translate-y-0.5 hover:bg-[#41352f]">
              View RSVP
            </Link>
          </div>

          <div className="space-y-3 rounded-[1.75rem] border border-white/70 bg-white/70 p-5 shadow-[0_12px_40px_rgba(121,92,70,0.08)]">
            <div className="flex items-start gap-4">
              <IconBubble><ImagesIcon /></IconBubble>
              <div>
                <p className="text-xl font-display text-[#2b211e]">Gallery</p>
                <p className="mt-1 text-sm leading-6 text-[#6f6057]">Upload and organize wedding photos.</p>
              </div>
            </div>
            <StatChip label="Photos Uploaded" value={counts[4].value} />
            <Link href={`/wedding/${wedding.slug}/gallery`} className="inline-flex h-11 w-full items-center justify-center rounded-full bg-[#2f2623] text-sm font-semibold text-white transition duration-200 hover:-translate-y-0.5 hover:bg-[#41352f]">
              Manage Gallery
            </Link>
          </div>

          <div className="space-y-3 rounded-[1.75rem] border border-white/70 bg-white/70 p-5 shadow-[0_12px_40px_rgba(121,92,70,0.08)]">
            <div className="flex items-start gap-4">
              <IconBubble><GlobeIcon /></IconBubble>
              <div>
                <p className="text-xl font-display text-[#2b211e]">Wedding Website</p>
                <p className="mt-1 text-sm leading-6 text-[#6f6057]">Customize your public wedding page.</p>
              </div>
            </div>
            <StatChip label="Website Status" value={counts[5].value} />
            <Link href={`/wedding/${wedding.slug}/website`} className="inline-flex h-11 w-full items-center justify-center rounded-full bg-[#2f2623] text-sm font-semibold text-white transition duration-200 hover:-translate-y-0.5 hover:bg-[#41352f]">
              Manage Website
            </Link>
          </div>
        </section>
      </div>
    </main>
  );
}
