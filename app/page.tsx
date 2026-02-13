"'use client'"
import AboutSection from '@/components/AboutMe'
import Experience from '@/components/Experience'
import Hero from '@/components/Hero'
import Projects from '@/components/Projects'
import Skills from '@/components/Skills'
import React from 'react'

export default function page() {
  return (
    <>
    <Hero />
    <AboutSection />
    <Experience />
    <Projects />
    <Skills />
    </>
  )
}
