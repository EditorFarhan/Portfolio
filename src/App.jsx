import React from 'react'
import Header from './components/header/Header'
import Navbar from './components/navbar/Navbar'
import About from './components/about/About'
import Experience from './components/experience/Experience'
import Projects from './components/projects/Projects'
import Contact from './components/contact/Contact'

const App = () => {
  const shortFormData = [
    "https://youtube.com/shorts/3WD9jV-MUio?si=RcphgrQGx9TfVdhz",
    "https://www.youtube.com/shorts/Yxv45L5Uzvg",
    "https://youtube.com/shorts/I5PY5iFXW2s?si=t-EiWn1i8AWHxJRG",
    "https://youtu.be/R8lKEAutwY0?si=SLOSTNX5TVlKlM2M",
    "https://www.youtube.com/shorts/-4HtLbBmSQU?reload=9",
    "https://youtube.com/shorts/J2Ky0nkzF5c?feature=share",
    
  ];

  const longFormData = [
    "https://youtu.be/Z4KSdXAn6l4?si=dSG0wDyPjLwkl7ji",
    "https://youtu.be/Kq4asQxpwrI?si=Okci0IULiPPj8r2b",
    "https://youtu.be/csEbkjdGNTg?si=VHcxWNuYhiHUWCH6",
    "https://www.youtube.com/watch?v=ETu4Yqq7Hhc",
    "https://youtu.be/8Yj-As3lYIs",
    "https://youtu.be/0hyfQ5sgSX8?si=3jxyZ3UgPcFoyDwg",

  ]
  return (
    
        <>
          <Header />
          <Navbar />
          <About />
          <Experience />
          <Projects title={"Short Form Video"} data={shortFormData}/>
          <Projects title={"Long Form Video"} data={longFormData}/>
          <Contact />       
        </>
  
  )
}

export default App