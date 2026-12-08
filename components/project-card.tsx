// import Image from 'next/image'
// import type { Project } from '@/lib/portfolio-data'

// export function ProjectCard({ project }: { project: Project }) {
//   return (
//     <li className="group overflow-hidden rounded-2xl border border-border">
//       <div className="relative aspect-[4/3] overflow-hidden border-b border-border">
//         <Image
//           src={project.image}
//           alt={project.imageAlt}
//           fill
//           sizes="(min-width: 768px) 50vw, 100vw"
//           className="object-cover motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-105"
//         />
//       </div>
//       <div className="flex flex-col gap-3 p-5 sm:p-6">
//         <p className="text-sm font-bold tracking-widest text-primary uppercase">{project.category}</p>
//         <h3 className="text-xl font-bold">{project.title}</h3>
//         <p className="leading-relaxed text-muted-foreground">{project.description}</p>
//         <ul aria-label="Tools used" className="mt-2 flex flex-wrap gap-2">
//           {project.tools.map((tool) => (
//             <li key={tool} className="rounded-full bg-foreground/5 px-3 py-1 text-xs font-bold">
//               {tool}
//             </li>
//           ))}
//         </ul>
//       </div>
//     </li>
//   )
// }




import Image from 'next/image'
import type { Project } from '@/lib/portfolio-data'

export function ProjectCard({ project }: { project: Project }) {
  const isVideo = project.image.endsWith('.mp4')

  return (
    <li className="group overflow-hidden rounded-2xl border border-border">
      <div className="relative aspect-[4/3] overflow-hidden border-b border-border">

        {isVideo ? (
          <video
            src={project.image}
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            className="absolute inset-0 h-full w-full object-cover"
          />
        ) : (
          <Image
            src={project.image}
            alt={project.imageAlt}
            fill
            sizes="(min-width: 768px) 50vw, 100vw"
            className="object-cover motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-105"
          />
        )}

      </div>

      <div className="flex flex-col gap-3 p-5 sm:p-6">
        <p className="text-sm font-bold tracking-widest text-primary uppercase">
          {project.category}
        </p>

        <h3 className="text-xl font-bold">{project.title}</h3>

        <p className="leading-relaxed text-muted-foreground">
          {project.description}
        </p>

        <ul aria-label="Tools used" className="mt-2 flex flex-wrap gap-2">
          {project.tools.map((tool, index) => (
            <li
              key={`${tool}-${index}`}
              className="rounded-full bg-foreground/5 px-3 py-1 text-xs font-bold"
            >
              {tool}
            </li>
          ))}
        </ul>
      </div>
    </li>
  )
}
