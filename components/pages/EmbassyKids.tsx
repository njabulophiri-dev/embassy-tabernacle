import Link from "next/link";
import { ArrowRight, BookOpen, HeartHandshake, Sparkles } from "lucide-react";
import Layout from "../Layout";

const values = [
  {
    title: "Bible-based",
    description: "Helping children discover the truth of God's Word.",
    Icon: BookOpen,
  },
  {
    title: "Christ-centered",
    description: "Pointing little hearts to the love of Jesus.",
    Icon: HeartHandshake,
  },
  {
    title: "Fun and exciting",
    description: "A joyful place for children to learn and belong.",
    Icon: Sparkles,
  },
];

const galleryPhotos = [
  {
    src: "/images/embassy-kids/jesus-is-saviour.jpg",
    alt: "A child holding a sign sharing a message about Jesus",
  },
  {
    src: "/images/embassy-kids/children-at-church-1.jpg",
    alt: "A child and a ministry volunteer together at church",
  },
  {
    src: "/images/embassy-kids/children-at-church-2.jpg",
    alt: "A child enjoying time with the church community",
  },
  {
    src: "/images/embassy-kids/family-at-church.jpg",
    alt: "A father holding his young child at church",
  },
  {
    src: "/images/embassy-kids/children-together.jpg",
    alt: "Two children spending time together at church",
  },
];

export default function EmbassyKids() {
  return (
    <Layout>
      <main>
        <section className="relative isolate flex min-h-[68svh] items-end overflow-hidden bg-royal-950 sm:min-h-[620px] sm:items-center">
          <img
            src="/images/embassy-kids-coordinator.jpeg"
            alt=""
            className="absolute inset-0 h-full w-full object-cover object-center"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-royal-950/85 via-royal-950/45 to-royal-950/10"
          />
          <div className="relative mx-auto w-full max-w-7xl px-4 pb-16 pt-32 sm:px-6 sm:py-28 lg:px-8">
            <div className="max-w-2xl">
              <p className="text-sm font-bold uppercase tracking-[0.18em] text-brightGold">
                A place for little ambassadors
              </p>
              <h1 className="mt-3">
                <img
                  src="/images/embassy-kids/logo-nav.png"
                  alt="Embassy Kids"
                  className="h-auto w-[280px] max-w-full object-contain sm:w-[360px]"
                />
              </h1>
              <p className="mt-5 max-w-xl text-lg leading-8 text-white/90 sm:text-xl">
                Big faith, joyful hearts and a place to belong.
              </p>
              <Link
                href="/contact"
                className="mt-8 inline-flex items-center gap-2 rounded-full bg-embassyGold px-7 py-4 font-bold text-white shadow-xl transition hover:-translate-y-1 hover:bg-brightGold hover:text-royal-950"
              >
                Plan a family visit
                <ArrowRight aria-hidden="true" className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </section>

        <section className="bg-white px-4 py-20 sm:px-6 sm:py-24 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <div className="mx-auto max-w-3xl text-center">
              <p className="text-sm font-bold uppercase tracking-[0.18em] text-embassyGold">
                Growing together
              </p>
              <h2 className="mt-3 font-serif text-3xl font-bold text-royal-950 sm:text-4xl">
                A joyful church home for your children
              </h2>
              <p className="mt-5 text-lg leading-8 text-slate-600">
                Children enjoy a fun, Bible-based and Christ-centered
                experience. As they learn about Jesus and grow in faith, you can
                worship with peace of mind.
              </p>
            </div>

            <ul className="mt-12 grid gap-5 md:grid-cols-3">
              {values.map(({ title, description, Icon }) => (
                <li
                  key={title}
                  className="rounded-2xl border border-slate-200 bg-slate-50 p-6 text-center transition hover:-translate-y-1 hover:border-embassyGold/60 hover:shadow-glow"
                >
                  <span className="mx-auto grid h-12 w-12 place-items-center rounded-full bg-embassyGold/15 text-royal-950">
                    <Icon aria-hidden="true" className="h-6 w-6" />
                  </span>
                  <h3 className="mt-4 font-serif text-xl font-bold text-royal-950">
                    {title}
                  </h3>
                  <p className="mt-2 leading-6 text-slate-600">{description}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="bg-slate-50 px-4 py-20 sm:px-6 sm:py-24 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <div className="mx-auto max-w-2xl text-center">
              <p className="text-sm font-bold uppercase tracking-[0.18em] text-embassyGold">
                Life with us
              </p>
              <h2 className="mt-3 font-serif text-3xl font-bold text-royal-950 sm:text-4xl">
                Faith, family and joyful moments
              </h2>
            </div>
            <div className="mt-10 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-5">
              {galleryPhotos.map(({ src, alt }) => (
                <figure
                  key={src}
                  className="group overflow-hidden rounded-2xl bg-white shadow-sm"
                >
                  <img
                    src={src}
                    alt={alt}
                    className="aspect-[4/5] w-full object-cover transition duration-500 group-hover:scale-105"
                    loading="lazy"
                  />
                </figure>
              ))}
            </div>
            <div className="mt-12 text-center">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-full bg-royal-950 px-7 py-4 font-bold text-white transition hover:bg-embassyGold hover:text-royal-950"
              >
                Come visit us
                <ArrowRight aria-hidden="true" className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </section>
      </main>
    </Layout>
  );
}
