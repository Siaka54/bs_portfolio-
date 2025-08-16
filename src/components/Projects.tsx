import Title from "./Title"

import img1 from '../assets/projects/1.png';
import img2 from '../assets/projects/2.png';
import img3 from '../assets/projects/3.png';
import img4 from '../assets/projects/4.png';
import img5 from '../assets/projects/5.png';
import img6 from '../assets/projects/6.png';
import { Gitlab, Video } from "lucide-react";


const projects = [
    {
        id: 1,
        title: "Gestion de tâches",
        description: `Lorem ipsum dolor sit amet consectetur adipisicing elit. Laborum necessitatibus voluptates labore iste laudantium debitis at saepe harum aperiam dolore non sit, iusto magni, quas, veniam placeat nemo corporis quibusdam.
        Inventore, adipisci explicabo sed harum ipsum nemo iusto error laborum sit placeat totam maxime dolor deleniti quasi pariatur cupiditate ea vitae tempora dolorem possimus doloribus. Sunt sit explicabo dicta et?
        Eveniet, quia nobis eos obcaecati asperiores alias non libero. Doloremque aperiam reprehenderit ab reiciendis corporis qui laborum impedit cum quo quisquam voluptatem eos esse sunt, odit veniam eveniet provident. Blanditiis.`,
        technologies: ['React', 'Node.js', 'Tailwind css'],
        demolink: '#',
        repoLink: '#',
        image: img1,
    },
    {
        id: 2,
        title: "Gestion de tâches",
        description: `Lorem ipsum dolor sit amet consectetur adipisicing elit. Laborum necessitatibus voluptates labore iste laudantium debitis at saepe harum aperiam dolore non sit, iusto magni, quas, veniam placeat nemo corporis quibusdam.
        Inventore, adipisci explicabo sed harum ipsum nemo iusto error laborum sit placeat totam maxime dolor deleniti quasi pariatur cupiditate ea vitae tempora dolorem possimus doloribus. Sunt sit explicabo dicta et?
        Eveniet, quia nobis eos obcaecati asperiores alias non libero. Doloremque aperiam reprehenderit ab reiciendis corporis qui laborum impedit cum quo quisquam voluptatem eos esse sunt, odit veniam eveniet provident. Blanditiis.`,
        technologies: ['React', 'Node.js', 'Tailwind css'],
        demolink: '#',
        repoLink: '#',
        image: img2,
    },
    {
        id: 3,
        title: "Gestion de tâches",
        description: `Lorem ipsum dolor sit amet consectetur adipisicing elit. Laborum necessitatibus voluptates labore iste laudantium debitis at saepe harum aperiam dolore non sit, iusto magni, quas, veniam placeat nemo corporis quibusdam.
        Inventore, adipisci explicabo sed harum ipsum nemo iusto error laborum sit placeat totam maxime dolor deleniti quasi pariatur cupiditate ea vitae tempora dolorem possimus doloribus. Sunt sit explicabo dicta et?
        Eveniet, quia nobis eos obcaecati asperiores alias non libero. Doloremque aperiam reprehenderit ab reiciendis corporis qui laborum impedit cum quo quisquam voluptatem eos esse sunt, odit veniam eveniet provident. Blanditiis.`,
        technologies: ['React', 'Node.js', 'Tailwind css'],
        demolink: '#',
        repoLink: '#',
        image: img3,
    },
    {
        id: 4,
        title: "Gestion de tâches",
        description: `Lorem ipsum dolor sit amet consectetur adipisicing elit. Laborum necessitatibus voluptates labore iste laudantium debitis at saepe harum aperiam dolore non sit, iusto magni, quas, veniam placeat nemo corporis quibusdam.
        Inventore, adipisci explicabo sed harum ipsum nemo iusto error laborum sit placeat totam maxime dolor deleniti quasi pariatur cupiditate ea vitae tempora dolorem possimus doloribus. Sunt sit explicabo dicta et?
        Eveniet, quia nobis eos obcaecati asperiores alias non libero. Doloremque aperiam reprehenderit ab reiciendis corporis qui laborum impedit cum quo quisquam voluptatem eos esse sunt, odit veniam eveniet provident. Blanditiis.`,
        technologies: ['React', 'Node.js', 'Tailwind css'],
        demolink: '#',
        repoLink: '#',
        image: img4,
    },
    {
        id: 5,
        title: "Gestion de tâches",
        description: `Lorem ipsum dolor sit amet consectetur adipisicing elit. Laborum necessitatibus voluptates labore iste laudantium debitis at saepe harum aperiam dolore non sit, iusto magni, quas, veniam placeat nemo corporis quibusdam.
        Inventore, adipisci explicabo sed harum ipsum nemo iusto error laborum sit placeat totam maxime dolor deleniti quasi pariatur cupiditate ea vitae tempora dolorem possimus doloribus. Sunt sit explicabo dicta et?
        Eveniet, quia nobis eos obcaecati asperiores alias non libero. Doloremque aperiam reprehenderit ab reiciendis corporis qui laborum impedit cum quo quisquam voluptatem eos esse sunt, odit veniam eveniet provident. Blanditiis.`,
        technologies: ['React', 'Node.js', 'Tailwind css'],
        demolink: '#',
        repoLink: '#',
        image: img5,
    },
    {
        id: 6,
        title: "Gestion de tâches",
        description: `Lorem ipsum dolor sit amet consectetur adipisicing elit. Laborum necessitatibus voluptates labore iste laudantium debitis at saepe harum aperiam dolore non sit, iusto magni, quas, veniam placeat nemo corporis quibusdam.
        Inventore, adipisci explicabo sed harum ipsum nemo iusto error laborum sit placeat totam maxime dolor deleniti quasi pariatur cupiditate ea vitae tempora dolorem possimus doloribus. Sunt sit explicabo dicta et?
        Eveniet, quia nobis eos obcaecati asperiores alias non libero. Doloremque aperiam reprehenderit ab reiciendis corporis qui laborum impedit cum quo quisquam voluptatem eos esse sunt, odit veniam eveniet provident. Blanditiis.`,
        technologies: ['React', 'Node.js', 'Tailwind css'],
        demolink: '#',
        repoLink: '#',
        image: img6,
    },
]


function Projects() {
  return (
    <div className="mt-10" id="Projects">
        <Title title="Mes Projets"/>
        <div className="grid md:grid-cols-3 gap-4">
            {projects.map((project)=> (
                <div className="bg-base-300 p-5 h-fit rounded-xl shadow-lg">
                    <img 
                    src={project.image} 
                    alt={project.title}
                    className="w-full rounded-xl h-56 object-cover" />
                    <div className="my-2 font-bold">
                        <h1>
                            {project.title}
                        </h1>
                        <p className="text-sm">{project.description}</p>
                    </div>
                    <div className="flex flex-wrap gap-2 my-3">
                        {project.technologies.map((tech)=>(
                            <span className="badge badge-accent">
                                {tech}
                            </span>
                        ))}
                    </div>
                    <div className="flex">
                        <a href={project.demolink}
                        className="btn btn-accent w-2/3">
                            Demo
                            <Video className="w-4" />
                        </a>
                             <a href={project.repoLink}
                        className="btn btn-neutral w-1/3 ml-2">
                            <Gitlab className="w-4" />
                        </a>
                    </div>
                </div>
            ))

            }
        </div>
    </div>
  )
}
export default Projects