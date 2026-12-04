// HSRmusicID — lyric page (src/app/lirik/[slug]/page.tsx).
// Lyrics: src/lib/lyrics-data.ts (Hendra's own Notepad files, cleaned verbatim).

import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LYRIC_SONGS, getLyricSong } from "@/lib/lyrics-data";
import { SiteNav } from "@/components/site/nav";
import { Footer } from "@/components/site/footer";
import { PlayerBar, PlayerSpacer } from "@/components/site/player-bar";

export function generateStaticParams() {
  return LYRIC_SONGS.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const song = getLyricSong(slug);
  if (!song) return {};
  return {
    title: `Lirik ${song.title} - HSRmusicID`,
    description: `Lirik lagu ${song.title} oleh HSRmusicID${
      song.album ? `, dari album ${song.album}` : ""
    }. Lirik lengkap beserta video YouTube resmi.`,
    alternates: { canonical: `https://hsrmusic.my.id/lirik/${song.slug}` },
    openGraph: {
      title: `Lirik ${song.title} - HSRmusicID`,
      description: `Lirik lagu ${song.title} oleh HSRmusicID.`,
      url: `https://hsrmusic.my.id/lirik/${song.slug}`,
      type: "music.song",
    },
  };
}

function renderLyrics(lyrics: string) {
  const blocks: { label: string | null; lines: string[] }[] = [];
  let current: { label: string | null; lines: string[] } = { label: null, lines: [] };
  for (const raw of lyrics.split("\n")) {
    const line = raw.trimEnd();
    const m = line.trim().match(/^\[(.+)\]$/);
    if (m) {
      if (current.lines.length > 0 || current.label) blocks.push(current);
      current = { label: m[1], lines: [] };
    } else if (line.trim() === "") {
      if (current.lines.length > 0) current.lines.push("");
    } else {
      current.lines.push(line);
    }
  }
  if (current.lines.length > 0 || current.label) blocks.push(current);
  return blocks.map((b, i) => (
    <div key={i} className="mb-6 last:mb-0">
      {b.label && (
        <h2 className="mb-2 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-gold">
          {b.label}
        </h2>
      )}
      {b.lines.map((l, j) =>
        l === "" ? (
          <div key={j} className="h-3" aria-hidden />
        ) : (
          <p key={j} className="leading-relaxed text-foreground/90">
            {l}
          </p>
        )
      )}
    </div>
  ));
}

export default async function LyricPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const song = getLyricSong(slug);
  if (!song) notFound();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "MusicRecording",
    name: song.title,
    byArtist: {
      "@type": "MusicGroup",
      name: "HSRmusicID",
      url: "https://hsrmusic.my.id",
    },
    ...(song.album
      ? { inAlbum: { "@type": "MusicAlbum", name: song.album } }
      : {}),
    url: `https://hsrmusic.my.id/lirik/${song.slug}`,
    ...(song.youtubeId
      ? { sameAs: [`https://www.youtube.com/watch?v=${song.youtubeId}`] }
      : {}),
  };

  const others = LYRIC_SONGS.filter((s) => s.slug !== song.slug);

  return (
    <div className="flex min-h-screen flex-col">
      <SiteNav />
      <main className="flex-1 px-4 pb-16 pt-28 sm:px-6">
        <div className="mx-auto max-w-3xl">
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
          />
          <p className="mb-2 font-mono text-xs uppercase tracking-[0.25em] text-gold">
            Lirik Lagu
          </p>
          <h1 className="font-display text-4xl font-bold leading-tight sm:text-5xl">
            Lirik {song.title}
          </h1>
          <p className="mt-3 text-muted-foreground">
            oleh HSRmusicID
            {song.album ? ` · Album ${song.album}` : ""}
          </p>

          {song.youtubeId ? (
            <div className="mt-8 overflow-hidden rounded-2xl border border-border bg-card">
              <iframe
                className="aspect-video w-full"
                src={`https://www.youtube.com/embed/${song.youtubeId}`}
                title={`${song.title} - HSRmusicID (Official MV)`}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
          ) : (
            <p className="mt-8 rounded-2xl border border-border bg-card p-4 text-sm text-muted-foreground">
              Video YouTube untuk lagu ini belum tersedia di kanal HSRmusicID.
            </p>
          )}
          <div className="mt-4 flex flex-wrap gap-4 text-sm">
            {song.lyricVideoId && (
              <a
                className="text-gold underline-offset-4 hover:underline"
                href={`https://www.youtube.com/watch?v=${song.lyricVideoId}`}
                target="_blank"
                rel="noreferrer"
              >
                Tonton Lyric Video
              </a>
            )}
            {song.altVideoId && (
              <a
                className="text-gold underline-offset-4 hover:underline"
                href={`https://www.youtube.com/watch?v=${song.altVideoId}`}
                target="_blank"
                rel="noreferrer"
              >
                {song.slug === "sudahi-saja"
                  ? "Tonton versi Original"
                  : "Tonton versi alternatif"}
              </a>
            )}
          </div>

          <article className="mt-10 rounded-2xl border border-border bg-card p-6 sm:p-8">
            {renderLyrics(song.lyrics)}
          </article>

          <p className="mt-8 text-sm text-muted-foreground">
            <a href="/" className="text-gold underline-offset-4 hover:underline">
              ← Kembali ke Beranda
            </a>{" "}
            ·{" "}
            <a href="/lirik" className="text-gold underline-offset-4 hover:underline">
              Semua Lirik
            </a>
          </p>

          <h2 className="mt-12 font-display text-2xl font-bold">Lagu lainnya</h2>
          <ul className="mt-4 grid gap-2 sm:grid-cols-2">
            {others.map((s) => (
              <li key={s.slug}>
                <a
                  href={`/lirik/${s.slug}`}
                  className="block rounded-xl border border-border bg-card px-4 py-3 text-sm transition-colors hover:border-gold/60 hover:text-gold"
                >
                  {s.title}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </main>
      <Footer />
      <PlayerSpacer />
      <PlayerBar />
    </div>
  );
}
