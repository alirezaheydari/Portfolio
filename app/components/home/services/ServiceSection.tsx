import React from 'react'
import Header from '../../general/Header'
import ServiceCard from './ServiceCard'

export default function ServiceSection() {
  return (
      <section id='services' className=''>
          <Header title="What I offer" />
          <div className='w-[90%] sm:w-[80%] mx-auto grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-20'>
            <ServiceCard
              icon="/images/UIUX.png"
              name="UI/UX Design"
              description="Desugning inteuitive and interfaces and seamless user experiences" />
        
            <ServiceCard
                icon="/images/Backend.png"
                name="Backend Development"
                description="Building robust and scalable backend systems" />
        
            <ServiceCard
              icon="/images/Backend.png"
              name="DotNet Development"
          description="Building robust and scalable backend systems" />
        
            <ServiceCard
              icon="/images/Backend.png"
              name="DotNet Development"
          description="Building robust and scalable backend systems" />
          </div>

    </section>
  )
}
