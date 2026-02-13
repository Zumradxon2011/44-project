let API = 'https://dummyjson.com/products'
let card_wrapper = document.querySelector('.card_wrapper')

let getStarColor = (rating) => {
  let stars = ""
  let fullStars = Math.floor(rating) 

  for (let i = 1; i <= 5; i++) {
    stars += `
      <svg 
        class="w-5 h-5 ${i <= fullStars ? "text-yellow-400" : "text-gray-300"}"
        xmlns="http://www.w3.org/2000/svg"
        fill="currentColor"
        viewBox="0 0 24 24">
        <path d="M13.849 4.22c-.684-1.626-3.014-1.626-3.698 0L8.397 8.387l-4.552.361c-1.775.14-2.495 2.331-1.142 3.477l3.468 2.937-1.06 4.392c-.413 1.713 1.472 3.067 2.992 2.149L12 19.35l3.897 2.354c1.52.918 3.405-.436 2.992-2.15l-1.06-4.39 3.468-2.938c1.353-1.146.633-3.336-1.142-3.477l-4.552-.36-1.754-4.17Z"/>
      </svg>
    `
  }

  return stars
}

const GetProducts = () => {
  fetch(API)
    .then(res => res.json())
    .then(data => {

      data.products.forEach((products) => {

        let box_card = document.createElement('div')

        box_card.innerHTML = `
          <div class="w-full max-w-sm bg-neutral-primary-soft p-6 border border-default rounded-base shadow-xs">
            
            <a href="#">
              <img
                class="rounded-base mb-6"
                src="${products.thumbnail}"
                alt="product image"
              />
            </a>

            <div>
              <div class="flex items-center space-x-3 mb-6">
                
                <div class="flex items-center space-x-1">
                  ${getStarColor(products.rating)}
                </div>

                <span
                  class="bg-brand-softer border border-brand-subtle text-fg-brand-strong text-xs font-medium px-1.5 py-0.5 rounded-sm">
                  ${products.rating}
                </span>

              </div>

              <a href="#">
                <h5 class="text-xl text-heading font-semibold tracking-tight">
                  ${products.title}
                </h5>
              </a>

              <div class="flex items-center justify-between mt-6">
                
                <span class="text-3xl font-extrabold text-green-800">
                  $${products.price}
                </span>

                <button
                  type="button"  onclick="CheckIDAndSaveStorage(${products.id})"
                  class="inline-flex items-center text-white bg-blue-700 rounded-xl hover:bg-blue-400 border border-transparent font-medium text-sm px-3 py-2">
                  
                  <svg
                    class="w-4 h-4 me-1.5"
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24">
                    <path
                      stroke="currentColor"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      stroke-width="2"
                      d="M5 4h1.5L9 16m0 0h8m-8 0a2 2 0 1 0 0 4 2 2 0 0 0 0-4Zm8 0a2 2 0 1 0 0 4 2 2 0 0 0 0-4Zm-8.5-3h9.25L19 7H7.312"/>
                  </svg>

                  View Detail
                </button>

              </div>
            </div>
          </div>
        `

        card_wrapper.appendChild(box_card)
      })

    })
}

GetProducts()
const CheckIDAndSaveStorage = (id)=>{
console.log('Tanlandi',id);
localStorage.setItem('selectedProductId', id)
window.location.href = "./productDetail.html"
}