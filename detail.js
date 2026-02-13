let productID = localStorage.getItem('selectedProductId')
let product_container = document.getElementById("product_container")

let API = `https://dummyjson.com/products/${productID}`

fetch(API)
.then(res => res.json())
.then(data => {

product_container.innerHTML = `
  <div>
    <img src="${data.thumbnail}" 
         class="w-full h-106 object-cover rounded-xl mb-4"/>

    <div class="flex gap-3 overflow-x-auto">
      ${data.images.map(img => `
        <img src="${img}" 
             class="w-20 h-20 object-cover rounded-lg border"/>
      `).join("")}
    </div>
  </div>

  <!-- Info -->
  <div class="space-y-4">

    <h1 class="text-3xl font-bold">${data.title}</h1>

    <p class="text-gray-600">${data.description}</p>

    <div class="flex items-center gap-4">
      <span class="text-3xl font-bold text-green-600">$${data.price}</span>
      <span class="text-red-500 font-semibold">-${data.discountPercentage}%</span>
    </div>

    <p class="text-yellow-500 font-semibold">⭐ ${data.rating}</p>

    <div class="grid grid-cols-2 gap-4 text-sm">

      <p><strong>Brand:</strong> ${data.brand}</p>
      <p><strong>Category:</strong> ${data.category}</p>
      <p><strong>Stock:</strong> ${data.stock}</p>
      <p><strong>SKU:</strong> ${data.sku}</p>
      <p><strong>Weight:</strong> ${data.weight}g</p>
      <p><strong>Minimum Order:</strong> ${data.minimumOrderQuantity}</p>

      <p class="col-span-2">
        <strong>Dimensions:</strong>
        ${data.dimensions.width} x 
        ${data.dimensions.height} x 
        ${data.dimensions.depth}
      </p>

      <p class="col-span-2">
        <strong>Warranty:</strong> ${data.warrantyInformation}
      </p>

      <p class="col-span-2">
        <strong>Shipping:</strong> ${data.shippingInformation}
      </p>

      <p class="col-span-2">
        <strong>Return Policy:</strong> ${data.returnPolicy}
      </p>

      <p class="col-span-2">
        <strong>Availability:</strong> 
        <span class="text-blue-600 font-semibold">
          ${data.availabilityStatus}
        </span>
      </p>

      <p class="col-span-2">
        <strong>Tags:</strong> 
        ${data.tags.map(tag => `
          <span class="bg-gray-200 px-2 py-1 rounded-md text-xs mr-2">${tag}</span>
        `).join("")}
      </p>

    </div>

    <!-- Reviews -->
    <div class="mt-6">
      <h2 class="text-xl font-bold mb-3">Reviews</h2>
      ${data.reviews.map(review => `
        <div class="bg-gray-50 p-3 rounded-lg mb-3">
          <p class="font-semibold">${review.reviewerName}</p>
          <p class="text-yellow-500">⭐ ${review.rating}</p>
          <p class="text-gray-600 text-sm">${review.comment}</p>
          <p class="text-xs text-gray-400">${new Date(review.date).toLocaleDateString()}</p>
        </div>
      `).join("")}
    </div>

  </div>
`
})

function goBack(){
  localStorage.removeItem('selectedProductId')
  window.location.href = "./index.html"
}
