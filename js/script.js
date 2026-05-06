const categoryList = [
  {
    title: "Пестициды",
    img: "pesticides.svg",
    imgActive: "pesticides-active.svg",
    id: "pesticides",
    bg: [
      {
        r: 30,
        fn: "linear",
        duration: 8000,
        path: "M18.0694 30.1457C-64.0941 76.5466 167.502 58.7783 187.062 38.9959C229.831 -4.26132 100.233 -16.2551 18.0694 30.1457Z",
      },
      {
        r: 60,
        fn: "ease-in-out",
        duration: 12000,
        path: "M35.1648 177.502C84.9177 257.68 57.6045 27.0144 37.0316 8.2885C-7.95426 -32.6586 -14.5881 97.3239 35.1648 177.502Z",
      },
      {
        r: 40,
        fn: "ease-out",
        duration: 9000,
        path: "M90.6526 0.500248C35.1948 0.31168 -55.0654 96.818 46.5822 69.1389C148.23 41.4597 179.708 2.42535 90.6526 0.500248Z",
      },
      {
        r: 10,
        fn: "ease-out",
        duration: 14000,
        path: "M105.891 92.5272C79.0668 50.845 -57.4451 15.6559 28.604 1.46917C114.653 -12.7175 132.716 134.209 105.891 92.5272Z",
      },
    ],
  },
  {
    title: "Культуры",
    img: "plants.svg",
    imgActive: "plants-active.svg",
    id: "pesticides",
    bg: [
      {
        r: 40,
        fn: "linear",
        duration: 8000,
        path: "M18.0694 30.1457C-64.0941 76.5466 167.502 58.7783 187.062 38.9959C229.831 -4.26132 100.233 -16.2551 18.0694 30.1457Z",
      },
      {
        r: 70,
        fn: "ease-in-out",
        duration: 15000,
        path: "M35.1648 177.502C84.9177 257.68 57.6045 27.0144 37.0316 8.2885C-7.95426 -32.6586 -14.5881 97.3239 35.1648 177.502Z",
      },
      {
        r: 20,
        fn: "ease-out",
        duration: 11000,
        path: "M90.6526 0.500248C35.1948 0.31168 -55.0654 96.818 46.5822 69.1389C148.23 41.4597 179.708 2.42535 90.6526 0.500248Z",
      },
      {
        r: 50,
        fn: "ease-out",
        duration: 11000,
        path: "M105.891 92.5272C79.0668 50.845 -57.4451 15.6559 28.604 1.46917C114.653 -12.7175 132.716 134.209 105.891 92.5272Z",
      },
    ],
  },
  {
    title: "Вредители",
    img: "pests.svg",
    imgActive: "pests-active.svg",
    id: "pesticides",
    bg: [
      {
        r: 50,
        fn: "linear",
        duration: 10000,
        path: "M18.0694 30.1457C-64.0941 76.5466 167.502 58.7783 187.062 38.9959C229.831 -4.26132 100.233 -16.2551 18.0694 30.1457Z",
      },
      {
        r: 20,
        fn: "ease-in-out",
        duration: 15000,
        path: "M35.1648 177.502C84.9177 257.68 57.6045 27.0144 37.0316 8.2885C-7.95426 -32.6586 -14.5881 97.3239 35.1648 177.502Z",
      },
      {
        r: 30,
        fn: "ease-out",
        duration: 8000,
        path: "M90.6526 0.500248C35.1948 0.31168 -55.0654 96.818 46.5822 69.1389C148.23 41.4597 179.708 2.42535 90.6526 0.500248Z",
      },
      {
        r: 70,
        fn: "ease-out",
        duration: 12000,
        path: "M105.891 92.5272C79.0668 50.845 -57.4451 15.6559 28.604 1.46917C114.653 -12.7175 132.716 134.209 105.891 92.5272Z",
      },
    ],
  },
  {
    title: "Действующие вещества",
    img: "chemistry.svg",
    imgActive: "chemistry-active.svg",
    id: "pesticides",
    bg: [
      {
        r: 60,
        fn: "linear",
        duration: 8000,
        path: "M18.0694 30.1457C-64.0941 76.5466 167.502 58.7783 187.062 38.9959C229.831 -4.26132 100.233 -16.2551 18.0694 30.1457Z",
      },
      {
        r: 70,
        fn: "ease-in-out",
        duration: 12000,
        path: "M35.1648 177.502C84.9177 257.68 57.6045 27.0144 37.0316 8.2885C-7.95426 -32.6586 -14.5881 97.3239 35.1648 177.502Z",
      },
      {
        r: 35,
        fn: "ease-out",
        duration: 15000,
        path: "M90.6526 0.500248C35.1948 0.31168 -55.0654 96.818 46.5822 69.1389C148.23 41.4597 179.708 2.42535 90.6526 0.500248Z",
      },
      {
        r: 20,
        fn: "ease-out",
        duration: 7000,
        path: "M105.891 92.5272C79.0668 50.845 -57.4451 15.6559 28.604 1.46917C114.653 -12.7175 132.716 134.209 105.891 92.5272Z",
      },
    ],
  },
];
const getNewKey = () => {
  const i = getNewKey._index;
  getNewKey._index++;
  return `${Math.floor(Math.random() * 0x1000000).toString(16)}-${i}`;
};
getNewKey._index = 0;

document.addEventListener("DOMContentLoaded", () => {
  const catList = document.querySelector(".category__list");

  catList.innerHTML = categoryList
    .map((c) => {
      const key = getNewKey();
      return `
    <div class="category-list__card">
      <div class="bg">
        ${c.bg
          ?.map(
            (bg, i) => `<div class="circle-${key}-${i}">
          <style>
            .circle-${key}-${i} {
              background: #FFFFFF4D;
              width: ${bg.r}px;
              height: ${bg.r}px;
              border-radius: 50%;
              position: absolute;
              offset-path: path('${bg.path}');
            }
            .circle-${key}-${i} {
              animation: move ${bg.duration}ms ${bg.fn} infinite;
            }
          </style>
        </div>`,
          )
          .join("")}
      </div>
      <div class="front">
          <div class="front__img__block">
            <img class="front-img front-img__static" src="../assets/${c.img}"/>
            <img class="front-img front-img__active" src="../assets/${c.imgActive}"/>
            <style>

            </style>
          </div>
          <div class="front__text">
            <h3 class="front__title">${c.title}</h3>
          </div>
      </div> 
    </div>`;
    })
    .join("");
});
document.addEventListener("mousemove", parallax);
function parallax(e) {
  this.querySelectorAll(".sheet").forEach((el) => {
    const speed = el.getAttribute("data-speed");
    const x = (window.innerWidth + e.pageX * speed) / 100;
    const y = (window.innerHeight + e.pageY * speed) / 100;

    console.log(x, y);

    el.style.transform = `translateX(${x}px) translateY(${y}px)`;
  });
}
