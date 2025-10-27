let page, inputData;
let loadMoreBtn = document.querySelector(".load-more");
const fetchData = async (page, inputData) => {
  try {
    
    const accessKey = "RZEIOVfPhS7vMLkFdd2TSKGFBS4o9_FmcV1Nje3FSjw";
    const API_KEY = `https://api.unsplash.com/search/photos?page=${page}&query=${inputData}&client_id=${accessKey}`;
    const res = await fetch(API_KEY);
    const data = await res.json();

    return data;
  } catch (error) {
        console.log(error);
        
  }
};

const placeImages = (imageSrc = "https://placehold.co/350", description = "Hey, its an image") => {
  //   const imageSrc = `https://placehold.co/350x350`;

  let imageContainer = document.querySelector(".image-container");
  // let imageBox = document.querySelector(".image-box");
  loadMoreBtn.style.display = "block";
  let imageBox = document.createElement("div");
  imageBox.classList.add("image-box");
  let p = document.createElement("p");
  let image = document.createElement("img");
  p.textContent = description;
  image.src = imageSrc;

  imageBox.insertAdjacentElement("beforeend", image);
  imageBox.insertAdjacentElement("beforeend", p);
  imageContainer.insertAdjacentElement("beforeend", imageBox);
};

/*placeImages();*/

let searchBtn = document.querySelector(".search-btn");
searchBtn.addEventListener("click", async () => {
  let inputData = document.querySelector(".search-input").value;
  page = 1;
  let data = await fetchData(page, inputData);
  console.log(data.results);
  data.results.forEach((element) => {
    placeImages(element?.urls?.regular, element.alt_description);
  });
  page++;
});


loadMoreBtn.addEventListener("click", async () => {
    let inputData = document.querySelector(".search-input").value;
    
  let data = await fetchData(page, inputData);
  console.log(data.results);
  data.results.forEach((element) => {
    placeImages(element?.urls?.regular, element.alt_description);
  });
  page++;
})
