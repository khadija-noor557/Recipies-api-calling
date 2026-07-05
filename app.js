// Fetch API

// API ---> Application programming interface


const recipes = []

fetch('https://dummyjson.com/recipes')
    .then(response => response.json())
    .then(data => recipes.push(...data.recipes))
    .catch(error => console.error('Error:', error));

console.log(recipes)

function showLoader() {
    let loader = document.querySelector(".loader")
    loader.style.display = "block"
}
function hideLoader() {
    let loader = document.querySelector(".loader")
    loader.style.display = "none"
}

showLoader()

let container = document.querySelector("#main")

setTimeout(() => {
    hideLoader()
    for (let i = 0; i < recipes.length; i++) {
        console.log(recipes[i])
        let recipe = recipes[i]
        container.innerHTML += `<div class="card" style="width: 18rem;">
        
  <img src= " ${recipe.image }" class="card-img-top" alt="...">
  <div class="card-body">
    <h5 class="card-title">${recipe.name}</h5>
    <p class="card-text">${recipe.instructions}</p>
    
  </div>
</div>`

    }
}, 2000)