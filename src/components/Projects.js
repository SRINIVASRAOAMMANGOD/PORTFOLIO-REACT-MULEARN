import React from "react";

const Projects = () => (
  <section id="projects" className="section">
    <div className="container">
      <div className="section-card">
        <h2 style={{ color: "#00ffff" }}>Projects</h2>

        <div className="project-card">
          <h3>HR Management System using Django</h3>
          <p>
            Built a web-based HR Management System using Django to manage employee records efficiently.
            This system includes:
          </p>
          <ul>
            <li>✅ Secure user authentication (login/logout)</li>
            <li>✅ Full CRUD operations for employee data</li>
            <li>✅ Clean, responsive UI</li>
            <li>✅ Django form validation</li>
            <li>✅ Data stored with Django ORM (SQLite)</li>
            <li>✅ Modular architecture (templates, views, models, static)</li>
          </ul>
          <p>
            🔗 <a href="https://github.com/SRINIVASRAOAMMANGOD/HR-Management-Project" target="_blank" rel="noreferrer">GitHub</a>
          </p>
          <p>
            🌐 <a href="https://hr-management-project.onrender.com/" target="_blank" rel="noreferrer">Live Demo</a>
          </p>
        </div>

        <div className="project-card">
          <h3>Tech Fest Management (DBMS Mini project)</h3>
          <p>
            A web-based platform built using Django to manage Tech Fest activities.
            The system allows departments to create events, students to register, organizers to manage,
            and winners to be recorded. It demonstrates DBMS concepts with MySQL integration and CRUD operations.
            This system includes:
          </p>
          <ul>
            <li>✅ Department Management (Add / Edit / Delete Departments)</li>
            <li>✅ Student Management (with Department mapping)</li>
            <li>✅ Venue Management</li>
            <li>✅ Event Management (linked to Department & Venue)</li>
            <li>✅ Student Event Registrations</li>
            <li>✅ Winner Management (store event positions)</li>
            <li>✅ Organizer Assignment to Events</li>
            <li>✅ Admin & Normal User Authentication</li>
          </ul>
          <p>
            🔗 <a href="https://github.com/SRINIVASRAOAMMANGOD/TechFestDeployed.git" target="_blank" rel="noreferrer">GitHub</a>
          </p>
          <p>
            🌐 <a href="https://dbmsdeplaoylive.onrender.com/" target="_blank" rel="noreferrer">Live Demo</a>
          </p>
        </div>
      </div>
    </div>
  </section>
);

export default Projects;
