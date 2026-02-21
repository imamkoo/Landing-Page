'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { MagneticButton } from '@/components/magnetic-button';

gsap.registerPlugin(ScrollTrigger);

const painPoints = [
  'Capek menjawab chat "Ready kak?" tapi ujung-ujungnya pembeli PHP.',
  'Kehilangan omset gara-gara admin telat membalas chat.',
  'Pusing merekap totalan harga manual dan sering salah hitung.',
  'Ragu menjual harga normal karena kompetitor banting harga.'
];

const solutions = [
  'Keranjang Pintar Anti-PHP: Pembeli pilih barang, sistem hitung total otomatis.',
  'Kelola via Google Sheets: Ganti harga & stok lewat HP Anda.',
  'Aplikasi Tanpa Download (PWA): Web nempel di layar HP pelanggan.',
  'Desain Premium: Tingkatkan trust pembeli dalam 3 detik.'
];

export default function Home() {
  const heroWordsRef = useRef<HTMLSpanElement[]>([]);

  useEffect(() => {
    const lenis = new Lenis({
      smoothWheel: true,
      duration: 1.15,
      wheelMultiplier: 0.9,
      lerp: 0.09
    });

    const raf = (time: number) => {
      lenis.raf(time);
      requestAnimationFrame(raf);
    };
    requestAnimationFrame(raf);

    gsap.to(heroWordsRef.current, {
      yPercent: -120,
      opacity: 1,
      duration: 1.1,
      stagger: 0.08,
      ease: 'power3.out'
    });

    gsap.utils.toArray<HTMLElement>('[data-fade]').forEach((element) => {
      gsap.fromTo(
        element,
        { y: 28, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: element,
            start: 'top 78%'
          }
        }
      );
    });

    gsap.utils.toArray<HTMLElement>('[data-parallax]').forEach((element) => {
      gsap.fromTo(
        element,
        { y: -25 },
        {
          y: 25,
          ease: 'none',
          scrollTrigger: {
            trigger: element,
            scrub: true
          }
        }
      );
    });

    return () => {
      lenis.destroy();
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, []);

  return (
    <main className="bg-pitch text-white">
      <nav className="sticky top-0 z-50 border-b border-[#1f1f1f] bg-[#0a0a0a]/70 backdrop-blur-sm">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 md:px-10">
          <p className="text-sm tracking-wide text-neutral-200">
            Imam.ko <span className="ml-2 inline-block h-2 w-2 animate-pulse rounded-full bg-lime" />
          </p>
          <MagneticButton className="rounded-full border border-[#2f2f2f] px-5 py-2 text-sm font-medium text-white transition-colors hover:border-lime hover:text-lime">
            Konsultasi Gratis
          </MagneticButton>
        </div>
      </nav>

      <section className="mx-auto max-w-7xl px-6 pb-28 pt-28 md:px-10 md:pb-40 md:pt-36">
        <div className="max-w-5xl">
          <h1 className="font-display text-[14vw] font-semibold uppercase leading-[0.9] tracking-[-0.04em] md:text-[7.8rem]">
            <span className="mask-word block"><span ref={(el) => el && (heroWordsRef.current[0] = el)}>Tingkatkan Omset</span></span>
            <span className="mask-word block"><span ref={(el) => el && (heroWordsRef.current[1] = el)}>Tanpa Perang Harga.</span></span>
          </h1>
          <p className="mt-12 max-w-2xl text-lg leading-relaxed text-muted">
            Sistem Web Auto-Order untuk terima pesanan 24 jam non-stop. Bebaskan bisnis Anda dari potongan admin aplikasi yang mencekik. Selesai dalam 48 jam.
          </p>
          <MagneticButton className="mt-10 rounded-full bg-lime px-8 py-4 text-sm font-semibold tracking-wide text-black shadow-[0_0_40px_rgba(191,255,0,0.16)]">
            Lihat Demo Sistemnya
          </MagneticButton>
        </div>
      </section>

      <section data-fade className="mx-auto max-w-6xl border-y border-[#232323] px-6 py-24 md:px-10 md:py-32">
        <p className="max-w-5xl text-xl leading-relaxed text-neutral-200 md:text-3xl md:leading-[1.5]">
          Saya melihat banyak UMKM lokal punya produk luar biasa. Tapi sayang, banyak yang sulit berkembang karena kelelahan melayani pesanan manual via WhatsApp, atau terjebak &#39;perang harga&#39; di marketplace. Saya ingin UMKM memiliki &#39;Rumah Digital&#39; sendiri yang elegan, mandiri, dan bekerja layaknya kasir profesional yang tak pernah tidur.
        </p>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-24 md:px-10 md:py-32">
        <h2 data-fade className="font-display text-4xl tracking-tight md:text-6xl">Apakah Anda Merasakan Ini?</h2>
        <div className="mt-12 grid border border-[#333333] md:grid-cols-2">
          {painPoints.map((item) => (
            <article key={item} data-fade className="border border-[#333333] p-8 text-lg text-neutral-200 md:min-h-40">
              {item}
            </article>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-24 md:px-10 md:py-32">
        <h2 data-fade className="font-display text-4xl tracking-tight md:text-6xl">Sistem yang Mengubah Cara Anda Berbisnis.</h2>
        <div className="mt-14 grid gap-6 md:grid-cols-2">
          {solutions.map((item) => (
            <div key={item} data-fade className="flex items-start gap-4 border border-[#2f2f2f] p-7">
              <span className="mt-2 h-2.5 w-2.5 rounded-full bg-lime" />
              <p className="text-lg text-neutral-200">{item}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-24 md:px-10 md:py-32">
        <h2 data-fade className="font-display text-4xl tracking-tight md:text-6xl">Live Demo</h2>
        <div className="mt-14 grid gap-8 md:grid-cols-2">
          {['Katalog Fashion/Hijab', 'Katalog Hampers/F&B'].map((title) => (
            <div key={title} data-fade className="group relative overflow-hidden rounded-[4px] border border-[#2b2b2b]">
              <div data-parallax className="h-[360px] bg-gradient-to-br from-[#1f1f1f] to-[#0d0d0d]" />
              <div className="absolute inset-0 flex flex-col justify-between p-8">
                <p className="font-display text-3xl tracking-tight">{title}</p>
                <button className="w-fit translate-y-4 rounded-full border border-lime/70 px-5 py-2 text-sm text-lime opacity-0 transition duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                  Coba Demo
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-5xl border border-[#333333] bg-charcoal px-6 py-16 text-center md:py-20">
        <p className="inline-block rounded-full border border-lime/40 px-4 py-2 text-xs font-semibold tracking-[0.18em] text-lime">
          SISA 3 SLOT PROMO LEBARAN
        </p>
        <p className="mt-10 text-2xl text-neutral-500 line-through">Rp 750.000</p>
        <p className="font-display mt-2 text-6xl font-semibold tracking-tight text-lime md:text-8xl">Rp 247.000</p>
        <p className="mt-6 text-neutral-300">Garansi 48 Jam Kerja &amp; Gratis Domain Lokal 1 Tahun</p>
        <MagneticButton className="mt-10 rounded-full bg-lime px-10 py-5 text-sm font-bold tracking-[0.16em] text-black">
          AMANKAN SLOT PROMO
        </MagneticButton>
      </section>

      <footer className="mx-auto mt-28 max-w-7xl px-6 pb-20 pt-24 md:px-10">
        <h2 className="font-display text-[16vw] leading-none tracking-[-0.04em] md:text-[10rem]">SIAP MULAI?</h2>
        <div className="mt-8 flex justify-end">
          <MagneticButton className="rounded-full border border-lime bg-lime px-8 py-4 text-sm font-semibold text-black shadow-[0_0_35px_rgba(191,255,0,0.24)]">
            WhatsApp Sekarang
          </MagneticButton>
        </div>
      </footer>
    </main>
  );
}
