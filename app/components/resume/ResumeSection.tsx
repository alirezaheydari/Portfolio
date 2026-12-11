import { LuGraduationCap } from 'react-icons/lu'
import Header from '../general/Header'
import ResumeCard from './ResumeCard'


const ExperienceCard = [
  {
    role: "Backend Developer",
    date: "2018 - 2020",
    description: "Aryan System ERP "
  },
  {
    role: "Backend Developer",
    date: "2018 - 2020",
    description: "Flightio (Dourparvaz)"
  },
  {
    role: "Backend Developer",
    date: "2018 - 2020",
    description: "Aryan System ERP "
  }
]


export default function ResumeSection() {
  return (
      <section id="#resume" className='my-12'>
          <div className='w-[90%] sm:w-[70%] mx-auto grid grid-cols-1 xl:grid-cols-2 gap-10 '>
              {/* EducationSection */}
                <div data-aos="zoom-out" >
                  <Header title="Education" as="h2" />
                  <div className='space-y-6'>
                      <ResumeCard role="Bachelor of Software Engineering" icon={LuGraduationCap} date="University of Example, 2016 - 2020" description="Graduated with honors, focusing on software development and algorithms." />
                </div>    
              </div>
              
        {/* work experience */}
        <div data-aos="zoom-in" data-aos-delay="100">
                <Header title="Work Experience" as="h2" />
                  <div className='space-y-6'>
                      <ResumeCard role="Backend Developer" icon={LuGraduationCap} date="2018 - 2020" description="Aryan System ERP " />
                      <ResumeCard role="Fullstack Developer" icon={LuGraduationCap} date="2020 - 2025" description="Aryan System ERP " />
                      <ResumeCard role="Backend Developer" icon={LuGraduationCap} date="2025" description="Aryan System ERP " />
                </div>    
              </div>
          </div>
      
    </section>
  )
}
