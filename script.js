const aboutBtn = document.querySelector("#about-btn")
const skillsBtn = document.querySelector("#skills-btn")
const projectsBtn = document.querySelector("#projects-btn")
const socialsBtn = document.querySelector("#socials-btn")
const detailsSection = document.querySelector(".details")

const about = "about goes here"
const skills = "{skills here}"
const projects = "{projects here}"
const socials = "{and socials here}"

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