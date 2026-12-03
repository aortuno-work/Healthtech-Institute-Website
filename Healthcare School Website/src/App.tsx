import { useEffect, useState, type FormEvent, type ReactNode } from "react";

type IconName =
  | "arrow"
  | "briefcase"
  | "building"
  | "cap"
  | "check"
  | "chevron"
  | "code"
  | "facebook"
  | "flask"
  | "heart"
  | "instagram"
  | "mail"
  | "menu"
  | "phone"
  | "pill"
  | "pin"
  | "pulse"
  | "quote"
  | "star"
  | "x";

function Icon({ name, className = "h-5 w-5" }: { name: IconName; className?: string }) {
  const paths: Record<IconName, ReactNode> = {
    arrow: (
      <>
        <path d="M5 12h14" />
        <path d="m13 6 6 6-6 6" />
      </>
    ),
    briefcase: (
      <>
        <rect x="3" y="7" width="18" height="13" rx="2" />
        <path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 12h18" />
      </>
    ),
    building: (
      <>
        <path d="M4 21V4h12v17M16 9h4v12M8 8h4M8 12h4M8 16h4M2 21h20" />
      </>
    ),
    cap: (
      <>
        <path d="m2 10 10-5 10 5-10 5L2 10Z" />
        <path d="M6 12.5V17c3 2.5 9 2.5 12 0v-4.5M22 10v6" />
      </>
    ),
    check: <path d="m5 12 4 4L19 6" />,
    chevron: <path d="m9 18 6-6-6-6" />,
    code: (
      <>
        <path d="m8 9-4 3 4 3M16 9l4 3-4 3M14 5l-4 14" />
      </>
    ),
    facebook: <path d="M14 8h3V4h-3c-3 0-5 2-5 5v3H6v4h3v6h4v-6h3l1-4h-4V9c0-.7.3-1 1-1Z" />,
    flask: (
      <>
        <path d="M9 3h6M10 3v6l-5 9a2 2 0 0 0 1.8 3h10.4a2 2 0 0 0 1.8-3l-5-9V3" />
        <path d="M7 15h10" />
      </>
    ),
    heart: (
      <>
        <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 21l8.8-8.6a5.5 5.5 0 0 0 0-7.8Z" />
        <path d="M4 12h4l1.5-3 2.2 6 1.8-3H20" />
      </>
    ),
    instagram: (
      <>
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <path d="M17.5 6.5h.01" />
      </>
    ),
    mail: (
      <>
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <path d="m3 7 9 6 9-6" />
      </>
    ),
    menu: <path d="M4 7h16M4 12h16M4 17h16" />,
    phone: (
      <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 2 .7 2.9a2 2 0 0 1-.5 2.1L8 10a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.5c.9.3 1.9.6 2.9.7a2 2 0 0 1 1.7 2Z" />
    ),
    pill: (
      <>
        <path d="M10.5 20.5 3.5 13.5a5 5 0 0 1 7-7l7 7a5 5 0 0 1-7 7Z" />
        <path d="m7 10 7 7" />
      </>
    ),
    pin: (
      <>
        <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" />
        <circle cx="12" cy="10" r="2.5" />
      </>
    ),
    pulse: <path d="M3 12h4l2-7 4 14 2-7h6" />,
    quote: (
      <path d="M9 11H5a4 4 0 0 1 4-4v8a4 4 0 0 1-4 4M19 11h-4a4 4 0 0 1 4-4v8a4 4 0 0 1-4 4" />
    ),
    star: <path d="m12 2.5 3 6.1 6.7 1-4.9 4.7 1.2 6.7-6-3.2-6 3.2 1.2-6.7-4.9-4.7 6.7-1 3-6.1Z" />,
    x: <path d="M6 6l12 12M18 6 6 18" />,
  };

  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {paths[name]}
    </svg>
  );
}

const programs = [
  {
    name: "Medical Assistant",
    description:
      "Prepare for clinical and administrative responsibilities in modern healthcare settings.",
    image: "/heathtech-hero.png",
    position: "object-center",
  },
  {
    name: "Medical Coding & Billing",
    description:
      "Learn the language, systems, and processes that support healthcare organizations.",
    image: "/heathtech-hero.png",
    position: "object-right",
  },
  {
    name: "Phlebotomy Technician",
    description: "Develop hands-on blood collection, safety, and patient communication skills.",
    image: "/phlebotomy-training.png",
    position: "object-center",
  },
  {
    name: "Health Information Technology",
    description:
      "Build valuable skills at the intersection of patient care, information, and technology.",
    image: "/phlebotomy-training.png",
    position: "object-left",
  },
  {
    name: "Pharmacy Technician",
    description: "Train to support pharmacists and help serve patients with accuracy and care.",
    image: "/pharmacy-training.png",
    position: "object-center",
  },
  {
    name: "Office Administrative Assistant",
    description: "Gain the practical organization and business skills employers rely on every day.",
    image: "/pharmacy-training.png",
    position: "object-right",
  },
];

const reviews = [
  {
    quote:
      "The instructors made the material approachable and encouraged me every step of the way. I felt supported while preparing for a new career.",
    name: "Maria S.",
    program: "Medical Assistant student",
  },
  {
    quote:
      "I appreciated the hands-on learning and the way my instructors connected classroom lessons to real healthcare situations.",
    name: "James T.",
    program: "Phlebotomy student",
  },
  {
    quote:
      "The staff took time to answer my questions and helped me understand my options. The community made returning to school feel possible.",
    name: "Alicia R.",
    program: "Health Information Technology student",
  },
];

const selectClass =
  "mt-2 h-12 w-full rounded-xl border border-slate-200 bg-white px-4 text-sm text-[#294c5a] outline-none transition focus:border-[#0b7f86] focus:ring-4 focus:ring-[#0b7f86]/10";

function InfoForm() {
  const [step, setStep]           = useState(1);
  const [submitted, setSubmitted] = useState(false);

  function nextStep(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStep(2);
  }

  function submitForm(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="flex min-h-[560px] flex-col items-center justify-center px-5 text-center">
        <span className="grid h-20 w-20 place-items-center rounded-full bg-[#dff4ef] text-[#0b7c7f]">
          <Icon name="check" className="h-10 w-10" />
        </span>
        <div className="mt-6 text-xs font-bold uppercase tracking-[0.18em] text-[#0b7c7f]">
          Request received
        </div>
        <h2 className="font-display mt-3 text-3xl font-semibold tracking-tight text-[#123143]">
          Thank you for your interest!
        </h2>
        <p className="mt-4 max-w-sm leading-7 text-slate-600">
          An admissions representative will reach out soon to answer your questions and help you
          explore your options.
        </p>
        <button
          type="button"
          onClick={() => {
            setSubmitted(false);
            setStep(1);
          }}
          className="mt-7 text-sm font-bold text-[#0a7379] underline underline-offset-4"
        >
          Submit another request
        </button>
      </div>
    );
  }

  return (
    <div>
      <div className="flex items-center justify-between border-b border-slate-100 px-6 py-5 sm:px-8">
        <div>
          <div className="text-xs font-bold uppercase tracking-[0.16em] text-[#e3664e]">
            Your future starts here
          </div>
          <h2 className="font-display mt-1 text-2xl font-semibold text-[#123143]">
            Start your <span className="text-[#0b7d84]">healthcare career.</span>
          </h2>
        </div>
        <span className="rounded-full bg-[#e5f5f3] px-3 py-1.5 text-xs font-bold text-[#08767b]">
          Step {step} of 2
        </span>
      </div>

      <div className="h-1 bg-slate-100">
        <div
          className={`h-full bg-[#ef765b] transition-all duration-300 ${step === 1 ? "w-1/2" : "w-full"}`}
        />
      </div>

      {step === 1 ? (
        <form onSubmit={nextStep} className="space-y-4 p-6 sm:p-8">
          <label className="block text-sm font-semibold text-[#284957]">
            Campus location
            <select required defaultValue="" className={selectClass}>
              <option value="" disabled>
                Select a campus
              </option>
              <option>Houston</option>
              <option>Beaumont</option>
            </select>
          </label>
          <label className="block text-sm font-semibold text-[#284957]">
            Program of interest
            <select required defaultValue="" className={selectClass}>
              <option value="" disabled>
                Select a program
              </option>
              {programs.map((program) => (
                <option key={program.name}>{program.name}</option>
              ))}
            </select>
          </label>
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="block text-sm font-semibold text-[#284957]">
              Highest education
              <select required defaultValue="" className={selectClass}>
                <option value="" disabled>
                  Select one
                </option>
                <option>High School Diploma</option>
                <option>GED</option>
                <option>Some College</option>
                <option>College Graduate</option>
                <option>None</option>
              </select>
            </label>
            <label className="block text-sm font-semibold text-[#284957]">
              When would you like to start?
              <select required defaultValue="" className={selectClass}>
                <option value="" disabled>
                  Select one
                </option>
                <option>Within 30 Days</option>
                <option>1-2 Months</option>
                <option>3+ Months</option>
                <option>Just Exploring</option>
              </select>
            </label>
          </div>
          <label className="block text-sm font-semibold text-[#284957]">
            How do you plan to pay for school?
            <select required defaultValue="" className={selectClass}>
              <option value="" disabled>
                Select one
              </option>
              <option>Financial Aid</option>
              <option>Self-Pay</option>
              <option>Military Benefits</option>
              <option>Employment Sponsorship</option>
              <option>Not Sure</option>
            </select>
          </label>
          <button className="group mt-2 flex w-full items-center justify-center gap-3 rounded-xl bg-[#0c7078] px-6 py-4 font-bold text-white shadow-lg shadow-[#0c7078]/15 transition hover:bg-[#095c64]">
            Continue
            <Icon name="arrow" className="h-5 w-5 transition group-hover:translate-x-1" />
          </button>
          <p className="text-center text-[11px] leading-5 text-slate-400">
            By continuing, you agree to be contacted about educational opportunities.
          </p>
        </form>
      ) : (
        <form onSubmit={submitForm} className="space-y-4 p-6 sm:p-8">
          <div className="grid gap-4 sm:grid-cols-2">
            {[
              ["First name", "text", "First name"],
              ["Last name", "text", "Last name"],
            ].map(([label, type, placeholder]) => (
              <label key={label} className="block text-sm font-semibold text-[#284957]">
                {label}
                <input required type={type} placeholder={placeholder} className={selectClass} />
              </label>
            ))}
          </div>
          {[
            ["Email address", "email", "you@example.com"],
            ["Phone number", "tel", "(555) 555-5555"],
            ["ZIP code", "text", "77074"],
          ].map(([label, type, placeholder]) => (
            <label key={label} className="block text-sm font-semibold text-[#284957]">
              {label}
              <input
                required
                type={type}
                placeholder={placeholder}
                inputMode={label === "ZIP code" ? "numeric" : undefined}
                className={selectClass}
              />
            </label>
          ))}
          <div className="flex gap-3 pt-2">
            <button
              type="button"
              onClick={() => setStep(1)}
              className="rounded-xl border border-slate-200 px-5 py-4 font-bold text-slate-600 hover:bg-slate-50"
            >
              Back
            </button>
            <button className="flex flex-1 items-center justify-center gap-3 rounded-xl bg-[#ef765b] px-6 py-4 font-bold text-white shadow-lg shadow-[#ef765b]/20 transition hover:bg-[#df674f]">
              Request information <Icon name="arrow" className="h-5 w-5" />
            </button>
          </div>
          <p className="text-center text-[11px] leading-5 text-slate-400">
            Your information is private and will only be used to respond to your request.
          </p>
        </form>
      )}
    </div>
  );
}

const navItems = [
  ["Professional Programs", "#programs"],
  ["Federal Student Aid", "#financial-assistance"],
  ["Texas HealthTech Institute", "#about"],
  ["Employment", "https://www.txinstitute.edu/"],
  ["Areas We Serve", "#locations"],
  ["Locations", "#locations"],
  ["Contact Us", "#contact"],
];

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [formOpen, setFormOpen] = useState(false);
  const [reviewIndex, setReviewIndex] = useState(0);

  useEffect(() => {
    document.body.style.overflow = formOpen ? "hidden" : "";
    function closeOnEscape(event: KeyboardEvent) {
      if (event.key === "Escape") setFormOpen(false);
    }
    window.addEventListener("keydown", closeOnEscape);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", closeOnEscape);
    };
  }, [formOpen]);

  return (
    <div className="min-h-screen bg-[#f8fbfc] text-[#123143]">
      <div className="bg-[#0a3041] text-white">
        <div className="mx-auto flex max-w-[1200px] flex-wrap items-center justify-center gap-x-7 gap-y-1 px-5 py-2.5 text-xs sm:justify-end sm:text-sm lg:px-8">
          <span className="font-semibold text-[#82d9d2]">Speak with admissions:</span>
          <a href="tel:7133937731" className="flex items-center gap-1.5 hover:text-[#82d9d2]">
            <Icon name="phone" className="h-3.5 w-3.5" /> Houston (713) 393-7731
          </a>
          <a href="tel:4098660555" className="flex items-center gap-1.5 hover:text-[#82d9d2]">
            <Icon name="phone" className="h-3.5 w-3.5" /> Beaumont (409) 866-0555
          </a>
        </div>
      </div>

      <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/95 backdrop-blur-xl">
        <div className="relative mx-auto grid h-20 max-w-[1200px] grid-cols-[1fr_auto_1fr] items-center px-5 lg:px-8">
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="grid h-11 w-11 place-items-center rounded-xl border border-slate-200 xl:hidden"
            aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          >
            <Icon name={menuOpen ? "x" : "menu"} />
          </button>
          <span className="hidden text-xs font-bold uppercase tracking-[0.17em] text-[#0a747b] xl:block">
            Career-focused education
          </span>
          <a
            href="#"
            className="flex items-center justify-self-center gap-3"
            aria-label="Texas Healthtech Institute home"
          >
            <span className="grid h-11 w-11 place-items-center rounded-xl bg-[#0d747c] text-white">
              <Icon name="pulse" className="h-7 w-7" />
            </span>
            <span className="leading-none">
              <strong className="font-display block text-lg tracking-[-0.03em] sm:text-xl">
                Texas Healthtech
              </strong>
              <span className="mt-1 block text-[9px] font-bold uppercase tracking-[0.25em] text-[#517580]">
                Institute
              </span>
            </span>
          </a>
          <div className="justify-self-end">
            <button
              onClick={() => setFormOpen(true)}
              className="rounded-full bg-[#ef765b] px-5 py-3 text-sm font-bold text-white shadow-lg shadow-[#ef765b]/20 transition hover:-translate-y-0.5"
            >
              <span className="hidden sm:inline">Request information</span>
              <span className="sm:hidden">Get started</span>
            </button>
          </div>
        </div>
        <nav
          className="mx-auto hidden h-14 max-w-[1200px] items-center justify-center gap-7 border-t border-slate-100 px-8 xl:flex"
          aria-label="Main navigation"
        >
          <div className="group relative flex h-full items-center">
            <a
              href="#programs"
              className="flex h-full items-center gap-1.5 text-sm font-bold text-[#0b747b] transition hover:text-[#e2654e]"
            >
              Programs <Icon name="chevron" className="h-4 w-4 rotate-90" />
            </a>
            <div className="invisible absolute left-1/2 top-full w-[620px] -translate-x-1/2 translate-y-2 rounded-2xl border border-slate-200 bg-white p-5 opacity-0 shadow-[0_25px_60px_rgba(18,49,67,.16)] transition duration-200 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100">
              <div className="mb-3 flex items-center justify-between border-b border-slate-100 pb-3">
                <span className="font-display font-semibold text-[#123143]">
                  Explore professional programs
                </span>
                <span className="text-xs font-bold uppercase tracking-wider text-[#e2654e]">
                  Build your future
                </span>
              </div>
              <div className="grid grid-cols-2 gap-1">
                {programs.map((program) => (
                  <a
                    key={program.name}
                    href="#programs"
                    className="flex items-center justify-between rounded-xl px-3 py-2.5 text-sm font-semibold text-slate-600 transition hover:bg-[#eaf7f5] hover:text-[#08777f]"
                  >
                    {program.name} <Icon name="arrow" className="h-3.5 w-3.5" />
                  </a>
                ))}
              </div>
            </div>
          </div>
          {navItems.map(([label, href]) => (
            <a
              key={label}
              href={href}
              target={label === "Employment" ? "_blank" : undefined}
              rel={label === "Employment" ? "noreferrer" : undefined}
              className="text-sm font-semibold text-slate-600 transition hover:text-[#08777f]"
            >
              {label}
            </a>
          ))}
        </nav>
        {menuOpen && (
          <nav className="absolute left-0 right-0 top-full border-t border-slate-100 bg-white p-5 shadow-xl xl:hidden">
            <div className="mx-auto flex max-w-[1200px] flex-col">
              <a
                href="#programs"
                onClick={() => setMenuOpen(false)}
                className="rounded-lg px-3 py-3 font-bold text-[#08777f] hover:bg-slate-50"
              >
                Programs
              </a>
              {navItems.map(([label, href]) => (
                <a
                  key={label}
                  href={href}
                  onClick={() => setMenuOpen(false)}
                  className="rounded-lg px-3 py-3 font-semibold text-slate-700 hover:bg-slate-50"
                >
                  {label}
                </a>
              ))}
              <button
                onClick={() => {
                  setMenuOpen(false);
                  setFormOpen(true);
                }}
                className="mt-2 rounded-xl bg-[#ef765b] px-5 py-3.5 text-center font-bold text-white"
              >
                Request information
              </button>
            </div>
          </nav>
        )}
      </header>

      <main>
        <section className="relative overflow-hidden bg-[#eaf7f5]">
          <div className="absolute inset-y-0 right-0 hidden w-[48%] lg:block">
            <img
              src="/heathtech-hero.png"
              alt="Healthcare students learning together in a clinical classroom"
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#eaf7f5] via-[#eaf7f5]/30 to-[#0b3043]/10" />
          </div>
          <div className="relative mx-auto grid min-h-[680px] max-w-[1200px] gap-10 px-5 py-12 lg:grid-cols-2 lg:px-8 lg:py-20">
            <div className="flex flex-col justify-center py-5 lg:pr-12">
              <div className="mb-6 inline-flex w-fit items-center gap-2 rounded-full border border-[#9dd6d1] bg-white/75 px-3.5 py-2 text-xs font-bold uppercase tracking-[0.14em] text-[#096b72]">
                <Icon name="cap" className="h-4 w-4" /> Career training in Houston & Beaumont
              </div>
              <h1 className="font-display max-w-2xl text-[clamp(3rem,5.5vw,5.2rem)] font-semibold leading-[.98] tracking-[-0.055em] text-[#113649]">
                Begin your career in <span className="text-[#0b858b]">healthcare.</span>
              </h1>
              <p className="mt-6 max-w-xl text-lg leading-8 text-[#496875]">
                Texas Healthtech Institute provides career-focused healthcare training programs
                designed to help students build practical skills for a rewarding future.
              </p>
              <div className="mt-7 flex max-w-lg items-start gap-3 rounded-2xl border border-white bg-white/70 p-4 shadow-sm backdrop-blur">
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-[#d7efeb] text-[#0a777d]">
                  <Icon name="check" className="h-5 w-5" />
                </span>
                <p className="text-sm leading-6 text-[#315765]">
                  <strong className="text-[#123143]">Financial assistance may be available</strong>{" "}
                  for those who qualify. Our team can help you explore your options.
                </p>
              </div>
              <button
                onClick={() => setFormOpen(true)}
                className="group mt-8 inline-flex w-fit items-center gap-3 rounded-full bg-[#0d7179] px-7 py-4 font-bold text-white shadow-xl shadow-[#0d7179]/20 transition hover:-translate-y-0.5 hover:bg-[#095e65]"
              >
                Request information
                <Icon name="arrow" className="h-5 w-5 transition group-hover:translate-x-1" />
              </button>
            </div>
            <div className="relative min-h-[330px] lg:min-h-0">
              <img
                src="/heathtech-hero.png"
                alt="Healthcare students learning together in a clinical classroom"
                className="absolute inset-0 h-full w-full rounded-[2rem] object-cover shadow-xl lg:hidden"
              />
              <div className="absolute bottom-5 left-5 rounded-2xl border border-white/70 bg-white/90 p-4 shadow-xl backdrop-blur lg:bottom-10 lg:left-auto lg:right-2">
                <div className="flex items-center gap-3">
                  <span className="grid h-10 w-10 place-items-center rounded-xl bg-[#dff3ef] text-[#0b747b]">
                    <Icon name="cap" className="h-5 w-5" />
                  </span>
                  <div>
                    <div className="font-display font-semibold">Your next chapter</div>
                    <div className="text-xs text-slate-500">Starts with one simple step.</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="border-y border-slate-200 bg-white">
          <div className="mx-auto grid max-w-[1200px] grid-cols-2 divide-x divide-slate-200 px-5 md:grid-cols-4 lg:px-8">
            {[
              ["2", "Texas campuses"],
              ["Hands-on", "Training"],
              ["Flexible", "Learning options"],
              ["Personal", "Student support"],
            ].map(([value, label]) => (
              <div key={label} className="px-3 py-7 text-center sm:py-9">
                <div className="font-display text-2xl font-semibold text-[#0b7d84] sm:text-3xl">
                  {value}
                </div>
                <div className="mt-1 text-[10px] font-bold uppercase tracking-[0.13em] text-slate-500 sm:text-xs">
                  {label}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section id="about" className="px-5 py-20 sm:py-28 lg:px-8">
          <div className="mx-auto grid max-w-[1200px] gap-12 lg:grid-cols-2 lg:items-center">
            <div className="relative">
              <img
                src="/phlebotomy-training.png"
                alt="Student receiving hands-on phlebotomy instruction"
                className="aspect-[4/3] w-full rounded-[2rem] object-cover shadow-xl"
              />
              <div className="absolute -bottom-5 -right-2 max-w-[240px] rounded-2xl border border-white bg-[#103e4f] p-5 text-white shadow-xl sm:right-6">
                <Icon name="heart" className="h-7 w-7 text-[#70d5cd]" />
                <div className="font-display mt-3 text-lg font-semibold">Training with purpose</div>
                <p className="mt-1 text-xs leading-5 text-slate-300">
                  Skills, confidence, and support for your next chapter.
                </p>
              </div>
            </div>
            <div className="lg:pl-10">
              <div className="text-xs font-bold uppercase tracking-[0.18em] text-[#e2634b]">
                About Texas Healthtech Institute
              </div>
              <h2 className="font-display mt-4 text-4xl font-semibold tracking-[-0.04em] text-[#123143] sm:text-5xl">
                Practical education. Personal support.
              </h2>
              <p className="mt-6 text-lg leading-8 text-slate-600">
                Texas Healthtech Institute provides healthcare career training with hands-on
                learning opportunities and programs designed to prepare students for employment. Our
                faculty and staff support students as they work toward meaningful career goals.
              </p>
              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                {[
                  ["Career-focused programs", "briefcase"],
                  ["Hands-on learning", "flask"],
                  ["Supportive instructors", "heart"],
                  ["Two campus locations", "building"],
                ].map(([label, icon]) => (
                  <div key={label} className="flex items-center gap-3 font-semibold text-[#315664]">
                    <span className="grid h-10 w-10 place-items-center rounded-xl bg-[#def2ef] text-[#0a777d]">
                      <Icon name={icon as IconName} className="h-5 w-5" />
                    </span>
                    {label}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="programs" className="bg-[#f0f7f7] px-5 py-20 sm:py-28 lg:px-8">
          <div className="mx-auto max-w-[1200px]">
            <div className="mx-auto max-w-3xl text-center">
              <div className="text-xs font-bold uppercase tracking-[0.18em] text-[#e2634b]">
                Explore our programs
              </div>
              <h2 className="font-display mt-4 text-4xl font-semibold tracking-[-0.04em] sm:text-5xl">
                Find the path that fits your future.
              </h2>
              <p className="mt-5 text-lg leading-8 text-slate-600">
                Explore career-focused options in healthcare, technology, and business.
              </p>
            </div>
            <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {programs.map((program) => (
                <article
                  key={program.name}
                  className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_8px_30px_rgba(18,49,67,.06)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_18px_40px_rgba(18,49,67,.12)]"
                >
                  <div className="aspect-[16/9] overflow-hidden">
                    <img
                      src={program.image}
                      alt={`${program.name} healthcare career training`}
                      className={`h-full w-full object-cover transition duration-500 group-hover:scale-105 ${program.position}`}
                    />
                  </div>
                  <div className="p-6">
                    <h3 className="font-display text-xl font-semibold text-[#153a4a]">
                      {program.name}
                    </h3>
                    <p className="mt-3 min-h-[72px] text-sm leading-6 text-slate-600">
                      {program.description}
                    </p>
                    <button
                      onClick={() => setFormOpen(true)}
                      className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-[#08767d]"
                    >
                      Request program information <Icon name="arrow" className="h-4 w-4" />
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="financial-assistance" className="overflow-hidden bg-[#103d4e] text-white">
          <div className="mx-auto grid max-w-[1200px] lg:grid-cols-[1.05fr_.95fr]">
            <div className="px-5 py-20 sm:py-24 lg:px-8 lg:pr-16">
              <div className="text-xs font-bold uppercase tracking-[0.18em] text-[#72d6ce]">
                Investing in your future
              </div>
              <h2 className="font-display mt-4 text-4xl font-semibold leading-tight tracking-[-0.04em] sm:text-5xl">
                Financial assistance may be available.
              </h2>
              <p className="mt-6 max-w-xl text-lg leading-8 text-slate-300">
                Education is an important investment. For those who qualify, financial assistance
                may help make career training more accessible. Connect with our team to learn about
                funding options and next steps.
              </p>
              <button
                onClick={() => setFormOpen(true)}
                className="mt-8 inline-flex items-center gap-3 rounded-full bg-[#ef765b] px-7 py-4 font-bold text-white transition hover:bg-[#df674f]"
              >
                Explore financial assistance <Icon name="arrow" className="h-5 w-5" />
              </button>
            </div>
            <div className="relative min-h-[380px]">
              <img
                src="/pharmacy-training.png"
                alt="Student receiving hands-on pharmacy technician training"
                className="absolute inset-0 h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-[#103d4e] via-[#103d4e]/20 to-transparent" />
            </div>
          </div>
        </section>

        <section id="reviews" className="px-5 py-20 sm:py-28 lg:px-8">
          <div className="mx-auto max-w-[1000px] text-center">
            <div className="text-xs font-bold uppercase tracking-[0.18em] text-[#e2634b]">
              Student experiences
            </div>
            <h2 className="font-display mt-4 text-4xl font-semibold tracking-[-0.04em] sm:text-5xl">
              A community that helps you move forward.
            </h2>
            <div className="relative mt-12 rounded-[2rem] border border-slate-200 bg-white px-7 py-10 shadow-[0_16px_50px_rgba(18,49,67,.08)] sm:px-20 sm:py-14">
              <Icon name="quote" className="mx-auto h-10 w-10 text-[#86d7d0]" />
              <div className="mt-5 flex justify-center gap-1 text-[#f0a43c]">
                {[0, 1, 2, 3, 4].map((star) => (
                  <Icon key={star} name="star" className="h-5 w-5 fill-current" />
                ))}
              </div>
              <blockquote className="font-display mx-auto mt-6 max-w-3xl text-2xl font-medium leading-relaxed text-[#244754] sm:text-3xl">
                “{reviews[reviewIndex].quote}”
              </blockquote>
              <div className="mt-7 font-bold text-[#123143]">{reviews[reviewIndex].name}</div>
              <div className="mt-1 text-sm text-slate-500">{reviews[reviewIndex].program}</div>
              <p className="mt-3 text-[10px] uppercase tracking-wider text-slate-400">
                Sample review for design purposes
              </p>
              <div className="mt-8 flex items-center justify-center gap-4">
                <button
                  onClick={() =>
                    setReviewIndex((reviewIndex - 1 + reviews.length) % reviews.length)
                  }
                  className="grid h-11 w-11 place-items-center rounded-full border border-slate-200 text-[#0a7379] transition hover:bg-[#e6f4f2]"
                  aria-label="Previous review"
                >
                  <Icon name="arrow" className="h-5 w-5 rotate-180" />
                </button>
                <div className="flex gap-2">
                  {reviews.map((review, index) => (
                    <button
                      key={review.name}
                      onClick={() => setReviewIndex(index)}
                      className={`h-2.5 rounded-full transition-all ${index === reviewIndex ? "w-7 bg-[#0b7d84]" : "w-2.5 bg-slate-200"}`}
                      aria-label={`Show review ${index + 1}`}
                    />
                  ))}
                </div>
                <button
                  onClick={() => setReviewIndex((reviewIndex + 1) % reviews.length)}
                  className="grid h-11 w-11 place-items-center rounded-full border border-slate-200 text-[#0a7379] transition hover:bg-[#e6f4f2]"
                  aria-label="Next review"
                >
                  <Icon name="arrow" className="h-5 w-5" />
                </button>
              </div>
            </div>
            <a
              href="https://www.google.com/search?q=Texas+Healthtech+Institute+reviews"
              target="_blank"
              rel="noreferrer"
              className="mt-8 inline-flex items-center gap-2 font-bold text-[#08767d] hover:text-[#e2634b]"
            >
              View our Google Reviews <Icon name="arrow" className="h-4 w-4" />
            </a>
          </div>
        </section>

        <section className="px-5 pb-20 lg:px-8">
          <div className="mx-auto flex max-w-[1200px] flex-col items-center justify-between gap-8 rounded-[2rem] bg-[#dff3f0] px-7 py-12 text-center lg:flex-row lg:px-14 lg:text-left">
            <div>
              <h2 className="font-display text-3xl font-semibold tracking-tight sm:text-4xl">
                Ready to take your next step?
              </h2>
              <p className="mt-3 text-slate-600">
                Request information and discover which program may be right for you.
              </p>
            </div>
            <button
              onClick={() => setFormOpen(true)}
              className="inline-flex shrink-0 items-center gap-3 rounded-full bg-[#ef765b] px-7 py-4 font-bold text-white shadow-lg shadow-[#ef765b]/20"
            >
              Request information <Icon name="arrow" className="h-5 w-5" />
            </button>
          </div>
        </section>
      </main>

      <footer id="contact" className="bg-[#082c3b] px-5 pb-8 pt-16 text-white lg:px-8">
        <div className="mx-auto max-w-[1200px]">
          <div
            id="locations"
            className="grid gap-12 border-b border-white/10 pb-12 lg:grid-cols-[1.1fr_1fr_1fr_.7fr]"
          >
            <div>
              <a href="#" className="flex items-center gap-3">
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-[#5ac9c1] text-[#082c3b]">
                  <Icon name="pulse" className="h-7 w-7" />
                </span>
                <span className="font-display text-xl font-semibold">
                  Texas Healthtech Institute
                </span>
              </a>
              <p className="mt-5 max-w-sm text-sm leading-6 text-slate-400">
                Career-focused education and support for students pursuing a brighter future.
              </p>
              <div className="mt-6 flex gap-3">
                <a
                  href="https://www.facebook.com/texashealthtechinstitute/"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Facebook"
                  className="grid h-10 w-10 place-items-center rounded-full border border-white/15 text-slate-300 hover:border-[#6ed3cb] hover:text-[#6ed3cb]"
                >
                  <Icon name="facebook" className="h-5 w-5" />
                </a>
                <a
                  href="https://www.instagram.com/texashealthtech/"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Instagram"
                  className="grid h-10 w-10 place-items-center rounded-full border border-white/15 text-slate-300 hover:border-[#6ed3cb] hover:text-[#6ed3cb]"
                >
                  <Icon name="instagram" className="h-5 w-5" />
                </a>
              </div>
            </div>
            <div>
              <h3 className="font-display text-lg font-semibold">Houston campus</h3>
              <div className="mt-5 space-y-4 text-sm leading-6 text-slate-400">
                <p className="flex items-start gap-3">
                  <Icon name="pin" className="mt-0.5 h-5 w-5 shrink-0 text-[#6ed3cb]" />
                  6400 Southwest Freeway, Suite H
                  <br />
                  Houston, TX 77074
                </p>
                <a href="tel:7133937731" className="flex items-center gap-3 hover:text-white">
                  <Icon name="phone" className="h-5 w-5 text-[#6ed3cb]" /> (713) 393-7731
                </a>
                <a
                  href="mailto:houstonadmin@txinstitute.edu"
                  className="flex items-center gap-3 break-all hover:text-white"
                >
                  <Icon name="mail" className="h-5 w-5 shrink-0 text-[#6ed3cb]" />
                  houstonadmin@txinstitute.edu
                </a>
              </div>
            </div>
            <div>
              <h3 className="font-display text-lg font-semibold">Beaumont campus</h3>
              <div className="mt-5 space-y-4 text-sm leading-6 text-slate-400">
                <p className="flex items-start gap-3">
                  <Icon name="pin" className="mt-0.5 h-5 w-5 shrink-0 text-[#6ed3cb]" />
                  9615 College St, Building 2, Suite 1
                  <br />
                  Beaumont, TX 77707
                </p>
                <a href="tel:4098660555" className="flex items-center gap-3 hover:text-white">
                  <Icon name="phone" className="h-5 w-5 text-[#6ed3cb]" /> (409) 866-0555
                </a>
                <a
                  href="mailto:houstonadmin@txinstitute.edu"
                  className="flex items-center gap-3 break-all hover:text-white"
                >
                  <Icon name="mail" className="h-5 w-5 shrink-0 text-[#6ed3cb]" />
                  houstonadmin@txinstitute.edu
                </a>
              </div>
            </div>
            <div>
              <h3 className="font-display text-lg font-semibold">Quick links</h3>
              <nav className="mt-5 flex flex-col gap-3 text-sm text-slate-400">
                {navItems.slice(0, 4).map(([label, href]) => (
                  <a key={label} href={href} className="hover:text-white">
                    {label}
                  </a>
                ))}
                <button
                  onClick={() => setFormOpen(true)}
                  className="text-left font-semibold text-[#6ed3cb] hover:text-white"
                >
                  Request information
                </button>
                <a
                  href="https://www.txinstitute.edu/"
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-white"
                >
                  Employment
                </a>
              </nav>
            </div>
          </div>
          <div className="flex flex-col gap-3 pt-7 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between">
            <span>
              © {new Date().getFullYear()} Texas Healthtech Institute. All rights reserved.
            </span>
            <div className="flex gap-5">
              <a href="#" className="hover:text-white">
                Privacy
              </a>
              <a href="#" className="hover:text-white">
                Accessibility
              </a>
            </div>
          </div>
        </div>
      </footer>

      <div
        className={`fixed inset-0 z-[100] transition ${formOpen ? "pointer-events-auto visible" : "pointer-events-none invisible"}`}
        aria-hidden={!formOpen}
      >
        <button
          className={`absolute inset-0 bg-[#071f2a]/65 backdrop-blur-sm transition-opacity duration-500 ${formOpen ? "opacity-100" : "opacity-0"}`}
          onClick={() => setFormOpen(false)}
          aria-label="Close information form"
          tabIndex={formOpen ? 0 : -1}
        />
        <aside
          role="dialog"
          aria-modal="true"
          aria-label="Start your healthcare career"
          className={`absolute right-0 top-0 h-full w-full max-w-[570px] overflow-y-auto bg-white shadow-[-30px_0_80px_rgba(3,25,35,.25)] transition-transform duration-500 ease-out ${formOpen ? "translate-x-0" : "translate-x-full"}`}
        >
          <div className="sticky top-0 z-10 flex items-center justify-between border-b border-slate-100 bg-white/95 px-6 py-4 backdrop-blur sm:px-8">
            <div className="flex items-center gap-3">
              <span className="grid h-9 w-9 place-items-center rounded-xl bg-[#dff3ef] text-[#0b747b]">
                <Icon name="pulse" className="h-5 w-5" />
              </span>
              <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#496d78]">
                Texas Healthtech Institute
              </span>
            </div>
            <button
              onClick={() => setFormOpen(false)}
              className="grid h-10 w-10 place-items-center rounded-full border border-slate-200 text-slate-600 transition hover:border-[#ef765b] hover:bg-[#fff1ed] hover:text-[#df674f]"
              aria-label="Close form"
            >
              <Icon name="x" className="h-5 w-5" />
            </button>
          </div>
          <InfoForm />
        </aside>
      </div>
    </div>
  );
}
