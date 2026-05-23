import React from 'react'
import './about.css'
import { FaAward } from "react-icons/fa6";
import { FiUsers } from "react-icons/fi";
import { MdOutlineFolderSpecial } from "react-icons/md";
import image from '../../Assets/DSC_0325.jpg'

const About = () => {
  return (
    <section id='about'>
      <h5>Get to Know</h5>
      <h2>About Me</h2>

      <div className='container about__container'>
        <div className='about__me'>
          <div className='about__me-image'>
              <img src={image} alt="About Image" />
          </div>
        </div>
        <div className='about__content'>
          <div className="about__cards">
            <article className='about__card'>
            <FaAward className='about__icon'/>
              <h5>Experience</h5>
              <small>5+ Years Working</small>
            </article>
            <article className='about__card'>
            <FiUsers className='about__icon'/>
              <h5>Clients</h5>
              <small>10+ Worldwide</small>
            </article>
            <article className='about__card'>
            <MdOutlineFolderSpecial className='about__icon'/>
              <h5>Delivered Videos</h5>
              <small>200+</small>
            </article>
          </div>
          <p>
          Great videos do more than look good — they tell a story, build engagement, and strengthen your brand. I provide professional video editing that brings content to life with clarity and creativity
          </p>

          <a href='#contact' className='btn btn-primary'>Let's Talk</a>
        </div>
      </div>

    </section>
  )
}

export default About