// HSRmusicID — lyric index (src/app/lirik/page.tsx).

import type { Metadata } from "next";
import { LYRIC_SONGS } from "@/lib/lyrics-data";
import { SiteNav } from "@/components/site/nav";
import { Footer } from "@/components/site/footer";
import { PlayerBar, PlayerSpacer } from "@/components/site/player-bar";

export const metadata: Metadata = {
  title: "Lirik Lagu HSRmusicID",
  description:
    "Kumpulan lirik lagu HSRmusicID — lirik lengkap lagu galau Indonesia, pop ballad, dan folk-akustik.",
  alternates: { canonical: "https://hsrmusic.my.id/lirik/" },
};

const GROUP_ORDER = ["Sisi Lelaki", "Sisi Wanita", "Cerita Kita", "Single", "Lainnya"];

export default function LyricIndexPage() {
  const groups = new Map<string, typeof LYRIC_SONGS>();
  for (const song of LYRIC_SONGS) {
    const key = song.album ?? "Lainnya";
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key)!.push(song);
  }
  return (
    <div className="flex min-h-screen flex-col">
      <SiteNav />
      <main className="flex-1 px-4 pb-16 pt-28 sm:px-6">
        <div className="mx-auto max-w-3xl">
          <p className="mb-2 font-mono text-xs uppercase tracking-[0.25em] text-gold">
            HSRmusicID
          </p>
          <h1 className="font-display text-4xl font-bold leading-tight sm:text-5xl">
            Lirik Lagu HSRmusicID
          </h1>
          <p className="mt-3 text-muted-foreground">
            Lirik lengkap {LYRIC_SONGS.length} lagu HSRmusicID. Klik judul lagu untuk
            membaca lirik dan menonton video resminya.
          </p>
          {GROUP_ORDER.filter((g) => groups.has(g)).map((group) => (
            <section key={group} className="mt-10">
              <h2 className="font-display text-2xl font-bold">{group}</h2>
              <ul className="mt-4 grid gap-2 sm:grid-cols-2">
                {groups.get(group)!.map((s) => (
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
            </section>
          ))}
          <p className="mt-10 text-sm text-muted-foreground">
            <a href="/" className="text-gold underline-offset-4 hover:underline">
              ← Kembali ke Beranda
            </a>
          </p>
        </div>
      </main>
      <Footer />
      <PlayerSpacer />
      <PlayerBar />
    </div>
  );
}
