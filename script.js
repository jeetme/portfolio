const aboutBtn = document.querySelector("#about-btn")
const skillsBtn = document.querySelector("#skills-btn")
const projectsBtn = document.querySelector("#projects-btn")
const socialsBtn = document.querySelector("#socials-btn")
const detailsSection = document.querySelector(".details")

const about = `
<h1>About</h1>
<p>I'm an aspiring Computer Science student with a strong foundation in Java, 
hands-on experience building web applications, and a proactive approach to 
learning. I'm interested in developing practical software projects and 
strengthening my skills in software development.</p>

<h2>Education</h2>
    <ul>
        <li><strong>B.Tech in Computer Science and Engineering</strong><br>National Institute of Technology, Patna (2026 - 30)</li>
        <li><strong>Class XII (ISC): 96.75%</strong><br>CISCE, Mount Assisi School, Bhagalpur (2025)</li>
        <li><strong>Class X (ICSE): 96.20%</strong><br>CISCE, Mount Assisi School, Bhagalpur (2023)</li>
    </ul>
`
const skills = `
<h1>Skills</h1>
    <ul>
        <li><strong>Programming Languages: </strong> Java, JavaScript, Python</li>
        <li><strong>Tools and Platforms: </strong>Git, GitHub, Linux</li>
        <li><strong>Soft Skills: </strong>Problem solving, Adaptability</li>
        <li><strong>Languages </strong>English, Hindi</li>
    </ul>
`
const projects = `
<h1>Projects</h1>
    <div class="cards">
        <div class="card">
            <h2><a class="link" href="https://github.com/jeetme/java-brewed" target="_blank">Java brewed</a></h2>
            <p>A fast-paced yet in-depth learning resource for Java.</p>
        </div>
        
        <div class="card">
            <h2><a class="link" href="https://jeetme.github.io/wncc-task-1/" target="_blank">Weather app</a></h2>
            <p>A simple weather app that allows users to check real time weather infomation for different locations.</p>
        </div>
        
        <div class="card">
            <h2><a class="link" href="https://jeetme.github.io/Calculator/" target="_blank">Simple calculator</a></h2>
            <p>Built a responsive web - based calculator using HTML, CSS and JavaScript and deployed the application using GitHub Pages</p>
        </div>

        <div class="card">
            <h2><a class="link" href="https://github.com/jeetme/portfolio/" target="_blank">This portfolio</a></h2>
            <p>A tabbed single-page site.</p>
        </div>
    </div>
`
const socials = `
<h3>Contact</h3>
    <div class="cards">
        <div class="card">
            <h2>E-Mail</h2>
            <p class="social"><a class="link" href="mailto:jeet.findme@gmail.com">jeet.findme@gmail.com</a></p>
        </div>
        <div class="card">
            <h2>GitHub</h2>
            <p = class="social"><a class="link" href="https://github.com/jeetme" target="_blank">jeetme</a></p>
        </div>
    </div>
<br>
<h3>Coding Platforms</h3>
    <div class = "cards">
        <div class="card">
            <h2>LeetCode</h2>
            <p = class="social"><a class="link" href="https://leetcode.com/u/jeetme" target="_blank">jeetme</a></p>
        </div>
        <div class="card">
            <h2>CodeWars</h2>
            <p = class="social"><a class="link" href="https://codewars.com/users/jeetme" target="_blank">jeetme</a></p>
        </div>
        <div class="card">
            <h2>CodeForces</h2>
            <p = class="social"><a class="link" href="https://codeforces.com/profile/jeetme" target="_blank">jeetme</a></p>
        </div>
    </div>
`

aboutBtn.addEventListener("click", event => {
    showAbout()
})

skillsBtn.addEventListener("click", event => {
    showSkills()
})

projectsBtn.addEventListener("click", event => {
    showProjects()
})

socialsBtn.addEventListener("click", event => {
    showSocials()
})

function showAbout() {
    console.log("hello")
    detailsSection.innerHTML = about
}

function showSkills() {
    detailsSection.innerHTML = skills
}

function showProjects() {
    detailsSection.innerHTML = projects
}

function showSocials() {
    detailsSection.innerHTML = socials
}

showAbout()