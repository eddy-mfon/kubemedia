import React, { useState, useMemo, useEffect, useRef } from 'react';
import { ProjectItem } from '../types';
import { ArrowUpRight } from 'lucide-react';

const projects: ProjectItem[] = [
  {
    id: 1,
    title: "Neon Horizon",
    category: "Music Video",
    year: "2023",
    image: "https://picsum.photos/seed/neon/800/600"
  },
  {
    id: 2,
    title: "Apex Sport",
    category: "Commercial",
    year: "2024",
    image: "https://picsum.photos/seed/sport/800/1000"
  },
  {
    id: 3,
    title: "Tech Flow",
    category: "Product Reveal",
    year: "2023",
    image: "https://picsum.photos/seed/tech/800/600"
  },
  {
    id: 4,
    title: "Urban Echo",
    category: "Documentary",
    year: "2024",
    image: "https://picsum.photos/seed/urban/800/800"
  },
  {
    id: 5,
    title: "Velvet Hour",
    category: "Fashion Film",
    year: "2023",
    image: "https://picsum.photos/seed/fashion/800/800"
  }
];

const Work: React.FC = () => {
  const [hoveredProject, setHoveredProject] = useState<number | null>(null);
  const [activeFilter, setActiveFilter] = useState<string>('All');
  const [visible, setVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
        (entries) => {
            if (entries[0].isIntersecting) {
                setVisible(true);
                observer.disconnect();
            }
        },
        { threshold: 0.1 }
    );

    if (sectionRef.current) {
        observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const categories = useMemo(() => {
    return ['All', ...Array.from(new Set(projects.map(p => p.category)))];
  }, []);

  const filteredProjects = useMemo(() => {
    if (activeFilter === 'All') return projects;
    return projects.filter(p => p.category === activeFilter);
  }, [activeFilter]);

  return (
    <section id="work" ref={sectionRef} className="py-32 bg-brand-gray relative overflow-hidden">
      <div className="container mx-auto px-6 relative z-10">
        <div className={`flex flex-col md:flex-row justify-between items-end mb-12 gap-6 transition-all duration-700 transform ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div>
            <span className="text-brand-beige font-mono text-sm tracking-widest uppercase mb-2 block">
              // Selected Works
            </span>
            <h2 className="text-4xl md:text-6xl font-display font-bold tracking-tighter">
              FEATURED <br /> PROJECTS
            </h2>
          </div>
          <a href="#" className="text-sm uppercase tracking-widest border-b border-brand-beige pb-1 hover:text-brand-beige transition-colors">
            View All Archive
          </a>
        </div>

        {/* Filter Buttons */}
        <div className={`flex flex-wrap gap-4 mb-16 transition-all duration-700 delay-100 transform ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveFilter(cat)}
              className={`text-xs md:text-sm uppercase tracking-widest px-5 py-2 rounded-full border transition-all duration-300 ${
                activeFilter === cat 
                  ? 'bg-brand-beige text-black border-brand-beige font-medium' 
                  : 'border-white/20 text-neutral-400 hover:border-brand-beige hover:text-brand-beige bg-transparent'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Desktop List View */}
        <div className="hidden md:block relative min-h-[400px]">
           {/* Floating Image Preview */}
           <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[350px] pointer-events-none z-0 overflow-visible opacity-0 data-[visible=true]:opacity-100 transition-opacity duration-300" data-visible={hoveredProject !== null}>
            
            {/* Rainbow glow behind image */}
            <div className="absolute -inset-10 bg-gradient-to-r from-blue-600 via-purple-600 to-orange-600 rounded-lg opacity-40 blur-2xl animate-pulse"></div>

            {projects.map((p) => (
                <img 
                    key={p.id}
                    src={p.image} 
                    alt={p.title}
                    className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-500 rounded-sm shadow-2xl ${hoveredProject === p.id ? 'opacity-100' : 'opacity-0'}`}
                />
            ))}
            {/* Tint Overlay */}
            <div className="absolute inset-0 bg-brand-beige/10 mix-blend-multiply rounded-sm"></div>
           </div>

           <div className="relative z-10">
            {filteredProjects.map((project, index) => (
                <div 
                    key={project.id}
                    className={`group border-b border-white/10 py-10 flex items-center justify-between hover:border-white/20 transition-all duration-500 cursor-pointer bg-brand-gray/50 hover:bg-transparent backdrop-blur-[2px] transform ${
                        visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                    }`}
                    style={{ transitionDelay: `${index * 100 + 200}ms` }}
                    onMouseEnter={() => setHoveredProject(project.id)}
                    onMouseLeave={() => setHoveredProject(null)}
                >
                    <div className="flex items-center gap-12">
                        <span className="text-neutral-500 font-mono text-sm">{project.year}</span>
                        <h3 className="text-5xl font-display font-bold text-neutral-300 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-brand-beige group-hover:translate-x-4 transition-all duration-300">
                            {project.title}
                        </h3>
                    </div>
                    <div className="flex items-center gap-8">
                        <span className="text-sm uppercase tracking-widest text-neutral-500 group-hover:text-brand-beige transition-colors">
                            {project.category}
                        </span>
                        <ArrowUpRight className="text-neutral-500 group-hover:text-brand-beige opacity-0 group-hover:opacity-100 transition-all duration-300 transform group-hover:translate-x-2 group-hover:-translate-y-2" />
                    </div>
                </div>
            ))}
            {filteredProjects.length === 0 && (
                <div className="py-20 text-center text-neutral-500 font-mono uppercase tracking-widest">
                    No projects found in this category.
                </div>
            )}
           </div>
        </div>

        {/* Mobile Grid View */}
        <div className="md:hidden flex flex-col gap-12">
            {filteredProjects.map((project, index) => (
                <div 
                    key={project.id} 
                    className={`group transition-all duration-700 transform ${
                        visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                    }`}
                    style={{ transitionDelay: `${index * 100}ms` }}
                >
                    <div className="aspect-video w-full overflow-hidden mb-4 relative rounded-sm">
                        <img 
                            src={project.image} 
                            alt={project.title} 
                            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
                        />
                        <div className="absolute inset-0 bg-brand-black/20 group-hover:bg-brand-black/10 transition-colors duration-500"></div>
                        <div className="absolute -inset-1 bg-gradient-to-r from-blue-500 to-purple-500 opacity-0 group-hover:opacity-30 blur-xl transition-all duration-500 group-hover:scale-105"></div>
                    </div>
                    <div className="flex justify-between items-start">
                        <div>
                            <h3 className="text-2xl font-display font-bold mb-1">{project.title}</h3>
                            <span className="text-xs font-mono text-brand-beige uppercase">{project.category}</span>
                        </div>
                        <span className="text-xs font-mono text-neutral-500">{project.year}</span>
                    </div>
                </div>
            ))}
             {filteredProjects.length === 0 && (
                <div className="py-10 text-center text-neutral-500 font-mono uppercase tracking-widest text-xs">
                    No projects found.
                </div>
            )}
        </div>

      </div>
    </section>
  );
};

export default Work;