
console.log("index is connected");

// --------------------------------------SHOW / HIDE LOADER-----------------------------------------
const showLoader = () => {
    document.getElementById("loader").classList.remove("hidden");
    document.getElementById("vocab-container").classList.remove("hidden");
};

const hideLoader = () => {
    document.getElementById("loader").classList.add("hidden");
    document.getElementById("vocab-container").classList.remove("hidden");
};


//--------------------------------------------LOGIN----------------------------------------------
function login(e) {

  e.preventDefault();

  const name = document.getElementById("username").value.trim();
  const pass = document.getElementById("password").value.trim();


  if (!name) return alert("Please enter your name!");
  if (pass !== "123456") return alert("Password must be 123456");


  alert(" Login Successful!");
  document.getElementById("banner").classList.add("hidden");
  document.getElementById("nav").classList.remove("hidden");
  document.getElementById("vocabulary").classList.remove("hidden");
  document.getElementById("faq").classList.remove("hidden");
  loadLevels();
}


function logout() {
  document.getElementById("banner").classList.remove("hidden");
  document.getElementById("nav").classList.add("hidden");
  document.getElementById("vocabulary").classList.add("hidden");
  document.getElementById("faq").classList.add("hidden");
}




//-------------------------------LOAD LEVELS (API-1)--------------------------------------

//API VOCAB
// {
// "status": true,
// "message": "successfully fetched all the levels data",

// "data": // data.data (because of this)
//[
// {
// "id": 101,
// "level_no": 1,
// "lessonName": "Basic Vocabulary"
// },




function loadLevels(){
    fetch("https://openapi.programming-hero.com/api/levels/all")
    .then(res => res.json())
    .then(data => displayLevels(data.data));
}

function displayLevels(levels){
    const levelcontainer = document.getElementById("lesson-buttons");
    levelcontainer.innerHTML = "";

    for(let level of levels) {
        const btn = document.createElement("button");
        btn.innerHTML = `
        <button id = "btn-${level.level_no}" class="btn btn-sm hover:bg-[#422AD5] hover:text-white">
        Lesson ${level.level_no}
        </button>
        `;

        btn.onclick = () => 
            loadWords(level.level_no);
        levelcontainer.appendChild(btn);
    };
}



//---------------------------------------LOADWORDS BY LEVEL (API 2)-----------------------------

//{
// "status": true,
// "message": "successfully fetched all the words data",
// "data": [
// {
// "id": 1,
// "level": 3,
// "word": "Abundant",
// "meaning": null,
// "pronunciation": "অবানডান্ট"
// },

function loadWords(level_no) {
  showLoader();
  fetch(`https://openapi.programming-hero.com/api/level/${level_no}`)
    .then(res => res.json())
    .then(data => {
      highlightActiveButton(level_no);
      displayWords(data.data || []);
    })
    .catch(err => {
      console.error("Error fetching words:", err);
      displayWords([]);
    });
}

function displayWords(words, bydefault = false) {
    const container = document.getElementById("vocab-container");
    container.innerHTML = "";


    if (bydefault) {
        container.innerHTML = `
        <div class="col-span-full text-center bg-gray-100  rounded-lg">
        <h1 class="text-gray-500 pt-20 pb-5 text-sm">
        আপনি এখনো কোন Lesson Select করেন
        </h1>
        <h1 class="font-semibold pb-25 text-3xl">
        একটি Lesson Select করুন।
        </h1>
        </div>
        `;

        hideLoader();
        return;
    }


    if(!words || words.length === 0) {
        container.innerHTML = `
        <div class="col-span-full text-center bg-gray-100  rounded-lg">
        <div class="pl-150 pt-5">
        <img class="h-40 w-40" src= "https://img.icons8.com/?size=100&id=vV9YmzYHyHtu&format=png&color=000000" />
        </div>
        <h1 class="text-gray-500 pt-5 pb-5 text-sm">
        এই Lesson এ এখনো কোন Vocabulary যুক্ত করা হয়নি।
        </h1>
        <h1 class="font-semibold pb-10 text-3xl">
        নেক্সট Lesson এ যান
        </h1>
        </div>
        `;

        hideLoader();
        return;
    }
    


for(let word of words){
    const card  = document.createElement("div");
    card.className = "mb-5";

    card .innerHTML= `
    <div class="card bg-base-100 shadow rounded-xl">
        <div class="card-body">

        <h2 class="text-xl font-bold mb-2">
         ${word.word || "-"}
         </h2>

         <p class="text-sm text-gray-500">
         meaning / pronunciation
         </p> 

         <p class="font-semibold mb-3">
         ${word.meaning || "N/A"} / ${word.pronunciation || "N/A"}
         </p>
        
         <div class="card-actions flex justify-between mt-3">
         <button class="btn btn-sm btn-outline" title="Play Pronunciation">
         <img class="h-5 w-5" src="https://img.icons8.com/?size=100&id=60709&format=png&color=000000"   alt="play" />
         </button>

         <button onclick="loadWordDetails(${word.id})" class="btn btn-sm btn-outline" title="Details">
         <img class="h-5 w-5" src="https://img.icons8.com/?size=100&id=59719&format=png&color=000000" alt="details"/>
         </button>
         
         </div>

        </div>
    </div>

    `;
    container.appendChild(card);

};

hideLoader();

}



window.addEventListener("DOMContentLoaded", () => {
    loadLevels();
    displayWords([], true);
});



//------------------------------------------------------ACTIVE BUTTON-----------------------------------------



function highlightActiveButton(level_no) {
  document.querySelectorAll("#lesson-buttons .btn").forEach(btn => btn.classList.remove("active"));
  document.getElementById(`btn-${level_no}`).classList.add("active");
}






//-------------------------------------------------------WORD DETAILS ----------------------------------------

//{
// "status": true,
// "message": "successfully fetched a word details",
// "data": {
// "word": "Eager",
// "meaning": "আগ্রহী",
// "pronunciation": "ইগার",
// "level": 1,
// "sentence": "The kids were eager to open their gifts.",
// "points": 1,
// "partsOfSpeech": "adjective",
// "synonyms": [
// "enthusiastic",
// "excited",
// "keen"
// ],
// "id": 5
// }
// }


function loadWordDetails(level_no) {
    fetch(`https://openapi.programming-hero.com/api/word/${level_no}`)
    .then(res => res.json())
    .then(data => showWordModal(data.data));
}



function showWordModal(word) {

    const modal = document.getElementById("wordModal");
    const container = document.getElementById("word-details");

    container.innerHTML = "";

    container.innerHTML =`
        <div class=" bg-gray-200 card p-10 shadow rounded-xl">

        
        <h2 class="text-2xl font-bold mb-2">
         ${word.word}/${word.pronunciation}
         </h2>

         <p class="font-bold text-xl text-black">
         meaning
         </p> 
         <p class="font-semibold mb-3">
         ${word.meaning}
         </p>

         <p class="font-bold text-xl text-black">
         Example
         </p>
         <p class="font-semibold mb-3">
         ${word.sentence}
         </p>

         <p class="font-bold text-xl text-black">
         সমার্থক শব্দগুলো
         </p>
        
         <div class="card-actions flex justify-between mt-3">
         <button class="btn btn-soft btn-info">
         ${word.synonyms}
         </button>
         </div>

        

    </div>
    `;


    modal.showModal();
}
