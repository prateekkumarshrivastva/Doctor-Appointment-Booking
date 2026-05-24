import React from 'react'
import { assets } from '../assets/assets'

const About = () => {
  return (
    <div>
      <div className='text-center text-2xl pt-10 text-gray-500'>
        <p>ABOUT <span className='text-gray-700 font-medium'>US</span></p>
      </div>

      <div className='my-10 flex gap-12 flex-col md:flex-row'>
        <img className='w-full max-w-[360px]' src={assets.about_image} alt="" />
        <div className='flex flex-col justify-center gap-6 md:w-2/4 text-sm text-gray-60'>
          <p>Welcome to Prescriptio, your trusted partner in managing your healthcare nedds Lorem ipsum dolor sit amet consectetur adipisicing elit. Ducimus non id illum sit enim unde nulla atque. Sint, tenetur laborum!</p>
          <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Quibusdam, totam perspiciatis cupiditate sunt repellat quae possimus ducimus ab laborum doloribus commodi sequi minima fugit! Quo illum molestiae totam minima dignissimos.</p>
          <b className='text-gray-800'>OUR VISION</b>
          <p>Our Vision at Prescripto is to create a seamless healthcare experience for Lorem ipsum dolor sit amet consectetur adipisicing elit. Eum, ex. Itaque, voluptatibus sed eveniet deleniti est illum error expedita perferendis?</p>
        </div>
      </div>

      <div className='text-xl my-4'>
        <p>WHY <span className='text-gray-700 font-semibold'>CHOOSE US</span></p>
      </div>

      <div className='flex flex-col md:flex-row mb-20'>
        <div className='border px-10 md:px-16 py-8 sm:py-16 flex flex-col gap-5 text-[15px] hover:bg-blue-500 hover:text-white transition-all duration-300 text-gray-600 cursor-pointer'>
          <b>Efficiency:</b>
          <p>Stramlined appointment scheduling that fits into your busy lifestyle.</p>
        </div>
        <div className='border px-10 md:px-16 py-8 sm:py-16 flex flex-col gap-5 text-[15px] hover:bg-blue-500 hover:text-white transition-all duration-300 text-gray-600 cursor-pointer'>
          <b>Convenience:</b>
          <p>Access to a network of trusted healthcare professionals in your area.</p>
        </div>
        <div className='border px-10 md:px-16 py-8 sm:py-16 flex flex-col gap-5 text-[15px] hover:bg-blue-500 hover:text-white transition-all duration-300 text-gray-600 cursor-pointer'>
          <b>Personalization:</b>
          <p>Tailored recommendations and reminder to help you stay on top of your health.</p>
        </div>
      </div>
    </div>
  )
}

export default About