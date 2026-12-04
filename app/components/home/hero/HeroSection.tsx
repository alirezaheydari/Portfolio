import Image from 'next/image'

export default function HeroSection() {
  return (
      <section id='home' className='h-screen relative flex justify-cneter items-center overflow-hidden flex-col'>
          <div className='absolute z-10 contents flex-col items-center'>
              {/* growing image */}
                <div className="w-37.5 h-37.5 relative m-auto">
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
                />
            </div>
            
        </div>
        <h1 className='absolute top-135.25 text-center text-3xl sm:text-4xl md:text-5xl lg:text-6xl my-6 font-bold tracking-wide text-transparent bg-clip-text bg-linear-to-r from-indigo-500 to-gray-300'>
            Hi, I&apos;m a .Net Developer
        </h1>     
         
    </div>


      
    </section>
  )
}
