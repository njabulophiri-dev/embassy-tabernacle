import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, Pause, Play } from "lucide-react";
import { siGooglemeet } from "simple-icons";
import Layout from "../Layout";

const landscapeImages = [
  "https://res.cloudinary.com/dae3qtnqt/image/upload/v1791920738/WhatsApp_Image_2026-10-06_at_11.54.30_2_d6qpyv.jpg",
  "https://res.cloudinary.com/dae3qtnqt/image/upload/v1791920566/WhatsApp_Image_2026-10-06_at_11.54.31_1_hurgul.jpg",
  "https://res.cloudinary.com/dae3qtnqt/image/upload/v1791920979/WhatsApp_Image_2026-10-06_at_11.54.29_k0fpma.jpg",
  "https://res.cloudinary.com/dae3qtnqt/image/upload/v1791920452/wmremove-1_enotcr.jpg",
  "https://res.cloudinary.com/dae3qtnqt/image/upload/v1791920931/WhatsApp_Image_2026-10-06_at_11.54.29_1_owcv1e.jpg",
  "https://res.cloudinary.com/dae3qtnqt/image/upload/v1791920403/wmremove-transformed_rqmyzh.jpg",
  "https://res.cloudinary.com/dae3qtnqt/image/upload/v1791920806/WhatsApp_Image_2026-10-06_at_11.54.30_amrcri.jpg",
];

const portraitImages = [
  "https://res.cloudinary.com/dae3qtnqt/image/upload/v1791921030/output-image_1_o6h9ap.jpg",
  "https://res.cloudinary.com/dae3qtnqt/image/upload/v1791920898/output-image_igincy.jpg",
  "https://res.cloudinary.com/dae3qtnqt/image/upload/v1791920849/output-image_2_femwhx.jpg",
  "https://res.cloudinary.com/dae3qtnqt/image/upload/v1791920659/WhatsApp_Image_2026-10-06_at_11.54.31_2_db737c.jpg",
  "https://res.cloudinary.com/dae3qtnqt/image/upload/v1791920617/WhatsApp_Image_2026-10-06_at_11.54.31_mxyols.jpg",
  "https://res.cloudinary.com/dae3qtnqt/image/upload/v1791920178/phototune.ai_1791919686_pqrtix.png",
  "https://res.cloudinary.com/dae3qtnqt/image/upload/v1791920122/hero1.png",
];

const prayerMeetHref = "https://meet.google.com/xya-cadd-eje";
const discipleRegistrationHref = "https://forms.gle/o69bm8JajfBqnJED8";

export default function Home() {
  const [isMobile, setIsMobile] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const [isPaused, setIsPaused] = useState<boolean | null>(null);
  const images = isMobile ? portraitImages : landscapeImages;
  const slides = [...images, ...images];
  const shouldPauseAnimation = isPaused ?? prefersReducedMotion;

  useEffect(() => {
    const mobileQuery = window.matchMedia("(max-width: 639px)");
    const reducedMotionQuery = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    );
    const updateMobile = () => setIsMobile(mobileQuery.matches);
    const updateReducedMotion = () =>
      setPrefersReducedMotion(reducedMotionQuery.matches);

    updateMobile();
    updateReducedMotion();
    mobileQuery.addEventListener("change", updateMobile);
    reducedMotionQuery.addEventListener("change", updateReducedMotion);

    return () => {
      mobileQuery.removeEventListener("change", updateMobile);
      reducedMotionQuery.removeEventListener("change", updateReducedMotion);
    };
  }, []);

  return (
    <Layout>
      <section className="home-hero relative isolate aspect-[4/5] min-h-[100svh] w-full overflow-hidden sm:aspect-[16/9] sm:min-h-0 lg:aspect-[21/9]">
        <div
          className="home-image-track absolute inset-0 z-10 flex"
          style={{
            width: "max-content",
            animationDuration: `${images.length * 6}s`,
            animationPlayState: shouldPauseAnimation ? "paused" : "running",
          }}
        >
          {slides.map((image, index) => (
            <div
              key={`${index}-${image}`}
              aria-hidden="true"
              className="relative h-full flex-none overflow-hidden"
              style={{ width: isMobile ? "75cqh" : "133.333333cqh" }}
            >
              <img
                src={image}
                alt=""
                className="absolute inset-0 h-full w-full scale-110 object-cover object-center blur-2xl"
                loading={index === 0 ? "eager" : "lazy"}
              />
              <img
                src={image}
                alt=""
                className="absolute inset-0 h-full w-full object-contain object-center"
                loading={index === 0 ? "eager" : "lazy"}
              />
            </div>
          ))}
        </div>
        <div className="absolute inset-0 z-20 bg-gradient-to-r from-black/60 via-black/25 to-black/10" />

        <div className="relative z-30 mx-auto flex h-full max-w-7xl flex-col justify-start px-4 pt-32 pb-24 sm:justify-center sm:px-6 sm:py-24 lg:px-8">
          <div className="max-w-3xl">
            <p className="mb-4 inline-flex whitespace-nowrap rounded-full border border-brightGold/50 bg-white/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.12em] text-brightGold backdrop-blur sm:mb-5 sm:text-sm sm:tracking-[0.18em]">
              Sunday worship at 09:00 AM
            </p>
            <h1 className="font-serif text-4xl font-bold leading-[1.1] tracking-normal text-white sm:text-6xl sm:leading-tight lg:text-7xl">
              Welcome to Embassy Tabernacle
            </h1>
            <p className="mt-5 max-w-2xl text-lg font-medium leading-7 text-white/90 sm:mt-6 sm:text-2xl sm:leading-8">
              Raising Ambassadors rooted in{" "}
              <span className="font-bold text-brightGold">Christ</span>
            </p>
          </div>
          {images.length > 1 && (
            <button
              type="button"
              onClick={() => setIsPaused(!shouldPauseAnimation)}
              aria-label={
                shouldPauseAnimation ? "Play slideshow" : "Pause slideshow"
              }
              className="relative mt-3 grid h-10 w-10 shrink-0 place-items-center self-end rounded-full border border-white/50 bg-black/30 text-white backdrop-blur transition hover:bg-white hover:text-royal-950 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brightGold sm:absolute sm:bottom-8 sm:right-8 sm:mt-0"
            >
              {shouldPauseAnimation ? (
                <Play aria-hidden="true" className="h-4 w-4" />
              ) : (
                <Pause aria-hidden="true" className="h-4 w-4" />
              )}
            </button>
          )}
        </div>
      </section>

      <section
        id="next-steps"
        className="scroll-mt-20 bg-royal-950 px-4 py-20 sm:px-6 sm:py-24 lg:px-8"
      >
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="font-serif text-4xl font-bold text-white sm:text-5xl">
              Grow with us, wherever you are
            </h2>
            <p className="mt-4 text-base leading-7 text-white/75 sm:text-lg">
              At Embassy Tabernacle, you’ll find a warm church family rooted in
              God’s Word and centered on Christ. Worship with us on Sundays,
              connect through weekly online prayer and Bible study or bring your
              children to grow in faith. Come as you are! We’d love to welcome
              you.
            </p>
          </div>

          <div className="mx-auto mt-14 grid max-w-6xl gap-12 sm:grid-cols-2 lg:grid-cols-3">
            <article className="mx-auto flex w-full max-w-sm flex-col">
              <div className="aspect-[4/3] overflow-hidden rounded-xl bg-white">
                <img
                  src="/images/embassy-kids-coordinator.jpeg"
                  alt=""
                  className="h-full w-full object-cover"
                  loading="lazy"
                />
              </div>
              <div className="relative z-10 mx-auto -mt-2 flex min-h-[180px] flex-1 w-[86%] flex-col rounded-xl bg-white p-4 text-center shadow-xl">
                <div className="flex h-10 items-center justify-center">
                  <img
                    src="/images/embassy-kids/logo.png"
                    alt="Embassy Kids"
                    className="h-5 w-auto max-w-[220px] object-contain"
                  />
                </div>
                <p className="mt-1 text-sm leading-5 text-slate-600">
                  Christ-centered, Bible-based fun. Peace of mind for families.
                </p>
                <Link
                  href="/embassy-kids"
                  className="mt-3 inline-flex items-center justify-center gap-1 text-sm font-bold text-royal-950 hover:text-embassyGold"
                >
                  Explore
                  <ArrowRight aria-hidden="true" className="h-4 w-4" />
                </Link>
              </div>
            </article>

            <article className="mx-auto flex w-full max-w-sm flex-col">
              <div className="aspect-[4/3] overflow-hidden rounded-xl bg-white">
                <img
                  src="/images/weekly-online-gathering.png"
                  alt="Embassy Tabernacle invites you to join live online every Wednesday"
                  className="h-full w-full object-cover object-center"
                  loading="lazy"
                />
              </div>
              <div className="relative z-10 mx-auto -mt-2 flex min-h-[180px] flex-1 w-[86%] flex-col rounded-xl bg-white p-4 text-center shadow-xl">
                <h3 className="flex h-10 items-center justify-center font-bold text-royal-950">
                  Join us online
                </h3>
                <p className="mt-1 text-sm font-semibold text-royal-950">
                  Weekly prayer &amp; Bible study
                </p>
                <p className="mt-1 text-sm leading-5 text-slate-600">
                  Wednesdays · 5:00 AM &amp; 7:00 PM · Same link weekly
                </p>
                <a
                  href={prayerMeetHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-flex items-center justify-center gap-1 text-sm font-bold text-royal-950 hover:text-embassyGold"
                >
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 24 24"
                    className="h-4 w-4 shrink-0 fill-[#00897B]"
                  >
                    <path d={siGooglemeet.path} />
                  </svg>
                  Google Meet link
                  <ArrowRight aria-hidden="true" className="h-4 w-4" />
                </a>
              </div>
            </article>

            <article className="mx-auto flex w-full max-w-sm flex-col sm:col-span-2 lg:col-span-1">
              <div className="aspect-[4/3] overflow-hidden rounded-xl bg-gradient-to-r from-neutral-900 to-neutral-700">
                <img
                  src="/images/iamadisciple-logo.jpg"
                  alt="IAmADisciple Program"
                  className="h-full w-full object-cover object-center"
                  loading="lazy"
                />
              </div>
              <div className="relative z-10 mx-auto -mt-2 flex min-h-[180px] flex-1 w-[86%] flex-col rounded-xl bg-white p-4 text-center shadow-xl">
                <h3 className="flex h-10 items-center justify-center font-bold text-royal-950">
                  IAmADisciple
                </h3>
                <p className="mt-1 text-sm leading-5 text-slate-600">
                  Want to Grow in Christ? · Cohort 3 ·{" "}
                  <span className="whitespace-nowrap">1 April</span> – 30 August
                </p>
                <a
                  href={discipleRegistrationHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-flex items-center justify-center gap-1 text-sm font-bold text-royal-950 hover:text-embassyGold"
                >
                  Registration link
                  <ArrowRight aria-hidden="true" className="h-4 w-4" />
                </a>
                <details className="mt-3 text-left">
                  <summary className="cursor-pointer text-center text-xs font-semibold text-slate-600">
                    Cohort FAQs Answered
                  </summary>
                  <p className="mt-2 text-xs leading-5 text-slate-600">
                    Open to non-members. 70% online; 30% compulsory face-to-face
                    sessions.
                  </p>
                </details>
              </div>
            </article>
          </div>

          <div className="mt-12 flex flex-col justify-center gap-3 sm:flex-row sm:gap-4">
            <Link
              href="/contact"
              className="rounded-full bg-embassyGold px-8 py-3 text-center text-base font-bold text-white shadow-xl shadow-black/20 transition hover:-translate-y-1 hover:bg-brightGold hover:text-royal-950 sm:py-4"
            >
              Plan Your Sunday Visit
            </Link>
            <Link
              href="/sermons"
              className="rounded-full border-2 border-white px-8 py-3 text-center text-base font-bold text-white transition hover:-translate-y-1 hover:bg-white hover:text-royal-950 sm:py-4"
            >
              Watch a Sermon
            </Link>
          </div>
        </div>
      </section>

      {/*<section className="bg-white px-4 py-10 sm:px-6">
        <div className="mx-auto flex max-w-7xl flex-col items-center gap-6">
          <div className="flex flex-wrap justify-center gap-4">
            {socialLinks.map(
              ({
                label,
                href,
                Icon,
              }: {
                label: string;
                href: string;
                Icon: any;
              }) => {
                const classes =
                  "grid h-12 w-12 place-items-center rounded-full border border-royal-950/10 bg-white text-royal-950 shadow-sm transition hover:-translate-y-1 hover:border-embassyGold hover:bg-embassyGold hover:text-white hover:shadow-lg";
                const content =
                  typeof Icon === "function" ? (
                    <Icon className="h-5 w-5" />
                  ) : (
                    <svg
                      className="h-5 w-5"
                      viewBox="0 0 24 24"
                      dangerouslySetInnerHTML={{ __html: Icon.svg }}
                    />
                  );

                return href.startsWith("http") ? (
                  <a
                    key={label}
                    href={href}
                    aria-label={label}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={classes}
                    onClick={(e) => {
                      e.preventDefault();
                      window.open(href, "_blank", "noopener,noreferrer");
                    }}
                  >
                    {content}
                  </a>
                ) : (
                  <Link
                    key={label}
                    href={href}
                    aria-label={label}
                    className={classes}
                  >
                    {content}
                  </Link>
                );
              },
            )}
          </div>
        </div>
      </section>*/}
      {/* <section className="bg-slate-50 px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-6 md:grid-cols-3">
          {stats.map(({ label, detail, Icon }) => {
            const IconComponent = Icon as unknown as React.ComponentType<
              React.SVGProps<SVGSVGElement>
            >;
            return (
              <article
                key={label}
                className="rounded-xl border border-slate-200 bg-white p-8 text-center shadow-sm transition hover:-translate-y-2 hover:shadow-glow"
              >
                <div className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-royal-950 text-brightGold">
                  <IconComponent className="h-7 w-7" />
                </div>
                <h2 className="mt-6 font-serif text-3xl font-bold text-royal-950">
                  {label}
                </h2>
                <p className="mt-3 text-sm leading-6 text-gray-500">{detail}</p>
              </article >
            );
          })}
        </div>
      </section > */}
    </Layout>
  );
}
