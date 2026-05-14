import React from 'react'
import Hero from '../components/Hero'
import About from './About'
import Services from './Services'
import Blogs from './Blogs'

function Home() {
  return (
    <div className='w-full'>
      <Hero />
      <About/>
      <Services/>
      <Blogs/>
    </div>
  )
}

export default Home