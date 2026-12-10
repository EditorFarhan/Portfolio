import React, { Suspense, lazy } from 'react'
import Header from './components/header/Header'
import Navbar from './components/navbar/Navbar'
import {
  AboutSkeleton,
  ExperienceSkeleton,
  ProjectsSkeleton,
  ContactSkeleton
} from './components/skeletons/Skeletons'

// Code splitting & lazy loading below-the-fold components
const About = lazy(() => import('./components/about/About'))
const Experience = lazy(() => import('./components/experience/Experience'))
const Projects = lazy(() => import('./components/projects/Projects'))
const Contact = lazy(() => import('./components/contact/Contact'))

const App = () => {
  const shortFormData = [
    "https://youtube.com/shorts/3WD9jV-MUio?si=RcphgrQGx9TfVdhz",
    "https://www.youtube.com/shorts/Yxv45L5Uzvg",
    "https://youtube.com/shorts/I5PY5iFXW2s?si=t-EiWn1i8AWHxJRG",
    // "https://youtu.be/R8lKEAutwY0?si=SLOSTNX5TVlKlM2M",
    // "https://www.youtube.com/shorts/-4HtLbBmSQU?reload=9",
    // "https://youtube.com/shorts/J2Ky0nkzF5c?feature=share",
  ]

  const longFormData = [
    "https://youtu.be/Z4KSdXAn6l4?si=dSG0wDyPjLwkl7ji",
    "https://youtu.be/enY4VeoJqes?si=C8BmKBnAjGo36Ne3",
    "https://youtu.be/csEbkjdGNTg?si=VHcxWNuYhiHUWCH6",
    "https://www.youtube.com/watch?v=ETu4Yqq7Hhc",
    "https://youtu.be/8Yj-As3lYIs",
    "https://youtu.be/20Avi9tHgLg?si=VpqboQfWkK4xXqua",
  ]

  return (
    <>
      <Header />
      <Navbar />
      <Suspense fallback={<AboutSkeleton />}>
        <About />
      </Suspense>
      <Suspense fallback={<ExperienceSkeleton />}>
        <Experience />
      </Suspense>
      <Suspense fallback={<ProjectsSkeleton />}>
        <Projects shortFormData={shortFormData} longFormData={longFormData} />
      </Suspense>
      <Suspense fallback={<ContactSkeleton />}>
        <Contact />
      </Suspense>
    </>
  )
}

export default App
