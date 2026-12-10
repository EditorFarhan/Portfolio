import React from 'react'
import resume_farhan from '../../Assets/resume_farhan.PDF'
import { FaDownload, FaPaperPlane } from 'react-icons/fa6'

const CTA = () => {
  return (
    <div className='cta'>
      <a href={resume_farhan} download className='btn'>
        <FaDownload className='btn-icon' /> Download CV
      </a>
      <a href="#contact" className='btn btn-primary'>
        <FaPaperPlane className='btn-icon' /> Let's Connect
      </a>
    </div>
  )
}

export default CTA
