import { Container, Row, Col, Tab, Nav } from "react-bootstrap";
import { ProjectCard } from "./ProjectCard";
import projImg1 from "../assets/img/project-img1.png";
import projImg2 from "../assets/img/project-img2.png";
import projImg3 from "../assets/img/project-img3.png";
import projImg4 from "../assets/img/project-img4.png";
import projImg5 from "../assets/img/project-img5.png";
import projImg6 from "../assets/img/project-img6.png";


import colorSharp2 from "../assets/img/color-sharp2.png";
import 'animate.css';
import TrackVisibility from 'react-on-screen';

export const Projects = () => {

  const projects = [
    { title: "My Portfolio", description: "React, Tailwind CSS, JavaScript", imgUrl: projImg1 },
    { title: "Login-Register Form", description: "HTML, CSS, JavaScript", imgUrl: projImg2 },
    { title: "E-Commerce Website", description: "React, Node.js, Express, MongoDB, Tailwind CSS", imgUrl: projImg3 },
    { title: "Weather App", description: "React, Tailwind CSS, OpenWeatherMap API", imgUrl: projImg4 },
    { title: "Meme Generator", description: "React, Tailwind CSS, HTML Canvas, JavaScript", imgUrl: projImg5 },
    { title: "Drawing App", description: "React, HTML, JavaScript", imgUrl: projImg6 },
  
  ];

  return (
    <section className="project" id="projects">
      <Container>
        <Row>
          <Col size={12}>
            <TrackVisibility>
              {({ isVisible }) =>
              <div className={isVisible ? "animate__animated animate__fadeIn": ""}>
                <h2>Projects</h2>
                <p>
                  Here are some of my featured projects. Divided into categories 
                  for easy browsing.
                </p>
                <Tab.Container id="projects-tabs" defaultActiveKey="first">
                  <Nav variant="pills" className="nav-pills mb-5 justify-content-center align-items-center" id="pills-tab">
                    <Nav.Item>
                      <Nav.Link eventKey="first">Tab 1</Nav.Link>
                    </Nav.Item>
                    <Nav.Item>
                      <Nav.Link eventKey="second">Tab 2</Nav.Link>
                    </Nav.Item>
                 
                  </Nav>

                  <Tab.Content id="slideInUp" className={isVisible ? "animate__animated animate__slideInUp" : ""}>
                    {/* Tab 1 → first 3 projects */}
                    <Tab.Pane eventKey="first">
                      <Row>
                        {projects.slice(0, 3).map((project, index) => (
                          <ProjectCard key={index} {...project} />
                        ))}
                      </Row>
                    </Tab.Pane>

                    {/* Tab 2 → next 3 projects */}
                    <Tab.Pane eventKey="second">
                      <Row>
                        {projects.slice(3, 6).map((project, index) => (
                          <ProjectCard key={index} {...project} />
                        ))}
                      </Row>
                    </Tab.Pane>

                 
                  </Tab.Content>
                </Tab.Container>
              </div>}
            </TrackVisibility>
          </Col>
        </Row>
      </Container>
      <img className="background-image-right" src={colorSharp2} alt="background" />
    </section>
  )
}
