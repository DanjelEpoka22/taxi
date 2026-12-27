'use client';

// Shfaqet vetëm kur ka foto te public/images/galeria/.
export default function Gallery({ photos }) {
  if (!photos.length) return null;
  return (
    <section className="max-w-6xl mx-auto px-5 pt-20 md:pt-28 grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      {photos.map((p) => <img key={p} src={`/images/galeria/${p}`} alt="Taxi Luli" loading="lazy" className="w-full aspect-[4/3] object-cover rounded-xl border border-[var(--border)]" />)}
    </section>
  );
}
