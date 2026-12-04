"use client"

import Image from 'next/image'
import AnimatedIntro from './AnimatedIntro'
import LinkButton from '../../general/LinkButton'
import { LuArrowRight } from 'react-icons/lu'
import Particles from './Particles'

export default function HeroSection() {
  return (
      <section id='home' className='h-screen relative flex justify-cneter items-center overflow-hidden flex-col'>
          
          import Particles from './Particles';

<div style={{ width: '100%', height: '600px', position: 'relative' }}>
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


          <div className='absolute z-10 contents flex-col items-center'>
              {/* growing image */}
                <div className="w-37.5 h-37.5 relative m-auto">
                {/* Glowing background */}
                <div className="absolute inset-0 rounded-full
                    bg-linear-to-r from-blue-500 to-purple-600
                    blur-lg animate-pulse opacity-50">
                </div>

            {/* Profile image */}
            <div className="inset-0 z-10 rounded-full overflow-hidden">
                <Image
                    src="/Images/profile.jpg"
                    alt="Profile"
                    className="rounded-full object-cover"
                    fill
                />
            </div>
            
            </div>
            <div className='absolute top-135.25 '>
                
            <h1 className='text-center text-3xl sm:text-4xl md:text-5xl lg:text-6xl my-6 font-bold tracking-wide text-transparent bg-clip-text bg-linear-to-r from-indigo-500 to-gray-300'>
                Hi, I&apos;m a .Net Developer
            </h1>     
                  <AnimatedIntro />
                  <div className='flex  justify-center my-6'>
                  <LinkButton
                      href="#projects"
                      text="See my work"
                      iconPosition='right'
                      rounded={true}
                      icon={LuArrowRight}
                  />
                      
                  </div>
            </div>

    </div>


      
    </section>
  )
}
