// Showing all lesson lists by default
const loadData = () => {
  fetch("https://openapi.programming-hero.com/api/levels/all")
    .then((res) => res.json())
    .then((data) => showData(data.data));
};

loadData();

const showData = (data) => {
  const lessonContainer = document.getElementById("lessons-container");
  lessonContainer.innerHTML = "";

  data.forEach((element) => {
    const div = document.createElement("div");
    div.innerHTML = `
        <button id="lesson-nmb-${element.level_no}" onClick="fetchWords(${element.level_no})" class="flex btn btn-outline btn-primary all-lessons">
                <i class="fa-solid fa-book-open "></i>
                <p>Lesson - ${element.level_no}</p>
              </button>
    
    `;
    lessonContainer.append(div);
  });
};
// fetching words for all lessons
const fetchWords = (id) => {
  const url = `https://openapi.programming-hero.com/api/level/${id}`;
  fetch(url)
    .then((res) => res.json())
    .then((data) => {
      // removing and adding mark for current selection of lesson
      const allLessons = document.querySelectorAll(".all-lessons");
      allLessons.forEach((lesson) => {
        lesson.classList.remove("btn-custom");
      });
      const lessonId = document.getElementById(`lesson-nmb-${id}`);
      lessonId.classList.add("btn-custom");
      displayCard(data.data);
    });
};
const displayCard = (data) => {
  const showCard = document.getElementById("show-card");
  showCard.innerHTML = "";
  if (data.length === 0) {
    const div = document.createElement("div");
    div.classList.add("col-span-full", "text-center", "lg:pt-24", "lg:pb-16");
    div.innerHTML = `
      <img class="mx-auto" src="./assets/alert-error.png" alt="" srcset="">
      <p class="font-bangla text-[14px]">এই Lesson এ এখনো কোন Vocabulary যুক্ত করা হয়নি।</p>
      <h2 class="font-bangla text-4xl font-[500]">নেক্সট Lesson এ যান</h2>
    `;
    showCard.append(div);
    return;
  }
  data.forEach((info) => {
    const div = document.createElement("div");
    div.innerHTML = `
        <div class="space-y-6 bg-white rounded-xl shadow-sm text-center py-10 px-5">
        <h2 class="text-3xl font-bold">${info.word ? info.word : "Word পাওয়া যায়নি"}</h2>
        <p class="text-xl font-[500]">Meaning /Pronounciation</p>
        <h2 class="font-bangla text-3xl font-semibold">${info.meaning ? info.meaning : "অর্থ পাওয়া যায়নি"} / ${info.pronunciation ? info.pronunciation : "Pronunciation পাওয়া যায়নি"}</h2>
        <div class="flex justify-between">
          <button onClick = "fetchWordInfo(${info.id})" class="btn bg-[#1a91ff10]"><i class="fa-solid fa-circle-info"></i></button>
          <button class="btn bg-[#1a91ff10]"><i class="fa-solid fa-volume-low"></i></button>
        </div>
      </div>
    `;
    showCard.append(div);
  });
};
// end of fetching words

// fetching single word to show in modal
const fetchWordInfo = async (id) => {
  const url = `https://openapi.programming-hero.com/api/word/${id}`;
  const res = await fetch(url);
  const data = await res.json();
  displayWordInfo(data.data);
};
// id
// :
// 5
// level
// :
// 1
// meaning
// :
// "আগ্রহী"
// partsOfSpeech
// :
// "adjective"
// points
// :
// 1
// pronunciation
// :
// "ইগার"
// sentence
// :
// "The kids were eager to open their gifts."
// synonyms
// :
// (3) ['enthusiastic', 'excited', 'keen']
// word
// :
// "Eager"
const displayWordInfo = (data) => {
  const modalInfo = document.getElementById("modal-info");
  modalInfo.innerHTML = `
     <h2 class="text-3xl font-bold">${data.word} (<i class="fa-solid fa-microphone"></i> :${data.pronunciation})</h2>
          <div>
            <p class="text-xl font-bold">Meaning</p>
            <p>${data.meaning}</p>
          </div>
          <div>
            <p class="text-xl font-bold">Example</p>
            <p>${data.sentence}</p>
          </div>
          <div>
            <p class="text-xl font-bold">সমার্থক শব্দ গুলো</p>
            <div class="space-x-2">
              <button class="bg-[#edf7ff] rounded-md px-5 py-2">${data.synonyms[0]}</button>
              <button class="bg-[#edf7ff] rounded-md px-5 py-2">${data.synonyms[1]}</button>
              <button class="bg-[#edf7ff] rounded-md px-5 py-2">${data.synonyms[2]}</button></div>
          </div>
  `;
  wordModal.showModal();
};
