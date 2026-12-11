import { DiJavascript } from "react-icons/di";
import Header from "../general/Header";
import { BsTypescript } from "react-icons/bs";
import { SiDotnet } from "react-icons/si";
import { RiNextjsFill } from "react-icons/ri";
import { FaDocker, FaReact } from "react-icons/fa";
import { VscAzureDevops } from "react-icons/vsc";
import { TbBrandCSharp } from "react-icons/tb";
import { AiOutlineConsoleSql } from "react-icons/ai";


const skills = [
    { name: "JavaScript", icon: <DiJavascript />, skillLevel: 70 },
    { name: "TypeScript", icon: <BsTypescript />, skillLevel: 70 },
    { name: "DOt Net", icon: <SiDotnet  />, skillLevel: 90 },
    { name: "C Sharp", icon: <TbBrandCSharp   />, skillLevel: 90 },
    { name: "Entity Framework", icon: <AiOutlineConsoleSql />, skillLevel: 85 },
    { name: "Next.js", icon: <RiNextjsFill />, skillLevel: 70 },
    { name: "Node.js", icon: <FaReact />, skillLevel: 70 },
    { name: "FaDocker ", icon: <FaDocker  />, skillLevel: 70 },
    { name: "AzureDevops  ", icon: <VscAzureDevops   />, skillLevel: 85 }

]


export default function SkillsSection() {
  return (
    <section id='skills' className='py-16 '>   
        <Header title="My Skills" />
        <div className='flex flex-wrap justify-center gap-6'>
            {skills.map((skill, index) => (
                <div key={index}
                    data-aos="flip-right"
                    data-aos-delay={index * 100}
                    className='bg-slate-900 text-center w-40 h-48 rounded-3xl flex flex-col items-center justify-center shadow-lg transition hover:scale-110 '>
                    <div
                        data-aos="flip-right"
                        className='text-5xl text-gray-300'>
                    {skill.icon}
                </div>
                <p className="text-2xl font-semibold my-4 text-gray-200 ">
                    {skill.skillLevel}%
                </p>
                <p className="text-indigo-500 font-semibold">
                    {skill.name}
                </p>
            </div>
                ))}
        </div>
    </section>
  );
}