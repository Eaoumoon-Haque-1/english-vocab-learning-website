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
        <button onClick="fetchWords(${element.level_no})" class="flex btn btn-outline btn-primary">
                <i class="fa-solid fa-book-open"></i>
                <p>Lesson - ${element.level_no}</p>
              </button>
    
    `;
    lessonContainer.append(div);
  });
};

const fetchWords = (id) => {
  const url = `https://openapi.programming-hero.com/api/level/${id}`;
  fetch(url)
    .then((res) => res.json())
    .then((data) => displayCard(data.data));
};
// {id: 5, level: 1, word: 'Eager', meaning: 'আগ্রহী', pronunciation: 'ইগার'}
const displayCard = (data) => {
    console.log(data)
  const showCard = document.getElementById("show-card");
  showCard.innerHTML = "";
  data.forEach((info) => {
    const div = document.createElement("div");
    div.innerHTML = `
        <div class="space-y-6 bg-white rounded-xl shadow-sm text-center py-10 px-5">
        <h2 class="text-3xl font-bold">${info.word}</h2>
        <p class="text-xl font-[500]">Meaning /Pronounciation</p>
        <h2 class="font-bangla text-3xl font-semibold">"${info.meaning} / ${info.pronunciation}"</h2>
        <div class="flex justify-between">
          <button class="btn bg-[#1a91ff10]"><i class="fa-solid fa-circle-info"></i></button>
          <button class="btn bg-[#1a91ff10]"><i class="fa-solid fa-volume-low"></i></button>
        </div>
      </div>
    `;
    showCard.append(div);
  });
};
