const aboutBtn = document.querySelector("#about-btn")
const skillsBtn = document.querySelector("#skills-btn")
const projectsBtn = document.querySelector("#projects-btn")
const socialsBtn = document.querySelector("#socials-btn")
const detailsSection = document.querySelector(".details")

const about = `
<h2>About</h2>
<p>I'm an aspiring Computer Science student with a strong foundation in Java, 
hands-on experience building web applications, and a proactive approach to 
learning. I'm interested in developing practical software projects and 
strengthening my skills in software development.</p>

<h3>Education</h3>
    <ul>
        <li><strong>B.Tech in Computer Science and Engineering</strong><br>National Institute of Technology, Patna (2026 - 30)</li>
        <li><strong>Class XII (ISC): 96.75%</strong><br>CISCE, Mount Assisi School, Bhagalpur (2025)</li>
        <li><strong>Class X (ICSE): 96.20%</strong><br>CISCE, Mount Assisi School, Bhagalpur (2023)</li>
    </ul>
`
const skills = `
<h2>Skills</h2>
    <ul>
        <li><strong>Programming Languages: </strong> Java, JavaScript, Python</li>
        <li><strong>Tools and Platforms: </strong>Git, GitHub, Linux</li>
        <li><strong>Soft Skills: </strong>Problem solving, Adaptability</li>
        <li><strong>Languages </strong>English, Hindi</li>
    </ul>
`
const projects = `
<h2>Projects</h2>
    <div class="cards">
        <div class="card">
            <h3>Weather app</h3>
            <p>Live weather using the OpenWeather API.</p>
        </div>

        <div class="card">
            <h3>This portfolio</h3>
            <p>A tabbed single-page site.</p>
        </div>
    </div>
`
const socials = `
<h2>Contact</h2>
    <div class="cards">
        <div class="card">
            <h3>E-Mail</h3>
            <p><a href="mailto:jeet.findme@gmail.com">jeet.findme@gmail.com</a></p>
        </div>
        <div class="card">
            <h3>GitHub</h3>
            <p><a href="https://github.com/jeetme">jeetme</a></p>
        </div>
    </div>
<br>
<h2>Coding Platforms</h2>
    <div class = "cards">
        <div class="card">
            <h3>LeetCode</h3>
            <p><a href="https://leetcode.com/u/jeetme">jeetme</a></p>
        </div>
        <div class="card">
            <h3>CodeWars</h3>
            <p><a href="https://codewars.com/users/jeetme">jeetme</a></p>
        </div>
        <div class="card">
            <h3>CodeForces</h3>
            <p><a href="https://codeforces.com/profile/jeetme">jeetme</a></p>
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