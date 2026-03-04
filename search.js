
let plusbtn = document.querySelector("#plusbtn");
let form = document.querySelector("form");
let inputs = document.querySelectorAll("input");

let stack = document.querySelector(".stack");
let upBtn = document.querySelector("#upBtn");
let downBtn = document.querySelector("#downBtn");

    // PLUS BUTTON  CLOSE BUTTON
plusbtn.addEventListener("click", () => {
    document.querySelector("#form-section").style.display = "initial";
    document.querySelector("#card-section").style.display = "none";
})

let closebtn = document.querySelector("#close");
closebtn.addEventListener("click", (detail) => {
    detail.preventDefault();

    document.querySelector("#form-section").style.display = "none";
    document.querySelector("#card-section").style.display = "initial";
})

    // ERROR MSG

let userprofile = document.querySelector(".profile");
let userName = document.querySelector(".username");
let userTown = document.querySelector(".town");
let userPurpose = document.querySelector(".purpose");

form.addEventListener("submit", (dets) => {
    dets.preventDefault();

    let profiletrim = userprofile.value.trim();
    let nametrim = userName.value.trim();
    let towntrim = userTown.value.trim();
    let purposetrim = userPurpose.value.trim();
    let isvalid = true;



    if(profiletrim === ""){
        alert("Please enter an Image Url");
        isvalid = false;
        return;
    }
    if(nametrim === ""){
        isvalid = false;
        alert("Please enter your name");
        return;
    }
    if(towntrim === ""){
        isvalid = false;
        alert("Please enter your home town");
        return;
    }
    if(purposetrim === ""){
        isvalid = false;
        alert("Please enter the purpose");
        return;
    }


     let selected = false;
    let RadioOptions = form.querySelectorAll("input[name='option']");
    
    RadioOptions.forEach(function (opt) {
        if(opt.checked){
            selected = opt.value;
        }
    })

    if(!selected){
        alert('Please select anu one');
        return;
    }



    if(isvalid){
        document.querySelector("#form-section").style.display = "none";
        document.querySelector("#card-section").style.display = "initial";
    }

        // let Tasks = [];

   function saveTolocalStorage(obj){
    if(localStorage.getItem("Tasks") === null){
        let oldData = [];
        oldData.push(obj)
        localStorage.setItem("Tasks", JSON.stringify(oldData));
    }
    else{
       let oldData = localStorage.getItem("Tasks");
       oldData = JSON.parse(oldData);
        oldData.push(obj);
        localStorage.setItem("Tasks", JSON.stringify(oldData));
    }
   }

    saveTolocalStorage({
     userprofile: profiletrim,
     userName: nametrim,
     userTown: towntrim,
     userPurpose: purposetrim,
    selected: selected,
    });

    form.reset();
})
function ShowCards() {
    let alltasks = JSON.parse(localStorage.getItem("Tasks")) || [];


    
    alltasks.forEach(function (tasks) {


// 1️⃣ Main Card Div
const card = document.createElement("div");
card.className = "card-form";

// 2️⃣ Profile Div
const profile = document.createElement("div");
profile.id = "profile";

const img = document.createElement("img");
img.src = tasks.userprofile;
profile.appendChild(img);

// 3️⃣ Name
const name = document.createElement("h3");
name.id = "profile-name";
name.textContent = tasks.userName;

// 4️⃣ Home Town Section
const homeDiv = document.createElement("div");
homeDiv.id = "content";

const homeTitle = document.createElement("h3");
homeTitle.textContent = "Home town";

const homeSpan = document.createElement("span");
homeSpan.id = "town-name";
homeSpan.textContent = tasks.userTown;

homeDiv.appendChild(homeTitle);
homeDiv.appendChild(homeSpan);

// 5️⃣ Purpose Section
const purposeDiv = document.createElement("div");
purposeDiv.id = "content";

const purposeTitle = document.createElement("h3");
purposeTitle.textContent = "Purpose";

const purposeSpan = document.createElement("span");
purposeSpan.id = "purpose-text";
purposeSpan.textContent = tasks.userPurpose;

purposeDiv.appendChild(purposeTitle);
purposeDiv.appendChild(purposeSpan);

// 6️⃣ Button Section
const btnDiv = document.createElement("div");
btnDiv.id = "card-btn";

const callBtn = document.createElement("button");
callBtn.id = "call-btn";
callBtn.textContent = "Call";

const msgBtn = document.createElement("button");
msgBtn.id = "msg-btn";
msgBtn.textContent = "Message";

btnDiv.appendChild(callBtn);
btnDiv.appendChild(msgBtn);

// 🔥 Sab ko main card me add karo
card.appendChild(profile);
card.appendChild(name);
card.appendChild(homeDiv);
card.appendChild(purposeDiv);
card.appendChild(btnDiv);
// container.appendChild(card);
document.querySelector(".stack").appendChild(card);
    })
    
}
ShowCards();

function updateCards() {

    let cards = document.querySelector(".stack .card");
    cards.forEach( function (card, index) {
        card.style.zIndex = 3 - index;
        card.style.transform = `translateY(${index * 10}px) scale(${1 - index * 0.02})`;
        card.style.opacity =  `${1 - index * 0.02}`;

    })

}

upBtn.addEventListener("click", function () {
    let lastChild = stack.lastElementChild;
    if(lastChild){
        stack.insertBefore(lastChild, stack.firstElementChild);
    // update
    updateCards();
    }
});
downBtn.addEventListener("click", function () {
    let firstChild = stack.firstElementChild;
    if(firstChild){
        stack.appendChild(firstChild);
    // update
    updateCards();
    }
});