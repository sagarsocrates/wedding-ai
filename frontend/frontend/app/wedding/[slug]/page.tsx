import type { Metadata } from "next";
import WeddingDetailsClient from "./wedding-details-client";

type WeddingPageProps = {
  params?: {
    slug?: string;
  };
  searchParams?: {
    brideName?: string;
    groomName?: string;
    createdAt?: string;
    updatedAt?: string;
  };
};

function formatDisplayName(value: string) {
  return value
    .split("-")
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ");
}

function getSlug(params?: WeddingPageProps["params"]) {
  return params?.slug?.trim() || "wedding-details";
}

function formatDateTime(value?: string) {
  const date = value ? new Date(value) : new Date();

  if (Number.isNaN(date.getTime())) {
    return "Just now";
  }

  return new Intl.DateTimeFormat("en", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(date);
}

export function generateMetadata({ params }: WeddingPageProps): Metadata {
  const slug = getSlug(params);

  return {
    title: `${formatDisplayName(slug)} | Wedding Details`,
    description: "Manage your wedding details, events, guests, invitations, and settings from one place.",
  };
}

export default function WeddingDetailsPage({ params, searchParams }: WeddingPageProps) {
  const slug = getSlug(params);
  const slugParts = slug.split("-");
  const groomName = searchParams?.groomName ?? formatDisplayName(slugParts[0] ?? slug);
  const brideName = searchParams?.brideName ?? formatDisplayName(slugParts[1] ?? slug);
  const createdAt = formatDateTime(searchParams?.createdAt);
  const updatedAt = formatDateTime(searchParams?.updatedAt);

  return (
    <WeddingDetailsClient
      wedding={{
        slug,
        groomName,
        brideName,
        createdAt,
        updatedAt,
      }}
    />
  );
}