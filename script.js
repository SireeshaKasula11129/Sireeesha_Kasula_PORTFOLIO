var typed = new Typed(".text", {
    strings:["Python Developer","Frontend Developer","Web Developer"],
    typeSpeed:100,
    backSpeed:100,
    loop:true
});

// function shoeHome() {
//     document.getElementById("home").style.display="flex";
//     document.getElementById("about").style.display="none";
//     document.getElementById("skills").style.display="none";
//     document.getElementById("projects").style.display="none";
//     document.getElementById("resume").style.display="none";
//     document.getElementById("contact").style.display="none";
// }

// function ShowAbout() {
//     document.getElementById("home","skills").style.display="none";
//     document.getElementById("about").style.display="block";
//     document.getElementById("skills").style.display="none";
//     document.getElementById("projects").style.display="none";
//     document.getElementById("resume").style.display="none";
//     document.getElementById("contact").style.display="none";
// }

// function ShowSkills() {
//     document.getElementById("home").style.display="none";
//     document.getElementById("about").style.display="none";
//     document.getElementById("skills").style.display="block";
//     document.getElementById("projects").style.display="none";
//     document.getElementById("resume").style.display="none";
//     document.getElementById("contact").style.display="none";
// }

// function ShowProjects() {
//     document.getElementById("home").style.display="none";
//     document.getElementById("about").style.display="none";
//     document.getElementById("skills").style.display="none";
//     document.getElementById("projects").style.display="block";
//     document.getElementById("resume").style.display="none";
//     document.getElementById("contact").style.display="none";
// }

// function ShowResume() {
//     document.getElementById("home").style.display="none";
//     document.getElementById("about").style.display="none";
//     document.getElementById("skills").style.display="none";
//     document.getElementById("projects").style.display="none";
//     document.getElementById("resume").style.display="block";
//     document.getElementById("contact").style.display="none";
// }

// function ShowContact() {
//     document.getElementById("home").style.display="none";
//     document.getElementById("about").style.display="none";
//     document.getElementById("skills").style.display="none";
//     document.getElementById("projects").style.display="none";
//     document.getElementById("resume").style.display="none";
//     document.getElementById("contact").style.display="block";
// }


function showSection(sectionId) {
    const sections = ["home","about", "skills", "projects", "resume", "contact"];
    sectionId.forEach(id => {
        document.getElementById(id).style.display = id === sectionId ? "black" : "none"
     });
}


function filterProjects(category) {
    var projects = document.querySelectorAll(".project-card");

    projects.forEach(project => {
        if (category === "all") {
            project.style.display = "block";
        } 
        else if (project.classList.contains("project-" + category)) {
            project.style.display = "block";
        } 
        else {
            project.style.display = "none";
        }
    });
}