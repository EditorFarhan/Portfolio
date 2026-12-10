import React from 'react'
import './about.css'
import { FaAward } from "react-icons/fa6";
import { FiUsers } from "react-icons/fi";
import { MdOutlineFolderSpecial } from "react-icons/md";
import imageAvif from '../../Assets/DSC_0325.avif'
import imageWebp from '../../Assets/DSC_0325.webp'
import imageJpg from '../../Assets/DSC_0325.jpg'

const About = () => {
  return (
    <section id='about'>
      <h5>Get to Know</h5>
      <h2>About Me</h2>

      <div className='container about__container'>
        {/* Tilted Portrait Image - Rotates Straight on Hover */}
        <div className='about__me'>
          <div className='about__me-image'>
            {/* Modern next-gen picture with AVIF and WebP fallbacks */}
            <picture className="about__me-picture">
              <source srcSet={imageAvif} type="image/avif" />
              <source srcSet={imageWebp} type="image/webp" />
              <img 
                src={imageJpg} 
                alt="Farhan Anwar - Video Editor" 
                loading="lazy"
                decoding="async"
                width="360"
                height="360"
              />
            </picture>
          </div>
        </div>

        <div className='about__content'>
          <div className="about__cards">
            <article className='about__card'>
              <FaAward className='about__icon'/>
              <h5>Experience</h5>
              <small>5+ Years Editing</small>
            </article>

            <article className='about__card'>
              <FiUsers className='about__icon'/>
              <h5>Clients</h5>
              <small>10+ Worldwide</small>
            </article>

            <article className='about__card'>
              <MdOutlineFolderSpecial className='about__icon'/>
              <h5>Delivered</h5>
              <small>200+ Videos</small>
            </article>
          </div>

          <p>
            Great videos do more than just look good — they tell a story, hold viewer retention, and amplify your brand identity. With over 5 years of professional editing expertise, I specialize in dynamic pacing, high-retention hooks, cinematic color grading, and seamless sound design to bring your creative vision to life.
          </p>

          <a href='#contact' className='btn btn-primary'>Let's Talk</a>
        </div>
      </div>
    </section>
  )
}

export default About
