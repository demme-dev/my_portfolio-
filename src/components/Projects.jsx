import { motion, useReducedMotion } from "framer-motion";
import {
  Activity,
  ArrowUpRight,
  Calculator as CalculatorIcon,
  CalendarDays,
  CircleCheck,
  Code2,
  FileSearch,
  Github,
  Info,
  ScanFace,
  UserRound,
} from "lucide-react";

const projects = [
  {
    title: "Lode Hexosa Administration Attendance Management System",
    description:
      "A web-based employee attendance management project built with React, Node.js, Express, and MySQL.",
    technologies: ["React", "Node.js", "Express", "MySQL"],
    repository: null,
    visual: "attendance",
    scopeNote:
      "The project brief confirms its purpose and stack; implemented features and planned work have not been specified.",
  },
  {
    title: "FaceTrack Attendance",
    description:
      "An Android attendance app whose project README describes face registration, real-time recognition, and attendance recording.",
    technologies: [
      "Kotlin",
      "CameraX",
      "Google ML Kit",
      "Room",
      "Firebase Auth",
      "Firestore",
    ],
    repository: "https://github.com/demme-dev/face_recognation",
    visual: "facetrack",
  },
  {
    title: "Calculator",
    description:
      "A browser-based calculator for everyday arithmetic, built with HTML, CSS, and JavaScript.",
    technologies: ["HTML", "CSS", "JavaScript"],
    repository: null,
    visual: "calculator",
  },
  {
    title: "Ethiopian Flag",
    description:
      "A C++ OpenGL/GLUT project that renders the Ethiopian flag with an animated wave effect.",
    technologies: ["C++", "OpenGL", "GLUT"],
    repository: "https://github.com/demme-dev/ethiopia_flag",
    visual: "flag",
  },
  {
    title: "Lost and Found",
    description:
      "A Jimma University campus portal for browsing lost and found item reports and accessing the report-lost/found flow.",
    technologies: ["PHP", "MySQL", "JavaScript", "CSS"],
    repository:
      "https://github.com/demme-dev/triple-armstrong/tree/main/triple-armstrong",
    visual: "lost-found",
  },
];

function ProjectArtwork({ visual }) {
  return (
    <div
      aria-hidden="true"
      className={`project-artwork project-artwork--${visual} relative flex h-48 items-center justify-center overflow-hidden border-b border-slate-200/80`}
    >
      {visual === "attendance" && (
        <div className="w-[78%] rounded-xl border border-slate-200 bg-white p-3 shadow-sm">
          <div className="flex items-center justify-between border-b border-slate-100 pb-2">
            <span className="flex items-center gap-2 text-[10px] font-bold text-slate-700">
              <CalendarDays size={13} className="text-blue-700" />
              Attendance
            </span>
            <span className="h-1.5 w-10 rounded-full bg-slate-100" />
          </div>
          <div className="mt-3 grid grid-cols-[1fr_1fr] gap-2">
            <div className="rounded-lg bg-slate-50 p-2">
              <span className="text-[8px] font-medium text-slate-500">Employee records</span>
              <div className="mt-2 space-y-1.5">
                <div className="h-1.5 w-full rounded bg-slate-200" />
                <div className="h-1.5 w-4/5 rounded bg-slate-200" />
                <div className="h-1.5 w-3/5 rounded bg-slate-200" />
              </div>
            </div>
            <div className="rounded-lg bg-blue-50 p-2">
              <span className="text-[8px] font-medium text-blue-800">Attendance</span>
              <div className="mt-2 flex items-center gap-2">
                <Activity size={19} className="text-blue-700" />
                <div className="flex-1 space-y-1.5">
                  <div className="h-1.5 w-full rounded bg-blue-200" />
                  <div className="h-1.5 w-2/3 rounded bg-blue-200" />
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {visual === "facetrack" && (
        <div className="relative flex h-36 w-[74px] items-center justify-center rounded-[1.15rem] border-[3px] border-slate-700 bg-white p-1.5 shadow-md">
          <div className="absolute top-1.5 h-1 w-7 rounded-full bg-slate-200" />
          <div className="flex h-full w-full flex-col items-center justify-center rounded-[0.8rem] bg-sky-50">
            <div className="relative flex h-12 w-12 items-center justify-center rounded-full border border-blue-200 bg-white text-blue-700">
              <UserRound size={25} strokeWidth={1.5} />
              <ScanFace
                size={38}
                strokeWidth={1}
                className="absolute text-blue-500"
              />
            </div>
            <div className="mt-2 flex items-center gap-1 text-[7px] font-semibold text-slate-600">
              <CircleCheck size={9} className="text-emerald-700" />
              Attendance
            </div>
            <div className="mt-2 h-1 w-9 rounded-full bg-slate-200" />
          </div>
        </div>
      )}

      {visual === "calculator" && (
        <div className="w-40 rounded-xl border border-slate-200 bg-white p-3 shadow-sm">
          <div className="mb-2 flex h-9 items-center justify-end rounded-lg bg-slate-50 px-2">
            <CalculatorIcon size={15} className="text-blue-700" />
          </div>
          <div className="grid grid-cols-4 gap-1.5">
            {Array.from({ length: 12 }, (_, index) => (
              <span
                key={index}
                className={`h-5 rounded ${
                  index % 4 === 3 ? "bg-blue-100" : "bg-slate-100"
                }`}
              />
            ))}
          </div>
        </div>
      )}

      {visual === "flag" && (
        <div className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white px-5 py-4 shadow-sm">
          <Code2 size={32} strokeWidth={1.6} className="text-blue-800" />
          <div>
            <p className="text-sm font-bold text-slate-800">C++</p>
            <p className="mt-0.5 text-xs text-slate-500">OpenGL · GLUT</p>
          </div>
        </div>
      )}

      {visual === "lost-found" && (
        <div className="w-[78%] rounded-xl border border-slate-200 bg-white p-3 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="flex items-center gap-1.5 text-[10px] font-bold text-slate-700">
              <FileSearch size={14} className="text-blue-700" />
              Browse items
            </span>
            <span className="rounded-md bg-blue-700 px-2 py-1 text-[8px] font-semibold text-white">
              Report item
            </span>
          </div>
          <div className="mt-3 flex gap-1.5">
            {["All", "Lost", "Found"].map((filter, index) => (
              <span
                key={filter}
                className={`rounded-full px-2 py-1 text-[8px] font-medium ${
                  index === 0
                    ? "bg-blue-50 text-blue-800"
                    : "bg-slate-100 text-slate-500"
                }`}
              >
                {filter}
              </span>
            ))}
          </div>
          <div className="mt-3 flex items-center gap-2 rounded-lg border border-slate-100 p-2">
            <Code2 size={14} className="text-slate-400" />
            <div className="flex-1 space-y-1">
              <div className="h-1.5 w-3/4 rounded bg-slate-200" />
              <div className="h-1 w-1/2 rounded bg-slate-100" />
            </div>
            <ArrowUpRight size={12} className="text-slate-400" />
          </div>
        </div>
      )}
    </div>
  );
}

export default function Projects() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section id="projects" className="relative z-10 py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="mb-10 max-w-2xl sm:mb-12">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-blue-800">
            Selected work
          </p>
          <h2 className="text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
            Projects
          </h2>
          <p className="mt-3 text-sm leading-6 text-slate-600 sm:text-base">
            A selection of practical work across web development, mobile
            applications, and programming.
          </p>
        </div>

        <div className="grid grid-cols-1 items-stretch gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {projects.map((project, index) => (
            <motion.article
              key={project.title}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.35, delay: shouldReduceMotion ? 0 : index * 0.05 }}
              whileHover={shouldReduceMotion ? undefined : { y: -4 }}
              className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_4px_18px_rgba(15,23,42,0.05)] transition-shadow duration-300 hover:border-blue-200 hover:shadow-[0_14px_34px_rgba(15,23,42,0.10)]"
            >
              <ProjectArtwork visual={project.visual} />

              <div className="flex flex-1 flex-col p-5 sm:p-6">
                <div className="flex-1">
                  <div className="mb-3 flex items-center gap-2 text-xs font-medium text-slate-500">
                    <span className="h-1.5 w-1.5 rounded-full bg-blue-700" />
                    {project.visual === "facetrack" || project.visual === "attendance"
                      ? "Attendance"
                      : project.visual === "lost-found"
                        ? "Web application"
                        : project.visual === "flag"
                          ? "C++ graphics"
                          : "Web project"}
                  </div>
                  <h3 className="text-lg font-bold leading-snug text-slate-900 transition-colors group-hover:text-blue-800">
                    {project.title}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600">
                    {project.description}
                  </p>

                  {project.scopeNote && (
                    <p className="mt-3 flex items-start gap-2 rounded-lg border border-blue-100 bg-blue-50/70 px-3 py-2.5 text-xs leading-5 text-slate-700">
                      <Info
                        size={15}
                        className="mt-0.5 shrink-0 text-blue-800"
                        aria-hidden="true"
                      />
                      <span>{project.scopeNote}</span>
                    </p>
                  )}
                </div>

                <ul
                  aria-label={`${project.title} technologies`}
                  className="mt-5 flex flex-wrap gap-2"
                >
                  {project.technologies.map((technology) => (
                    <li
                      key={technology}
                      className="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-700"
                    >
                      {technology}
                    </li>
                  ))}
                </ul>

                <div className="mt-5 flex min-h-10 items-center gap-4 border-t border-slate-100 pt-4">
                  {project.repository ? (
                    <a
                      href={project.repository}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`View ${project.title} source code on GitHub`}
                      className="inline-flex min-h-10 items-center gap-2 rounded-lg bg-slate-950 px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-blue-800 focus-visible:outline-offset-2"
                    >
                      <Github size={15} aria-hidden="true" />
                      <span>View on GitHub</span>
                      <ArrowUpRight size={13} aria-hidden="true" />
                    </a>
                  ) : (
                    <span className="text-xs text-slate-500">
                      Repository link not provided
                    </span>
                  )}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
