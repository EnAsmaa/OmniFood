"use strict"
try
{

    let home=document.getElementById("home");
    const nav=document.getElementById("nav");

    window.addEventListener('scroll',()=>{
        const homeBottom=home.getBoundingClientRect().bottom;
        if(homeBottom<0)
        {
            nav.style.backgroundColor="#fff";
            nav.classList.add("position-fixed");
            nav.classList.add("shadow");
        }
        else
        {
            nav.style.backgroundColor="#fdf2e9";
            nav.classList.remove("position-fixed");
            nav.classList.remove("shadow");
        }
    })

}
catch(err)
{
    console.log(err);
}