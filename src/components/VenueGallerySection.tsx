import { MonitorSmartphone, QrCode } from "lucide-react";
import { ImagePlaceholder } from "./ImagePlaceholder";
import { FadeReveal, TextReveal } from "./MotionPrimitives";

interface GalleryFrame {
  label: string;
  src: string;
  alt: string;
  dimensions: string;
  title: string;
  caption: string;
  Icon: typeof MonitorSmartphone;
}

const GALLERY_FRAMES: ReadonlyArray<GalleryFrame> = [
  {
    label: "Front-Desk Check-In & Walk-In Queue",
    src: "/images/gallery-front-desk.jpg",
    alt: "Minimalist dark slate and natural oak venue reception desk with a booking schedule tablet",
    dimensions: "1200 × 900 px",
    title: "Counter & walk-in speed",
    caption:
      "Fast tablet or desktop workflow for walk-in queues, extensions, and snack add-ons.",
    Icon: MonitorSmartphone,
  },
  {
    label: "Player Online Booking & QR Entry",
    src: "/images/gallery-mobile-qr.jpg",
    alt: "Guest holding a smartphone displaying a clean white-and-emerald QR entry pass inside a gaming lounge",
    dimensions: "1200 × 900 px",
    title: "Self-serve mobile booking",
    caption:
      "Branded slot reservations with prepaid checkout and instant QR gate entry.",
    Icon: QrCode,
  },
];

export function VenueGallerySection() {
  return (
    <section className="bg-[#f8fafc]">
      <div className="max-w-[1280px] mx-auto px-4 md:px-8 py-16 lg:py-24">
        <div className="max-w-[620px] mb-10">
          <p className="font-mono font-semibold text-[11px] leading-4 tracking-[0.14em] uppercase text-[#008744] mb-3">
            03 — ON THE FLOOR
          </p>

          <TextReveal
            as="h2"
            text="Designed for busy venue floors"
            className="font-display font-semibold text-[28px] sm:text-[32px] leading-[1.15] tracking-[-0.02em] text-[#0f172a] mb-3"
          />

          <p className="font-sans text-[15px] lg:text-[16px] leading-6 text-[#475569]">
            Dedicated media spaces ready for your counter photos, player booking
            screens, and venue photography.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {GALLERY_FRAMES.map((frame, idx) => {
            const Icon = frame.Icon;
            return (
              <FadeReveal key={frame.label} delay={idx * 0.1}>
                <figure className="group rounded-xl border border-[var(--border-subtle)] hover:border-[var(--border-strong)] bg-white overflow-hidden shadow-[0_1px_2px_rgba(15,23,42,0.04)] hover:shadow-[0_10px_28px_rgba(15,23,42,0.06)] transition-[border-color,box-shadow] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]">
                  <ImagePlaceholder
                    aspectClass="aspect-[4/3]"
                    framed={false}
                    src={frame.src}
                    alt={frame.alt}
                    label={frame.label}
                    dimensions={frame.dimensions}
                  />

                  <figcaption className="p-5 sm:p-6 border-t border-[var(--border-subtle)] flex items-start gap-3.5">
                    <div className="size-9 rounded-lg bg-[#ecfdf5] border border-[var(--border-accent-soft)] flex items-center justify-center text-[#008744] shrink-0 mt-0.5 transition-transform duration-300 ease-[cubic-bezier(0.34,1.4,0.64,1)] group-hover:scale-105">
                      <Icon className="size-4" aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="font-display font-semibold text-[16px] leading-6 text-[#0f172a] mb-1">
                        {frame.title}
                      </h3>
                      <p className="font-sans text-[13px] leading-5 text-[#475569]">
                        {frame.caption}
                      </p>
                    </div>
                  </figcaption>
                </figure>
              </FadeReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
