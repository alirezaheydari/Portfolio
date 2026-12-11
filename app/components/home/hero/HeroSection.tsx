"use client"

import Image from 'next/image'
import AnimatedIntro from './AnimatedIntro'
import LinkButton from '../../general/LinkButton'
import { LuArrowRight } from 'react-icons/lu'
import Particles from './Particles'

export default function HeroSection() {
  return (
      <section id='home' className='relative flex min-h-svh flex-col items-center justify-center overflow-hidden px-4 py-24'>
<div className='absolute inset-0' aria-hidden='true'>
  <Particles
    particleColors={["#ffffff","#ffffff","#ffffff"]}
    particleCount={200}
    particleSpread={10}
    speed={0.1}
    particleBaseSize={100}
    glow={0.5}
    twinkle={0.3}
    moveParticlesOnHover
    hoverEffect="parallax"
    sizeRandomness={1}
    shape="circle"
    depthOfField={0}
    connections={false}
    connectionDistance={110}
    particleHoverFactor={1}
    hoverRadius={140}
    drift="none"
    driftSpeed={1}
    alphaParticles={false}
    disableRotation={false}
    cameraDistance={20}
    variation={0}
    opacity={1}
    clickBurst
    intro
    lightMode={false}
/>
</div>


          <div className='relative z-10 flex w-full max-w-6xl flex-col items-center'>
              {/* growing image */}
                <div className="relative h-37.5 w-37.5 shrink-0" data-aos="fade-up">
                {/* Glowing background */}
                <div className="absolute inset-0 rounded-full
                    bg-linear-to-r from-blue-500 to-purple-600
                    blur-lg animate-pulse opacity-50">
                </div>

            {/* Profile image */}
            <div className="absolute inset-0 z-10 rounded-full overflow-hidden">
                <Image
                    src="/Images/profile.jpg"
                    alt="Profile"
                    className="rounded-full object-cover"
                    fill
                    sizes="150px"
                />
            </div>
            
            </div>
            <div className='w-full text-center'>
                
            <h1  data-aos="fade-up"  data-aos-delay="200" className='text-center text-3xl sm:text-4xl md:text-5xl lg:text-6xl my-6 font-bold tracking-wide text-transparent bg-clip-text bg-linear-to-r from-indigo-500 to-gray-300'>
                Hi, I&apos;m a .Net Developer
            </h1>     
                  <AnimatedIntro />
                  <div className='flex  justify-center my-6'>
                      <LinkButton 
                        aosType='fade-up'    
                        aosDelay={600}
                        animation
                        href="#projects"
                        text="See my work"
                        iconPosition='right'
                        rounded={true}
                        icon={LuArrowRight} />                      
                  </div>
            </div>

    </div>


      
    </section>
  )
}
