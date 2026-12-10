import React from 'react'
import './header.css'
import CTA from './CTA'
import imageAvif from '../../Assets/DSC_0054.avif'
import imageWebp from '../../Assets/DSC_0054.webp'
import imageJpg from '../../Assets/DSC_0054.jpg'
import { FaPlay, FaVideo, FaWandMagicSparkles } from 'react-icons/fa6'

const Header = () => {
  return (
    <header id='home'>
      <div className="container header__container">
        
        {/* Intro Badge */}
        <div className="header__badge">
          <FaWandMagicSparkles className="badge-icon" />
          <span>Professional Video Editor & Storyteller</span>
        </div>

        {/* Dynamic Title */}
        <h1 className="header__title">
          Hello, I'm <span className="highlight-text">Farhan Anwar</span>
        </h1>

        <p className="header__subtitle">
          Transforming raw footage into compelling stories with precision pacing, cinematic color grading, and modern motion graphics.
        </p>

        <CTA />

        {/* Creative Clean Portrait Presentation */}
        <div className="header__image-wrapper">
          <div className="header__glow-backdrop" aria-hidden="true"></div>
          
          <div className="header__portrait-card">
            {/* Animated Moving Border Inner Container */}
            <div className="header__portrait-inner">
              {/* Modern next-gen picture with AVIF and WebP fallbacks */}
              <picture className="header__portrait-picture">
                <source srcSet={imageAvif} type="image/avif" />
                <source srcSet={imageWebp} type="image/webp" />
                <img 
                  src={imageJpg} 
                  alt="Farhan Anwar - Professional Video Editor" 
                  loading="eager"
                  fetchpriority="high"
                  decoding="sync"
                  width="320"
                  height="400"
                />
              </picture>
              <div className="header__image-overlay"></div>
            </div>
          </div>

          {/* Floating Badges */}
          <div className="floating-badge badge-left">
            <div className="badge-icon-box">
              <FaVideo />
            </div>
            <div className="badge-text">
              <strong>200+ Videos</strong>
              <small>Delivered</small>
            </div>
          </div>

          <div className="floating-badge badge-right">
            <div className="badge-icon-box accent">
              <FaPlay />
            </div>
            <div className="badge-text">
              <strong>Shorts & Long</strong>
              <small>YouTube & Reels</small>
            </div>
          </div>
        </div>

      </div>
    </header>
  )
}

export default Header
