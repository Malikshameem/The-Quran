const surahSection = document.querySelector("#surahSection");
const readingSection = document.querySelector("#readingSection");
const ayahContainer = document.querySelector("#ayahContainer");
const surahTitle = document.querySelector("#surahTitle");
const backBtn = document.querySelector("#backBtn");
const loader = document.querySelector("#loader");

const searchInput = document.querySelector("#searchInput");
const themeToggle = document.querySelector("#themeToggle");

const hamburger = document.querySelector("#hamburger");
const navMenu = document.querySelector("#navMenu");


const URL = "https://api.alquran.cloud/v1/quran/"
let surahs =[];

async function fetchQuran(){

const arabicRes = await fetch(URL + "quran-uthmani");
const arabicData = await arabicRes.json();

// Fetch English
const englishRes = await fetch(URL + "en.asad");
const englishData = await englishRes.json();


const arabicSurahs = arabicData.data.surahs;
const englishSurahs = englishData.data.surahs;
// console.log(englishSurahs)


  const mergedSurahs = arabicSurahs.map((arabicSurah) => {
  const matchingEngSurah = englishSurahs.find(eng => eng.number === arabicSurah.number);
    return {
        ...arabicSurah,
        ayahs: arabicSurah.ayahs.map((ayah) => {
    const matchingAyah = matchingEngSurah.ayahs.find(eAyah => eAyah.numberInSurah === ayah.numberInSurah);
            return {
                arabic: ayah.text,
                english: matchingAyah.text
            };
        })
    };
  });
       return mergedSurahs;
 }

   function showLoader() {
   loader.classList.remove("hidden");
  }

  function hideLoader() {
   loader.classList.add("hidden");
  }

const surahGrid = document.querySelector("#surahGrid");

   function renderSurahs(){
      surahGrid.innerHTML = "";

     surahs.forEach((surah)=>{
        const card = document.createElement('div')
        card.classList.add('surah-card');

         card.innerHTML = `
                    <div class="surah-number">
                      <span>${surah.number}</span>
                  </div>
               <h3>${surah.englishName}</h3>
               <p>${surah.name}</p>
               <span>Ayahs: ${surah.ayahs.length}</span>
            `;
            surahGrid.append(card)


         card.addEventListener('click',()=>{
            // console.log("surha is clicked",surah.number)
            openSurahs(surah.number)
         })
     });

    }

        searchInput.addEventListener("input", (e) => {
          const Value = e.target.value.toLowerCase().trim();
          const filteredSurahs = surahs.filter(s => s.englishName.toLowerCase().includes(Value));

      FilteredSurahs(filteredSurahs);
  });

       function FilteredSurahs(filteredList){
           surahGrid.innerHTML = "";
           filteredList.forEach((surah) => {
            const card = document.createElement("div");
            card.classList.add("surah-card");

        card.innerHTML = `
          <h3>${surah.number}. ${surah.name}</h3>
          <p>${surah.englishName}</p>
          <span>Ayahs: ${surah.ayahs.length}</span>
        `;

      card.addEventListener("click", () => {
         openSurahs(surah.number);
      });

      surahGrid.append(card);
   });

}

   function openSurahs(surahNumber){
     let ReadingSurah = surahs.find(s=> s.number === surahNumber )
    //    console.log(ReadingSurah)
      surahSection.classList.add("hidden");
      readingSection.classList.remove('hidden')

    const Ayahs = ReadingSurah.ayahs;
    // console.log(Ayahs)

   surahTitle.textContent = `${ReadingSurah.englishName} - (${ReadingSurah.name})`;

     const ayahHTML = Ayahs.map((ayah) => `
      <div class="ayah">
       <div class = "arabic">${ayah.arabic}</div>
       <div class = "english">${ayah.english}</div>
    </div> 
    `).join("");

     backBtn.addEventListener("click", () => {
        // console.log("Button is clicked ")
    readingSection.classList.add("hidden");
    surahSection.classList.remove("hidden");
});

   ayahContainer.innerHTML = ayahHTML;
 }

  themeToggle.addEventListener("click", () => {
     document.body.classList.toggle("light-mode");

   if(document.body.classList.contains("light-mode")){
      themeToggle.textContent = "☀️";
   } else {
      themeToggle.textContent = "🌙";
   }

});

 hamburger.addEventListener("click", () => {
   navMenu.classList.toggle("show");

   if(navMenu.classList.contains("show")){
      hamburger.textContent = "✖";
   } else {
      hamburger.textContent = "☰";
   }

});


async function App(){
    showLoader();
    surahs = await fetchQuran();
    renderSurahs();
    hideLoader()
}
App()



