import React from 'react'
import './projects.css'
import ReactPlayer from 'react-player/youtube'

const Projects = ({title,data}) => {
 
  return (

    <section id='projects'>
      
        <h2>{title}</h2>
        <div className='projects__container'>
        
        
        {data.map((image, index) => (
          <ReactPlayer url = {image}  />
        ))}
        
        </div>
      
      </section>
  );
}

export default Projects