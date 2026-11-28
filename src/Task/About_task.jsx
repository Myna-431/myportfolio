import './About_task.css';
import aboutImg from '../assets/hero.png';

const About_task = () => {
  return (
    <div className="page">
      <div className="image">
        <img src={aboutImg} alt="About me" />
      </div>
      <div className="pagecontainer">
        <h1 style={{ fontSize: "100px" }}>About</h1>
        <ul style={{ fontSize: "30px", fontStyle: "oblique", color: "black" }}>
          <li>I am a passionate and enthusiastic web developer with knowledge of HTML, CSS, JavaScript, and React.js.</li>
          <li>I enjoy creating responsive and user-friendly websites with attractive designs.</li>
          <li>I am always eager to learn new technologies and improve my programming skills.</li>
          <li>My goal is to become a skilled software developer and build innovative web applications.</li>
        </ul>
      </div>
    </div>
  );
};

export default About_task;
