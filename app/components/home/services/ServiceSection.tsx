import React from 'react'
import Header from '../../general/Header'
import ServiceCard from './ServiceCard'

export default function ServiceSection() {
  return (
      <section id='services' className=''>
          <Header title="What I offer" />
      <div className='w-[90%] sm:w-[80%] mx-auto grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-20'>
        <div data-aos="fade-right">
            <ServiceCard
              icon="/images/UIUX.png"
              name="UI/UX Design"
              description="Desugning inteuitive and interfaces and seamless user experiences" />

        </div>
        <div data-aos="fade-right" data-aos-delay="100">
            <ServiceCard
                icon="/images/Backend.png"
                name="Backend Development"
                description="Building robust and scalable backend systems" />
        </div>
        
        <div data-aos="fade-right" data-aos-delay="200">
            <ServiceCard
              icon="/images/Backend.png"
              name="DotNet Development"
          description="Building robust and scalable backend systems" />
        </div>
        <div data-aos="fade-right" data-aos-delay="300">
            <ServiceCard
              icon="/images/Backend.png"
              name="DotNet Development"
          description="Building robust and scalable backend systems" />

        </div>
          </div>

    </section>
  )
}
