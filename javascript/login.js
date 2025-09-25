const alertBtn = document.querySelector('.btn');
const userName = document.querySelector('#username');

alertBtn.addEventListener("click", alertFuction);


function alertFuction(event){
    if (event.target.tagName === "BUTTON"){
        alert(`Welcome back, ${userName}`)
    }
}