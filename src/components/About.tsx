import Title from "./Title"
import img from '../assets/image1.jpeg'
import { CalendarSync, LetterText} from "lucide-react"


const aboutSections = [
    {
        id:1,
        title: "Développeur Frontend",
        description: `Je suis un développeur frontend avec une bonne expérience, capable de créer des interfaces utilisateur dynamiques et réactives. Mon approche se concentre sur
         l'intégration des bases de données pour le stockage et la gestion des informations, je développe des composants 
        réutilisables , modulaires pour diverses fonctionnalités. J'utilise des frameworks tels qu'Angular et React`,
        icon: <LetterText className="text-accent scale-150" />
    },
     {
        id:2,
        title: "Developpeur Backend",
        description: `Je maîtrise les bases du développement backend pour créer des APIs robustes. 
        J'ai une expertise particulière en Python et Django , où je développe des APIs RESTful sécurisées . 
        Je suis compétent dans la gestion et l'interrogation de bases de données relationnelles comme PostgreSQL , ainsi que NoSQL comme MongoDB.
         Je suis également capable de déployer et de mettre en production des applications avec Docker, en créant des fichiers Dockerfile et docker-compose.yml`,
        icon: <CalendarSync className="text-accent scale-150" />
    },
    //  {
    //     id:3,
    //     title: "Developpeur Frontend",
    //     description: "Je suis un developpuer frontend avec une bonne experience",
    //     icon: <Paintbrush className="text-accent scale-150" />
    // },
]
function About() {
  return (
    <div className="bg-base-300 p-10 pb-10 md:mb-32" id="About">
        <Title  title="A propos"/>
        <div className="md:h-screen flex justify-center items-center">
            <div className="hidden md:block">
                 <img src={img} alt="" className="w-96 object-cover rounded-xl" />
            </div>

            <div className="md:ml-4 space-y-4">
              
                {aboutSections.map((section)=> (
                    <div key={section.id}
                    className="flex flex-col md:flex-row items-center bg-base-100
                    p-5 rounded-xl md:w-96 shadow-xl">
                        <div className="mb-2 md:mb-0">
                            {section.icon}
                        </div>
                        <div className="md:ml-4 text-center md:text-left">
                            <h2 className="text.xl font-bold mb-1">
                                {section.title}
                            </h2>
                            <p className="text-sm">
                                {section.description}
                            </p>
                        </div>
                    </div>
                ))
                    
                }
            </div>

        </div>
        
    </div>

  )
}
export default About 