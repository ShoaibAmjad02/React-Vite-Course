import about from '../assets/about.png'

function About (){
    return(
        <>
          <div className="about">
            <img src="https://apexifytechnologies.com/wp-content/uploads/2024/10/2149241219-1-e1730318539284.png" alt="" />
            <div className="box">
                 <img src={about} alt="" />
           </div>
           <h3>About our company</h3>
           <h2>Empowering businesses with creative, reliable, and innovative digital solutions.</h2>
          </div>
        </>
    )
}

export default About