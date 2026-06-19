import React from 'react'
import Header from '../components/Header'
import Banner from '../components/Banner'
import About from '../components/About'
import Experience from '../components/Experience'
import Work from '../components/Work'
import Projects from '../components/Projects'
import AppBuild from '../components/AppBuild'
import Skill from '../components/Skill'
import Contact from '../components/Contact'

export default function Home() {
  return (
    <>
      <Header />
      <Banner />
      <About />
      <Experience />
      <Work />
      <Projects />
      <AppBuild />
      <Skill />
      <Contact />

      <section className='footer pb-4!'>
        <div className="container">
          <div className='flex flex-col md:flex-row md:justify-between'>
            <p>© 2026 Tamana Sharma</p>
            <p>
              Built with Next.js · React · Tailwind CSS
            </p>
          </div>
        </div>
      </section>

    </>
  )
}

