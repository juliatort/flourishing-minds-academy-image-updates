import React from 'react';
import { createRoot } from 'react-dom/client';
import { Sprout, Menu, ArrowDown, Flower2, BookOpen, UsersRound, HeartHandshake, Hand, Lightbulb, Leaf, Star, GraduationCap } from 'lucide-react';
import './styles.css';

const quotes = {
  reggio: '“Rather, it is the process of creating—the enjoyment of creating together—that is at the forefront of the endeavor.”',
  handsOn: '“Learning by doing isn’t just a style preference—it fundamentally changes how students retain the material and how well they perform on it afterward.”'
};

function Quote({ children, source, href }) {
  return <blockquote className="quote"><p>{children}</p>{source && <a className="quote-source" href={href} target="_blank" rel="noreferrer">{source} ↗</a>}</blockquote>;
}

function Header() {
  return <header className="header"><a className="brand" href="#home"><span className="brand-icon"><Sprout size={25}/></span><span>Flourishing Minds<small>ACADEMY</small></span></a><nav><a href="#about">Our School</a><a href="#approaches">Our Approaches</a><a href="#features">Key Features</a><a href="#resources">Sources</a></nav><a className="header-cta" href="#about">Discover our school <span>↗</span></a><button className="menu-button" aria-label="Menu"><Menu/></button></header>;
}

function App() {
  return <>
    <Header />
    <main>
      <section className="hero" id="home">
        <div className="hero-copy">
          <div className="eyebrow"><span className="eyebrow-line"/> AN ELEMENTARY SCHOOL IN READING, MA</div>
          <h1>Where every child<br/><em>has room to grow</em></h1>
          <p className="hero-subtitle">Flourishing Minds Academy</p>
          <a className="primary-link" href="#about">Explore our school <ArrowDown size={16}/></a>
          <div className="hero-note"><Sprout size={17}/><span>Elementary · Grades 1–6</span></div>
        </div>
        <div className="hero-art">
          <img className="hero-image" src="https://images.unsplash.com/photo-1476231682828-37e571bc172f?auto=format&fit=crop&w=1200&q=85" alt="Sunlight filtering through a lush green garden" />
          
          <div className="floating-leaf leaf-one"><Leaf size={42}/></div>
          <div className="floating-leaf leaf-two"><Flower2 size={34}/></div>
        </div>
        <div className="hero-bottom"><span>01 / 03</span><span className="bottom-rule"/><span>GROWING TOGETHER</span></div>
      </section>

      <section className="mission section-wrap" id="about">
        <div className="section-kicker"><span>01</span><span className="kicker-line"/> OUR SCHOOL</div>
        <div className="mission-grid mission-grid-single">
          <div className="mission-text mission-statement"><h2>Our Mission</h2><p>At Flourishing Minds Academy, our mission is to create a welcoming and supportive environment where every child feels valued, encouraged, and inspired to grow. Through hands-on learning, exploration, collaboration, and opportunities for independence, we strive to help every student develop academically, socially, and emotionally while becoming a confident and curious lifelong learner.</p><p className="location"><Sprout size={16}/> Reading, Massachusetts <span>·</span> Grades 1–6</p></div>
        </div>
      </section>

      <section className="approaches section-wrap" id="approaches">
        <div className="section-kicker"><span>02</span><span className="kicker-line"/> EDUCATIONAL APPROACHES</div>
        <div className="section-heading"><h2>Educational<br/><em>Approaches</em></h2></div>
        <div className="approach-grid">
          <article className="approach-card reggio-card">
            <div className="card-topline"><span>01 / APPROACH</span><Flower2 size={22}/></div>
            <div className="approach-image"><img src="/images/reggio-emilia.jpg" alt="Children exploring color and creating together at a Reggio-inspired art table"/></div>
            <h3>Reggio Emilia</h3>
            <p>The Reggio Emilia approach is important as it recognizes that children have the ability to lead their own exploration and understanding of the environment around them. This approach encourages students to express themselves and use their judgement and ideas, which helps develop their independence.</p>
            <p>Children are allowed to have freedom in the classroom in their learning, essentially leading themselves. They can explore and figure things out for themselves, rather than the teacher being the sole leader.</p>
            <p>While freedom and independence are valued at Flourishing Minds Academy, collaboration and building relationships, specifically between the teacher, families, and environment, are also highly valued. The focus is on the journey, not just the end goal, prioritizing working together and sharing curiosity and creativity to learn from one another.</p>
            <Quote source="National Association for the Education of Young Children" href="https://www.naeyc.org/resources/pubs/yc/nov2015/emergent-curriculum">{quotes.reggio}</Quote>
          </article>
          <article className="approach-card project-card">
            <div className="card-topline"><span>02 / APPROACH</span><Lightbulb size={22}/></div>
            <div className="approach-image"><img src="/images/project-based-learning.jpg" alt="Elementary students collaborating with their teacher on a classroom project"/></div>
            <h3>Project-Based Learning</h3>
            <p>Project-based schools focus on students learning through experiential learning, which is a more engaging and meaningful way for students to learn, rather than simply listening to their teacher talk. At Flourishing Minds Academy, we adapt John Dewey’s learning by doing theory, giving students opportunities to collaborate as they learn together, using communication and critical thinking skills.</p>
            <p>Through project-based learning, students are able to learn as they go and apply their knowledge to real-life situations. Project-based learning proves to be powerful as it teaches children life skills and lessons beyond just learning content material. It allows students to take an active role in their education while working through challenges, encouraging responsibility and confidence.</p>
            <div className="quote-spacer"><Quote source="PCS Edventures" href="https://edventures.com/blogs/stempower/why-is-hands-on-learning-important">{quotes.handsOn}</Quote></div>
          </article>
        </div>
      </section>

      <section className="features section-wrap" id="features">
        <div className="section-kicker"><span>03</span><span className="kicker-line"/> KEY DESIGN FEATURES</div>
        <div className="section-heading feature-heading"><h2>Key Design<br/><em>Features</em></h2></div>
        <div className="feature-list">
          <article className="feature-row">
            <div className="feature-icon"><UsersRound size={30}/></div>
            <div className="feature-main"><span className="feature-number">01</span><h3>Personalized Learning</h3><p>Personalized learning recognizes that students have different needs and styles of learning and adjusts instruction to meet a child’s learning preferences and interests.</p><p>Students work closely alongside their teacher in their learning as they have more opportunities in discovering how they learn best. This helps them to be confident in the classroom as they can learn new material through ways they are comfortable with, such as reading, writing, drawing, or working with a partner. Personalized learning contributes to an environment where students feel understood and involved in their education, promoting success and engagement.</p></div>
            <div className="feature-side"><img src="https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=700&q=85" alt="Elementary student working independently on a classroom activity"/></div>
          </article>
          <article className="feature-row">
            <div className="feature-icon"><HeartHandshake size={30}/></div>
            <div className="feature-main"><span className="feature-number">02</span><h3>Social and Emotional Learning</h3><p>Social and emotional learning (SEL) is crucial in teaching children skills that lead to growth emotionally and personally. It helps children understand how to manage relationships, stress, decisions, and collaboration, to work towards healthy social development.</p><p>Without social and emotional skills, children are more likely to struggle with behavior and relationship issues, which can interrupt their learning in school. SEL learning is incorporated at Flourishing Minds Academy to help teach children how to manage their feelings, ultimately assisting in learning how to self-regulate and develop healthy connections. Research also supports benefits of SEL, as “SEL programming improved students’ achievement test scores by 11 to 17 percentile points,” showing that social and emotional development can benefit students academically as well (Collaborative for Academic, Social, and Emotional Learning).</p></div>
            <div className="feature-side"><img src="/images/social-emotional-learning.webp" alt="Children sitting together in a classroom circle with their teacher"/></div>
          </article>
          <article className="feature-row">
            <div className="feature-icon"><Hand size={30}/></div>
            <div className="feature-main"><span className="feature-number">03</span><h3>Hands-on Learning</h3><p>Hands-on learning proves to be beneficial for students, helping them better understand concepts through direct experiences and activities. It assists students in remembering material later on as learning by doing impacts how they store and retrieve information.</p><p>Hands-on learning allows them to be an active participant in their learning, increasing engagement and meaning as they are able to connect what they are learning to real-life situations and circumstances they may be familiar with. Flourishing Minds Academy understands that hands-on learning can improve students’ academic performance in comparison to traditional learning techniques, as we provide students with opportunities that allow them to be interactive.</p></div>
            <div className="feature-side"><img src="/images/open-ended-math-activity.png.webp" alt="Students using hands-on number materials during a math activity"/></div>
          </article>
        </div>
      </section>

      <section className="resources section-wrap" id="resources">
        <div className="section-kicker"><span>04</span><span className="kicker-line"/> RESEARCH &amp; RESOURCES</div>
        <div className="resources-heading">
          <h2>Ideas That Support<br/><em>Our School</em></h2>
          <p>Additional resources related to our school's educational approaches and design features.</p>
        </div>
        <div className="resource-grid">
          <a className="resource-card" href="https://www.discoveryeducation.com/blog/teaching-and-learning/project-based-learning/" target="_blank" rel="noreferrer">
            <span className="resource-topic">PROJECT-BASED LEARNING</span>
            <h3>Project Based Learning: What It Is, How It Works, &amp; Examples</h3>
            <p>Discovery Education · An overview of project-based learning and examples of how it works.</p>
            <span className="resource-link">Read source ↗</span>
          </a>
          <a className="resource-card" href="https://childmind.org/article/what-is-social-and-emotional-learning/" target="_blank" rel="noreferrer">
            <span className="resource-topic">SOCIAL &amp; EMOTIONAL LEARNING</span>
            <h3>What Is Social and Emotional Learning?</h3>
            <p>Child Mind Institute · An introduction to social and emotional learning.</p>
            <span className="resource-link">Read source ↗</span>
          </a>
          <a className="resource-card" href="https://www.edutopia.org/article/implementing-personalized-learning-elementary-school" target="_blank" rel="noreferrer">
            <span className="resource-topic">PERSONALIZED LEARNING</span>
            <h3>Implementing Personalized Learning to Maximize Student Agency</h3>
            <p>Edutopia · A resource about personalized learning in elementary school.</p>
            <span className="resource-link">Read source ↗</span>
          </a>
        </div>
      </section>

      <section className="closing">
        <div className="closing-flower"><Sprout size={42}/></div>
        <p className="closing-kicker">FLOURISHING MINDS ACADEMY</p>
        <h2>Where every child<br/><em>has room to grow</em></h2>
        <p className="closing-school-name">Flourishing Minds Academy</p>
        <p className="closing-location"><GraduationCap size={17}/> Elementary · Grades 1–6 · Reading, Massachusetts</p>
      </section>
    </main>
    <footer><a className="brand footer-brand" href="#home"><span className="brand-icon"><Sprout size={22}/></span><span>Flourishing Minds<small>ACADEMY</small></span></a><span>Elementary · Grades 1–6</span><a href="#home" className="back-top">Back to top ↑</a></footer>
  </>;
}

createRoot(document.getElementById('root')).render(<App />);
