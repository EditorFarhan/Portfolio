import React, { useState } from 'react'
import './projects.css'
import ReactPlayer from 'react-player/youtube'
import { FaPlay, FaFilm, FaMobileScreenButton } from 'react-icons/fa6'

// Extracts YouTube video ID from standard URLs, shorts, and share links
export const getYouTubeThumbnail = (url) => {
  if (!url) return null
  const match = url.match(
    /(?:youtu\.be\/|youtube(?:-nocookie)?\.com\/(?:embed\/|v\/|watch\/|watch\?v=|watch\?.+&v=|shorts\/|live\/))([\w-]{11})/
  )
  if (match && match[1]) {
    // Return high quality YouTube thumbnail directly
    return `https://i.ytimg.com/vi/${match[1]}/hqdefault.jpg`
  }
  return null
}

const Projects = ({ shortFormData = [], longFormData = [] }) => {
  const [activeTab, setActiveTab] = useState('all')

  const shortItems = shortFormData.map((url, idx) => ({
    id: `short-${idx}`,
    url,
    type: 'short',
    title: `Short Project #${idx + 1}`
  }))

  const longItems = longFormData.map((url, idx) => ({
    id: `long-${idx}`,
    url,
    type: 'long',
    title: `Long Form Project #${idx + 1}`
  }))

  const allItems = [...shortItems, ...longItems]

  const displayedItems = 
    activeTab === 'shorts' ? shortItems :
    activeTab === 'long' ? longItems :
    allItems

  return (
    <section id='projects'>
      <h5>My Recent Work</h5>
      <h2>Portfolio & Projects</h2>

      {/* Filter Tabs */}
      <div className='container projects__filter-tabs'>
        <button 
          className={`filter-btn ${activeTab === 'all' ? 'active' : ''}`}
          onClick={() => setActiveTab('all')}
        >
          All Projects ({allItems.length})
        </button>
        <button 
          className={`filter-btn ${activeTab === 'shorts' ? 'active' : ''}`}
          onClick={() => setActiveTab('shorts')}
        >
          <FaMobileScreenButton className='filter-icon' /> Shorts & Reels ({shortItems.length})
        </button>
        <button 
          className={`filter-btn ${activeTab === 'long' ? 'active' : ''}`}
          onClick={() => setActiveTab('long')}
        >
          <FaFilm className='filter-icon' /> Long Form ({longItems.length})
        </button>
      </div>

      <div className='container projects__container'>
        {displayedItems.map((item) => {
          const isShort = item.type === 'short'
          const thumbnailUrl = getYouTubeThumbnail(item.url)

          return (
            <article 
              key={item.id} 
              className={`project__card ${isShort ? 'project__card--short' : 'project__card--long'}`}
            >
              <div className={`video-wrapper ${isShort ? 'wrapper--short' : 'wrapper--long'}`}>
                <ReactPlayer 
                  url={item.url}
                  width="100%"
                  height="100%"
                  // Explicit thumbnail URL fixes YouTube Shorts which third-party oEmbed services do not index
                  light={thumbnailUrl || true}
                  playing={false}
                  controls={true}
                  playIcon={
                    <div className="custom-play-btn" aria-label="Play video">
                      <FaPlay />
                    </div>
                  }
                  config={{
                    youtube: {
                      playerVars: {
                        modestbranding: 1,
                        rel: 0
                      }
                    }
                  }}
                />
              </div>
              <div className="project__info">
                <span className={`project__tag ${isShort ? 'tag--short' : 'tag--long'}`}>
                  {isShort ? 'Short-Form Reel' : 'Long-Form Video'}
                </span>
              </div>
            </article>
          )
        })}
      </div>
    </section>
  )
}

export default Projects
