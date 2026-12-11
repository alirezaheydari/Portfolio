import Typewriter from 'typewriter-effect'

export default function AnimatedIntro() {
  return (
    <div  data-aos="fade-up" data-aos-delay="400"  className='text-lg sm:text-2xl min-h-30 px-4 sm:px-8 text-center font-medium text-gray-400 ' >
      Hi I&apos;m Alireza Heydari - A passionate .Net Developer with a strong focus on creating efficient and scalable web applications. I have a deep understanding of the .Net framework and its ecosystem, and I enjoy leveraging my skills to build innovative solutions that meet user needs. With a keen eye for detail and a commitment to delivering high-quality code, I strive to contribute to projects that make a positive impact.
      <span className='text-indigo-400 font-bold '>
        <Typewriter options={{
          strings: [
            '.Net Developer',
            'backend Developer',
            'Full Stack Developer',
             
          ],
          autoStart: true,
          loop: true,
          delay: 75,
          deleteSpeed: 50,
          wrapperClassName: 'inline block py-6',
        }} />

      </span>
    </div>
  )
}
