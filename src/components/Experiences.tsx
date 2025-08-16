import Title from "./Title"

import imgJS from "../assets/techno/js.png"
import imgREACT from "../assets/techno/react.png"
import imgMongo from "../assets/techno/MongoDB.png"
import imgPosgress from "../assets/techno/PostgreSql.png"
import imgDjango from "../assets/techno/django.png"
import imgDRF from "../assets/techno/DFR.jpeg"
import imgAngular from "../assets/techno/Angular.png"
import imgTAILWIND from "../assets/techno/tailwind.png"
import imgTYPE from "../assets/techno/typescript.svg"
import imgDocker from "../assets/techno/docker.png"
import imgArgocd from "../assets/techno/Argo.png"
import imgInsomnia from "../assets/techno/insomina.png"

import google from "../assets/companies/google.png"
import meta from "../assets/companies/meta.webp"
import amazon from "../assets/companies/amazon.png"


const skills = [
    {id: 1 , name: "Django", image: imgDjango},
    {id: 2 , name: "MongoDB", image: imgMongo},
    {id: 3 , name: "JavaScript", image: imgJS},
    {id: 4 , name: "React", image: imgREACT},
    {id: 5 , name: "PostgreSql", image: imgPosgress},
    {id: 6 , name: "Tailwind CSS", image: imgTAILWIND},
    {id: 7 , name: "TypeScript", image: imgTYPE},
    {id: 8 , name: "ArgoCD", image: imgArgocd},
    {id: 9 , name: "DRF", image: imgDRF},
    {id: 10 , name: "Angular", image: imgAngular},
    {id: 11 , name: "Docker", image: imgDocker},
    {id: 12 , name: "Insomnia", image: imgInsomnia},
    

]

const experience = [
    {
        id: 1,
        role: "Developpeur FullStack",
        compagny: "Atos Digital Academy",
        period: "Feb 2025 - Jun 2025",
        description: [
            "Developpement de nouvelles fonctionnalités pour Google Map",
            "Optimisation des performances de l'application",
        ],
        iamge: google,
    },
    {
        id: 2,
        role: "Software Engineer",
        compagny: "Google",
        period: "Sep 2022 - Présent",
        description: [
            "Developpement de nouvelles fonctionnalités pour Google Map",
            "Optimisation des performances de l'application",
        ],
        iamge: meta,
    },
    {
        id: 3,
        role: "Software Engineer",
        compagny: "Google",
        period: "Sep 2022 - Présent",
        description: [
            "Developpement de nouvelles fonctionnalités pour Google Map",
            "Optimisation des performances de l'application",
        ],
        iamge: amazon,
    },
]

function Experiences() {
  return (
    <div id="Experiences">
        <Title title="Expériences"/>
        <div className="flex flex-col-reverse md:flex-row justify-center items-center">
            <div className="flex flex-wrap gap-4 justify-center items-center md:w-1/3 mt-4 md:mt-0">
                {skills.map((skill)=> (
                    <div key={skill.id} className="flex justify-center items-center 
                    flex-col">
                            <div className="w-24 h-24 p-2 rounded-full border-2 border-accent">
                                <img src={skill.image} alt={skill.name} 
                                className="object-cover rounded-full h-full w-full"/>
                            </div>
                            <span className="mt-2 text-sm">{skill.name}</span>
                        
                    </div>
                ))

                }
            </div>

            <div className="md:ml-4 flex flex-col space-y-4">
                {experience.map((experiences)=> (
                    <div key={experiences.id} 
                        className="flex flex-col bg-base-200 p-5 rounded-xl
                        shadow-lg">
                        <div className="flex items-center">
                            <img
                             src={experiences.iamge} 
                             alt={experiences.compagny}
                             className="object-cover h-10 w-10" 
                             />
                             <div className="ml-4">
                                <h1 className="text-xl text-accent font-bold">
                                    {experiences.role}, {experiences.compagny}
                                </h1>
                                <span className="text-sm">{experiences.period}</span>
                             </div>
                        </div>
                        
                        <ul className="list-disc ml-16 mt-2">
                            {experiences.description.map((desc, index)=>(
                                <li key={index}>
                                    {desc}
                                </li>
                            ))}
                        </ul>
                    </div>
                ))

                }
            </div>
        </div>
    </div>
  )
}
export default Experiences