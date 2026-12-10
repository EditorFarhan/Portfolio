import React from 'react'
import './skeletons.css'

export const AboutSkeleton = () => (
  <section id='about-skeleton' aria-hidden="true">
    <div className='skeleton-section-header'>
      <div className='skeleton-box skeleton-title-sm'></div>
      <div className='skeleton-box skeleton-title-lg'></div>
    </div>

    <div className='container about-skeleton-container'>
      <div className='skeleton-box about-skeleton-image'></div>

      <div className='about-skeleton-content'>
        <div className='about-skeleton-cards'>
          <div className='skeleton-box about-skeleton-card'></div>
          <div className='skeleton-box about-skeleton-card'></div>
          <div className='skeleton-box about-skeleton-card'></div>
        </div>
        <div className='skeleton-box about-skeleton-text' style={{ width: '95%' }}></div>
        <div className='skeleton-box about-skeleton-text' style={{ width: '85%' }}></div>
        <div className='skeleton-box about-skeleton-text' style={{ width: '70%' }}></div>
        <div className='skeleton-box about-skeleton-btn'></div>
      </div>
    </div>
  </section>
)

export const ExperienceSkeleton = () => (
  <section id='experience-skeleton' aria-hidden="true">
    <div className='skeleton-section-header'>
      <div className='skeleton-box skeleton-title-sm'></div>
      <div className='skeleton-box skeleton-title-lg'></div>
    </div>

    <div className='container experience-skeleton-container'>
      <div className='experience-skeleton-card'>
        <div className='skeleton-box experience-skeleton-header'></div>
        <div className='experience-skeleton-grid'>
          {[...Array(6)].map((_, i) => (
            <div key={i} className='experience-skeleton-item'>
              <div className='skeleton-box experience-skeleton-icon'></div>
              <div className='experience-skeleton-lines'>
                <div className='skeleton-box' style={{ width: '60%', height: '1.1rem' }}></div>
                <div className='skeleton-box' style={{ width: '35%', height: '0.8rem' }}></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  </section>
)

export const ProjectsSkeleton = () => (
  <section id='projects-skeleton' aria-hidden="true">
    <div className='skeleton-section-header'>
      <div className='skeleton-box skeleton-title-sm'></div>
      <div className='skeleton-box skeleton-title-lg'></div>
    </div>

    <div className='container projects-skeleton-tabs'>
      <div className='skeleton-box projects-skeleton-tab'></div>
      <div className='skeleton-box projects-skeleton-tab' style={{ width: '10rem' }}></div>
      <div className='skeleton-box projects-skeleton-tab'></div>
    </div>

    <div className='container projects-skeleton-grid'>
      {[...Array(3)].map((_, i) => (
        <div key={i} className='projects-skeleton-card'>
          <div className='skeleton-box projects-skeleton-media'></div>
          <div className='projects-skeleton-footer'>
            <div className='skeleton-box projects-skeleton-tag'></div>
          </div>
        </div>
      ))}
    </div>
  </section>
)

export const ContactSkeleton = () => (
  <section id='contact-skeleton' aria-hidden="true">
    <div className='skeleton-section-header'>
      <div className='skeleton-box skeleton-title-sm'></div>
      <div className='skeleton-box skeleton-title-lg'></div>
    </div>

    <div className='container contact-skeleton-container'>
      <div className='contact-skeleton-options'>
        <div className='skeleton-box contact-skeleton-option'></div>
        <div className='skeleton-box contact-skeleton-option'></div>
        <div className='skeleton-box contact-skeleton-option'></div>
      </div>

      <div className='contact-skeleton-form'>
        <div className='skeleton-box contact-skeleton-input'></div>
        <div className='skeleton-box contact-skeleton-input'></div>
        <div className='skeleton-box contact-skeleton-textarea'></div>
        <div className='skeleton-box contact-skeleton-btn'></div>
      </div>
    </div>
  </section>
)
