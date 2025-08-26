// function to get id

function getElement(id) {
    const element = document.getElementById(id);
    return element;
}

// delegatino technique

getElement('product-box').addEventListener('click', function(e){
    if(e.target.className.includes('card-btn')){
        const button = e.target

        // const productImg = button.parentNode.parentNode.children[0].children
        // console.log(productImg)
        const productTitle = button.parentNode.parentNode.children[0].innerText

        const productPrice = button.parentNode.parentNode.children[2].children[0].innerText
        // console.log(productPrice)
        const totalPrice = getElement('total-price').innerText;
        const currentPrice = Number(productPrice) + Number(totalPrice);
        getElement('total-price').innerText = currentPrice;

        // access parent div
        const cardContainer = getElement('cart-container');
        // create new div
        const newCard = document.createElement('div');
        newCard.innerHTML = `
        <div class="flex justify-between p-4 bg-gray-200 rounded-md">
                                <img class="w-10" src="./assets/kitchen-1.png" alt="">
                                <div>
                                    <h2 class="font-bold">${productTitle}</h2>
                                    <h2 class="font-bold">${productPrice}</h2>
                                </div>
                            </div>
        `
        cardContainer.appendChild(newCard);

        //quantity
        const quantity = getElement('total-quantity').innerText;
        
        const totalQuantity = Number(quantity) +1;
        getElement('total-quantity').innerText = totalQuantity;
    }
})

// btn clear
getElement('btn-clear').addEventListener('click', function(){
    const cardContainer = getElement('cart-container');
    cardContainer.innerHTML = "";
    getElement('total-price').innerText = 0;
    getElement('total-quantity').innerText = 0;
})


// reverse technique

// var buttons = document.getElementsByClassName('card-btn');
// // console.log(l)
// for (var button of buttons) {
//     button.addEventListener('click', function () {
//         // const productImg = button.parentNode.parentNode.children[0].children
//         // console.log(productImg)
//         const productTitle = button.parentNode.parentNode.children[0].innerText

//         const productPrice = button.parentNode.parentNode.children[2].children[0].innerText
//         // console.log(productPrice)
//         const totalPrice = getElement('total-price').innerText;
//         const currentPrice = Number(productPrice) + Number(totalPrice);
//         getElement('total-price').innerText = currentPrice;

//         // access parent div
//         const cardContainer = getElement('cart-container');
//         // create new div
//         const newCard = document.createElement('div');
//         newCard.innerHTML = `
//         <div class="flex justify-between p-4 bg-gray-200 rounded-md">
//                                 <img class="w-10" src="./assets/kitchen-1.png" alt="">
//                                 <div>
//                                     <h2 class="font-bold">${productTitle}</h2>
//                                     <h2 class="font-bold">${productPrice}</h2>
//                                 </div>
//                             </div>
//         `
//         cardContainer.appendChild(newCard);

//         //quantity
//         const quantity = getElement('total-quantity').innerText;
        
//         const totalQuantity = Number(quantity) +1;
//         getElement('total-quantity').innerText = totalQuantity;
//     })
// }


// // btn clear
// getElement('btn-clear').addEventListener('click', function(){
//     const cardContainer = getElement('cart-container');
//     cardContainer.innerHTML = "";
//     getElement('total-price').innerText = 0;
//     getElement('total-quantity').innerText = 0;
// })




// // traditional way
// document.getElementById('btn1').addEventListener('click', function () {
//     const title = getElement('title').innerText;
//     const price = getElement('price').innerText;
//     // console.log(title, price)
//     const totalPrice = getElement('total-price').innerText
//     const currentTotal = Number(price) + Number(totalPrice);
//     getElement("total-price").innerText = currentTotal.toFixed(2);

//     // console.log(currentTotal)

//     // create new card
//     // call parent node
//     const cartContainer = getElement('cart-container');
//     // create new div
//     const newCart = document.createElement("div");
//     newCart.innerHTML = `
//     <div class="flex justify-between p-4 bg-gray-200 rounded-md">
//                                 <img class="w-10" src="./assets/kitchen-1.png" alt="">
//                                 <div>
//                                     <h2 class="font-bold">${title}</h2>
//                                     <h2 class="font-bold">${price}</h2>
//                                 </div>
//                             </div>
//     `
// //     cartContainer.appendChild(newCart)
// // })

