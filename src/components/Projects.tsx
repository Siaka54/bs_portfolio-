import Title from "./Title"

import img1 from '../assets/projects/1.png';
import img2 from '../assets/projects/2.png';
import img3 from '../assets/projects/3.png';
import img4 from '../assets/projects/4.png';
import { Gitlab, Video } from "lucide-react";


const projects = [
    {
        id: 1,
        title: "Mon Etab",
        description: `Développement d'une application web pour la gestion d'un établissement scolaire. Le projet a été conçu en utilisant une architecture avec des modèles de classes UML. 
        L'application permet la gestion des utilisateurs, des professeurs et des élèves, et inclut des fonctionnalités comme la création, la modification et la suppression de fiches.
        L'application intègre également un système de tableau de bord dynamique affichant le nombre d'élèves, de professeurs et d'utilisateurs.
        Des rapports dynamiques peuvent être générés aux formats Excel et PDF pour obtenir des listes d'élèves, professeurs et utilisateurs.`,
        technologies: ['Django', 'Html', 'Css','Js','Tailwind css'],
        demolink: '#',
        repoLink: 'https://gitlab.com/ada2-2025920608/mon_etab_django.git',
        image: img1,
    },
    {
        id: 2,
        title: "ADA BANK - Application de Gestion Bancaire",
        description: `Développement d'une application web de gestion bancaire pour ADA BANK, axée sur la gestion des clients et des services par les conseillers. 
        Le projet a mis en œuvre des fonctionnalités clés telles 
        que l'authentification sécurisée, la gestion complète des clients (liste, édition, consultation des comptes), la gestion des comptes bancaires (types de comptes, soldes,
         historique des transactions), et un module de virements bancaires sécurisés.
        Le projet intègre aussi des fonctionnalités avancées comme la détection des comptes en découvert et des alertes sur solde bas`,
        technologies: ['Django','Tailwind css'],
        demolink: '#',
        repoLink: 'https://gitlab.com/ada2-2025920608/adabank.git',
        image: img2,
    },
    {
        id: 3,
        title: "OrientaSUP - Plateforme d’Aide à l’Orientation Scolaire",
        description: `Développement d’une plateforme web innovante qui guide les étudiants vers les filières et carrières les plus adaptées à leur profil. 
        La plateforme est une solution intelligente d'aide à l'orientation scolaire, 
        capable de guider chaque élève en tenant compte de sa personnalité, de ses aptitudes, de ses centres d’intérêt et des opportunités d’avenir.`,
        technologies: ['Django','Tailwind css'],
        demolink: '#',
        repoLink: 'https://gitlab.com/hack46373520/orientation-post-bac.git',
        image: img3,
    },
    {
        id: 4,
        title: "Climat Risk",
        description: `ClimatRisk est une plateforme révolutionnaire qui propose une analyse approfondie 
        des risques climatiques pour aider à prendre des décisions d'investissement éclairées et durables
        Le changement climatique est un défi pressant qui a des répercussions majeures sur l'économie mondiale.
        Les institutions financières reconnaissent que les risques climatiques sont des risques financiers à part entière.
        Les investisseurs font face à une nouvelle réalité où les actifs traditionnels peuvent perdre de la valeur en raison des impacts climatiques ou des politiques de transition énergétique.`,
        technologies: ['React', 'Django', 'Tailwind css'],
        demolink: '#',
        repoLink: 'https://gitlab.com/hack46373520/etude-risk-backend.git',
        image: img4,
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
                        className="btn btn-neutral w-1/3 ml-2" target="_blank" rel="noopener noreferrer">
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