import React from 'react'
import './experience.css'
import { FaCircleCheck } from "react-icons/fa6";

const Experience = () => {
  const skills = [
    { title: 'Adobe Premiere Pro', level: 'Advanced / Master' },
    { title: 'After Effects & Motion Graphics', level: 'Experienced' },
    { title: 'Sound Design & Audio Mixing', level: 'Experienced' },
    { title: 'Color Grading (Lumetri / Log)', level: 'Experienced' },
    { title: 'Fast-Paced Hook & Retention Editing', level: 'Specialist' },
    { title: 'Short-Form Reels, TikTok & Shorts', level: 'Specialist' },
  ]

  return (
    <section id='experience'>
      <h5>Skills & Tools</h5>
      <h2>My Experience</h2>

      <div className='container experience__container'>
        <div className='experience__card'>
          <h3>Video Editing & Post-Production</h3>
          <div className='experience__content'>
            {skills.map((skill, index) => (
              <article key={index} className='experience__details'>
                <FaCircleCheck className='experience__details-icon' />
                <div>
                  <h4>{skill.title}</h4>
                  <small className='text-light'>{skill.level}</small>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Experience
