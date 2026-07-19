import type { Metadata } from 'next';

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000';
const ogImage = 'https://ik.imagekit.io/3phdnlhoo3/Screenshot%20from%202026-02-03%2014-30-48.png';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ roomId: string }>;
}): Promise<Metadata> {
  const { roomId } = await params;

  return {
    title: `Room ${roomId} - WatchNChill`,
    description: `Join watch party room ${roomId}. Watch videos together with friends in perfect sync, chat live, and enjoy YouTube together.`,
    openGraph: {
      title: `Room ${roomId} - WatchNChill`,
      description: `Join watch party room ${roomId}. Watch videos together with friends in perfect sync.`,
      url: `${siteUrl}/room/${roomId}`,
      images: [ogImage],
    },
    twitter: {
      card: 'summary_large_image',
      title: `Room ${roomId} - WatchNChill`,
      description: `Join watch party room ${roomId}. Watch videos together with friends in perfect sync.`,
      images: [ogImage],
    },
    alternates: {
      canonical: `${siteUrl}/room/${roomId}`,
    },
  };
}

export default function RoomLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}

