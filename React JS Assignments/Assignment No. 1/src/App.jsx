import './App.css'
import profile from './assets/profile.jpg'
import bg from './assets/bg.png'

function App() {

  return (
    <><div>
    <nav>
      <div class="nav__bar">
        <a href="#"><span class="logo nav__logo">S</span> Smart Script</a>
        <div class="nav__menu__btn" id="menu-btn">
          <i class="ri-menu-3-line"></i>
        </div>
      </div>
      <ul class="nav__links" id="nav-links">
        <li><a href="#home">Home</a></li>
        <li><a href="#about">About</a></li>
        <li><a href="#service">Service</a></li>
        <li><a href="#portfolio">Portfolio</a></li>
        <li><a href="#contact-form" class="btn">Contact</a></li>
      </ul>
      <a href="#contact" class="btn btn__large">Contact</a>
    </nav>
    <header class="section__container header__container" id="home">
      <div className="header__image">
          <img src={profile} alt="profile" />
        </div>
      <div class="header__content">
        <div>
          <h1>I am Shoaib<br /><span class="typing">Web Developer</span></h1>
        </div>
        <p class="section__description">
          I'm a dedicated web developer with a creative flair and a penchant for
          turning lines of code into captivating online experiences. My journey
          in the digital realm began years ago, and I've since honed my skills
          in front-end and back-end development.
        </p>
        <div class="header__btn">
          <a href="#contact"><button class="btn">Hire Me Now</button></a>
        </div>
      </div>
    </header>

    <section class="section__container about__container" id="about">
      <div class="about__image">
        <img src={bg} alt="bg" class="about__bg-1" />
        <img src={bg} alt="bg" class="about__bg-2" />
        <img src={profile} alt="about" class="about__img" />
      </div>
      <div class="about__content">
        <h2 class="section__header">Bit About Me</h2>
        <p class="section__description">
          A passionate web developer with a creative flair and a knack for
          turning visions into reality. My journey in web development began with
          a fascination for coding and design, and it has evolved into a career
          where I blend aesthetics with functionality. With a focus on user
          experience and a commitment to staying updated with the latest
          industry trends, I'm dedicated to creating web solutions that not only
          meet but exceed expectations.
        </p>
        <div class="about__btn">
          <button class="btn">Download CV</button>
        </div>
      </div>
    </section>
</div>
    </>
  )
}

export default App
