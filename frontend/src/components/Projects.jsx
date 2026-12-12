import React from 'react';
import './Projects.css';
import img1 from '../assets/img1.png';
import img2 from '../assets/img2.png';
import img3 from '../assets/img3.png';
import img4 from '../assets/img4.png';
import img5 from '../assets/img5.png';





export default function Projects() {
  const projectsData = [
    {
      id: 1,
      title: 'COFFEE CART – WEB APPLICATION TESTING',
      qaRole: 'Manual Testing',
      description: ' Designed and executed 100+ manual test cases covering Homepage, Menu, Cart, Popup, and Payment modules. Performed functional, UI, validation, usability, positive, and negative testing. Identified and documented defects with severity, priority, expected & actual results.',
      tags: ['Test Senario creation', 'Test Cases Design', 'Defect Reporting', 'Boundary Value', 'Usability Testing', 'UI Testing'],
      image: img1,
      demoUrl: 'https://coffee-cart.app/',
      // githubUrl: 'https://github.com/Aswajith2255/fashionstyle'
    },
    {
      id: 2,
      title: 'COFFEE CART – WEB APPLICATION TESTING',
      qaRole: 'Automation Testing',
      description: ' Automated product selection, cart operations, quantity changes, product deletion, and checkout using Java, Selenium WebDriver, TestNG, Page Object Model (POM) and Implemented reusable web element locators using PageFactory and @FindBy annotations.Validated cart items details, quantity updates, and price calculations. ',
      tags: ['Selenium Webdriver', 'Java', 'TestNg', 'POM', 'Maven', 'PageFactory'],
      image: img2,
      demoUrl: 'https://coffee-cart.app/',
    },
    {
      id: 3,
      title: 'SWAG LAB – WEB APPLICATION TESTING',
      qaRole: 'Automation Testing',
      description: ' Automated product selection, cart operations, quantity changes, product deletion, and checkout using Java, Selenium WebDriver, TestNG, Page Object Model (POM) and Implemented reusable web element locators using PageFactory and @FindBy annotations.Validated cart items details, quantity updates, and price calculations. ',
      tags: ['Selenium Webdriver', 'Java', 'TestNg', 'POM', 'Maven', 'PageFactory'],
      image: img3,
      demoUrl: 'https://www.saucedemo.com/inventory.html',
    },
    {
      id: 4,
      title: 'SWEET SHOP  –  WEB APPLICATION TESTING',
      qaRole: 'Automation Testing',
      description: 'Automated login, product selection, basket, and checkout workflows using Selenium WebDriver, Java, TestNG, and PageFactory. Used Xpath locators to identify and interact with web elements during execution. Tested basket operations, including adding products, updating quantities, and removing items. Implemented automated test scripts using TestNG annotations and assertions to validate expected results. Verified product selection and cart functionality, and  identified broken links.  ',
      tags: ['Selenium Webdriver', 'Java', 'TestNg', 'POM', 'Maven', 'PageFactory'],
      image: img4,
      demoUrl: 'https://sweetshop.netlify.app/',
    },
    {
      id: 5,
      title: 'AUTOMATION EXERCISE  –  WEB APPLICATION TESTING',
      qaRole: 'Automation Testing',
      description: 'Automated login, product selection, basket, and checkout workflows using Selenium WebDriver, Java, TestNG, and PageFactory. Used Xpath locators to identify and interact with web elements during execution. Tested basket operations, including adding products, updating quantities, and removing items. Implemented automated test scripts using TestNG annotations and assertions to validate expected results. Verified product selection and cart functionality, and  identified broken links.  ',
      tags: ['Selenium Webdriver', 'Java', 'TestNg', 'POM', 'Maven', 'PageFactory'],
      image: img5,
      demoUrl: 'https://sweetshop.netlify.app/',
    },

  ];

  return (
    <section id="projects" className="projects-section">
      <div className="projects-header">
        <h2 className="section-title">Tested Projects </h2>
        <p className="projects-subtitle">
          Web applications and systems subjected to rigorous manual testing, API audits, cross-browser verification, and test execution suites.
        </p>
      </div>

      <div className="projects-grid">
        {projectsData.map(project => (
          <div className="project-card" key={project.id}>
            <div className="project-image-container">
              <img src={project.image} alt={project.title} className="project-image" />
              <span className="qa-role-badge">{project.qaRole}</span>
            </div>
            <div className="project-content">
              <h3 className="project-title">{project.title}</h3>
              <p className="project-desc">{project.description}</p>
              <div className="project-tags">
                {project.tags.map((tag, i) => (
                  <span className="project-tag" key={i}>
                    #{tag}
                  </span>
                ))}
              </div>
            </div>
            <div className="project-actions">
              {project.demoUrl ? (
                <a href={project.demoUrl} target="_blank" rel="noopener noreferrer" className="btn-project btn-demo">
                  Live Application
                </a>
              ) : (
                <span className="btn-project btn-demo disabled">In QA Testing</span>
              )}
              {/* <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="btn-project btn-github">
                QA Code & Repo
              </a> */}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
