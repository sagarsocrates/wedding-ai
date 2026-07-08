import type { Metadata } from "next";
import WeddingDetailsClient from "./wedding-dashboard-client";

type WeddingPageProps = {
  params: Promise<{
    slug: string;
  }>;
  searchParams: Promise<{
    id?: string;
    brideName?: string;
    groomName?: string;
    createdAt?: string;
    updatedAt?: string;
  }>;
};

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

export async function generateMetadata({
  params,
}: WeddingPageProps): Promise<Metadata> {
  const { slug } = await params;

  return {
    title: `${slug} | Wedding Dashboard`,
    description:
      "Manage your wedding details, events, guests, invitations, and settings from one place.",
  };
}

export default async function WeddingDetailsPage({
  params,
  searchParams,
}: WeddingPageProps) {
  const { slug } = await params;
  const query = await searchParams;

  return (
    <WeddingDetailsClient
      wedding={{
        id: query.id ?? "",
        slug,
        groomName: query.groomName ?? "",
        brideName: query.brideName ?? "",
        createdAt: formatDateTime(query.createdAt),
        updatedAt: formatDateTime(query.updatedAt),
      }}
    />
  );
}