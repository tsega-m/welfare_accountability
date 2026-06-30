let programOption = document.querySelector(".program-option");
let eligibilityOption = document.querySelector(".eligibility-option");

//click effect
// programOption.addEventListener("click", function(){
//     programOption.style.backgroundColor = "#075c7b";
//     programOption.style.color = "white";
    
//     // setTimeout(() => {
//     //     console.log("This runs after 2 seconds");
//     //     //redirect to page here
//     // }, 
//     // 2000);
    
// });

function delay(URL)
{
    setTimeout( function(){
        window.location = URL;
    }, 500);
}

eligibilityOption.addEventListener("click", function(){
    eligibilityOption.style.backgroundColor = "#075c7b";
    eligibilityOption.style.color = "white";

    setTimeout(() => {
        console.log("This runs after 2 seconds");
        //redirect to page here
    }, 
    2000);
})

// debug: only want to select one.

//handle routing

function handleRoute(){
    const route = location.hash.slice(2); //location.hash gives url after # symbol and slice removes first char #

    //hide all pages initially
    let sections = document.querySelectorAll(".page"); 
    sections.forEach(section => {
        section.style.display = "none";
    })
    console.log(sections); //debug

    //make the routed page/section visible
    let activePage = document.getElementById(route);
    console.log("Current route:", route); //print in console for debugging purposes
    console.log("active page is:", activePage);
    if (activePage){
        activePage.style.display = "block";
    }

    // for (let i = 0; i < sections.length; i++){
    //     let currSection = sections[i];
    //     let fixedRoute = route.slice(1);
    //     console.log(fixedRoute);
    //     if (route.slice(1) == currSection){
    //         currSection.style.display = "block";
    //     }
    // }
    
}

window.addEventListener("hashchange", handleRoute);
window.addEventListener("load", handleRoute);