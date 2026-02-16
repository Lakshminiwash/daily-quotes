let dailyQuotes = document.querySelector(".box h3")
let authorName = document.querySelector(".box h5")
let btn = document.querySelector(".box button")

async function api() {
  let quote = await fetch("https://api.quotable.io/random");

  try {
    if (quote.ok) {
      let data = await quote.json();
      dailyQuotes.innerHTML = data.content
      authorName.innerHTML = `--${data.author}`
    }
  } catch (error) {
    console.log(error);
  }
}

api();

btn.addEventListener('click',()=>{
    api();
})

