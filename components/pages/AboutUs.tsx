import Link from "next/link";
import {
  BookOpen,
  ExternalLink,
  HandHeart,
  HeartHandshake,
  MapPin,
  Megaphone,
  UsersRound,
  type LucideIcon,
} from "lucide-react";
import Layout from "../Layout";

const biblicalPillars: { title: string; Icon: LucideIcon }[] = [
  { title: "Doctrine of Scripture", Icon: BookOpen },
  { title: "Prayer", Icon: HandHeart },
  { title: "Love", Icon: HeartHandshake },
  { title: "Evangelism", Icon: Megaphone },
  { title: "Discipleship", Icon: UsersRound },
];

const leaders = [
  {
    name: "Pastor Bonginkosi Ndlela",
    role: "Senior Pastor",
    image:
      "https://res.cloudinary.com/dae3qtnqt/image/upload/v1793346379/PHOTO-2026-10-25-08-39-18_qyumzk.jpg",
  },
  {
    name: "First Lady Nompumelelo Ndlela",
    role: "Senior Pastor",
    image:
      "https://res.cloudinary.com/dae3qtnqt/image/upload/v1792489998/PHOTO-2026-10-20-11-46-25_fnmjou.jpg",
  },
];

export default function AboutUs() {
  return (
    <Layout>
      <section className="relative overflow-hidden bg-slate-50 px-4 pb-24 pt-24 sm:px-6 sm:pb-32 sm:pt-28 lg:px-8">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-embassyGold/10 blur-3xl"
        />
        <div className="relative mx-auto max-w-7xl">
          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
            <div className="relative">
              <div
                aria-hidden="true"
                className="absolute -bottom-4 -right-4 h-full w-full rounded-3xl border border-embassyGold/50"
              />
              <img
                src="https://res.cloudinary.com/dae3qtnqt/image/upload/v1783451162/AboutUs_kr8h9o.jpg"
                alt="Church congregation gathered inside a sanctuary"
                className="relative h-[360px] w-full rounded-3xl object-cover shadow-glow sm:h-[520px]"
              />
            </div>

            <div className="lg:py-8">
              <p className="text-sm font-bold uppercase tracking-[0.18em] text-embassyGold">
                About Embassy
              </p>
              <h1 className="mt-3 font-serif text-4xl font-bold tracking-normal text-royal-950 sm:text-5xl">
                Our Story
              </h1>
              <p className="mt-8 text-sm font-bold uppercase tracking-[0.18em] text-embassyGold">
                Our{" "}
                <span className="relative inline-flex px-2 py-1">
                  Vision
                  <svg
                    aria-hidden="true"
                    className="pointer-events-none absolute -inset-x-2 -inset-y-1 h-[calc(100%+0.5rem)] w-[calc(100%+1rem)] overflow-visible"
                    viewBox="0 0 130 54"
                    fill="none"
                  >
                    <path
                      d="M65 6C98 5 122 12 122 27C122 43 95 49 64 48C31 48 8 42 8 27C8 12 34 6 65 6Z"
                      stroke="currentColor"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      className="text-embassyGold"
                    />
                    <path
                      d="M67 8C96 7 119 14 120 27C121 40 95 46 65 46C34 46 10 40 10 27C10 14 37 8 67 8Z"
                      stroke="currentColor"
                      strokeWidth="0.8"
                      strokeLinecap="round"
                      className="text-embassyGold/70"
                    />
                  </svg>
                </span>
              </p>
              <blockquote className="mt-4 border-l-4 border-embassyGold pl-6 font-serif text-2xl font-bold leading-relaxed text-royal-950 sm:text-3xl">
                Raising Ambassadors rooted in Christ, manifesting His character
                and making Him known everywhere.
              </blockquote>
              <p className="mt-6 max-w-xl text-lg leading-8 text-slate-600">
                Embassy Tabernacle is a Bible-based, Christ-centered and
                Spirit-led church. Our faith and life together are shaped by the
                foundations of Scripture.
              </p>
            </div>
          </div>

          <div className="mt-16 border-t border-slate-200 pt-12 sm:mt-20 sm:pt-14">
            <div className="max-w-2xl">
              <p className="text-sm font-bold uppercase tracking-[0.18em] text-embassyGold">
                Founded On
              </p>
              <h2 className="mt-3 font-serif text-3xl font-bold text-royal-950 sm:text-4xl">
                5 Biblical Pillars
              </h2>
            </div>
            <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
              {biblicalPillars.map(({ title, Icon }) => (
                <li
                  key={title}
                  className="flex min-h-24 items-center gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:border-embassyGold/60 hover:shadow-glow"
                >
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-embassyGold/15 text-royal-950">
                    <Icon aria-hidden="true" className="h-5 w-5" />
                  </span>
                  <span className="font-semibold leading-snug text-royal-950">
                    {title}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="bg-white px-4 pb-20 pt-12 sm:px-6 sm:pb-20 sm:pt-16 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-embassyGold">
              Shepherding with purpose
            </p>
            <h2 className="mt-3 font-serif text-4xl font-bold text-royal-950">
              Our Leadership
            </h2>
          </div>

          <div className="mx-auto mt-12 grid max-w-4xl gap-8 md:grid-cols-2">
            {leaders.map((leader) => (
              <article
                key={leader.name}
                className="rounded-xl border border-slate-200 bg-white p-8 text-center shadow-sm transition hover:-translate-y-2 hover:shadow-glow"
              >
                <img
                  src={leader.image}
                  alt={leader.name}
                  className="mx-auto h-36 w-36 rounded-full object-cover ring-4 ring-embassyGold/30"
                />
                <h3 className="mt-6 font-serif text-2xl font-bold text-royal-950">
                  {leader.name}
                </h3>
                <p className="mt-1 text-sm font-bold uppercase tracking-[0.14em] text-embassyGold">
                  {leader.role}
                </p>
                <p className="mt-4 text-sm leading-6 text-gray-500">
                  {leader.bio}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-slate-50 px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.18em] text-embassyGold">
                Visit this week
              </p>
              <h2 className="mt-3 font-serif text-4xl font-bold text-royal-950">
                Find Us
              </h2>
              <p className="mt-5 flex items-start gap-3 text-lg leading-8 text-gray-600">
                <MapPin className="mt-1 h-6 w-6 shrink-0 text-embassyGold" />1
                Pitsani Rd, Kelland, Johannesburg, 2194
              </p>
              <Link
                href="https://maps.app.goo.gl/qPY6ZdyW3zeoN4FE7"
                className="mt-8 inline-flex items-center gap-2 rounded-full bg-royal-950 px-7 py-4 text-sm font-bold text-white shadow-lg transition hover:-translate-y-1 hover:bg-embassyGold"
              >
                Get Directions
                <ExternalLink className="h-4 w-4" />
              </Link>
            </div>
            <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-glow">
              <iframe
                title="Embassy Tabernacle Church map"
                src="https://www.google.com/maps?q=1%20Pitsani%20Rd,%20Kelland(Northcliff),%20Johannesburg,%202194&output=embed"
                className="h-[360px] w-full"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
