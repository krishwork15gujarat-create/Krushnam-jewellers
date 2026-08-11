

function searchProduct(){

    var input=document.getElementById("searchInput").value.toUpperCase();

    var products=document.getElementsByClassName("product");

    for(var i=0;i<products.length;i++){

        var title=products[i].getElementsByTagName("h3")[0];

        if(title.innerHTML.toUpperCase().indexOf(input)>-1){

            products[i].style.display="";

        }else{

            products[i].style.display="none";

        }

    }

}
/*==================================
      PRODUCT CATEGORY FILTER
==================================*/

const filterButtons = document.querySelectorAll(".filter-btn");
const products = document.querySelectorAll(".product");

filterButtons.forEach(function(button){

    button.addEventListener("click", function(){

        filterButtons.forEach(function(btn){

            btn.classList.remove("active");

        });

        button.classList.add("active");

        let filter = button.getAttribute("data-filter");

        products.forEach(function(product){

            if(filter === "all"){

                product.style.display = "block";

            }

            else if(product.getAttribute("data-category") === filter){

                product.style.display = "block";

            }

            else{

                product.style.display = "none";

            }

        });

    });

});
/*==================================
      BUY NOW LOGIN CHECK
==================================*/

const buyButtons = document.querySelectorAll(".buy-now");

buyButtons.forEach(function(button){

    button.addEventListener("click", function(e){

        e.preventDefault();

        const isLoggedIn = localStorage.getItem("isLoggedIn");

        if(isLoggedIn === "true"){

            window.location.href = "cart.html";

        }else{

            alert("Please Login or Register first.");

            window.location.href = "login.html";

        }

    });

});
/*==================================
      LOGIN FUNCTION
==================================*/

function loginUser(){

    const email = document.querySelector('input[type="email"]').value;
    const password = document.querySelector('input[type="password"]').value;

    if(email === "" || password === ""){

        alert("Please enter Email and Password.");

        return;

    }

    localStorage.setItem("isLoggedIn","true");

    alert("Login Successful!");

    window.location.href = "products.html";
}
/*==================================
      REMOVE CART ITEM
==================================*/

const removeButtons = document.querySelectorAll(".remove-btn");

removeButtons.forEach(function(button){

    button.addEventListener("click", function(){

        if(confirm("Remove this item from cart?")){

            button.closest("tr").remove();

        }

    });

});
/*==================================
      CHECKOUT (COD)
==================================*/

function checkout(){

    let confirmOrder = confirm(
        "Payment Method: Cash on Delivery (COD)\n\nDo you want to place your order?"
    );

    if(confirmOrder){

        alert(
            "🎉 Order Placed Successfully!\n\nPayment Method: Cash on Delivery\n\nThank you for shopping with Krushnam Jewellers."
        );

        window.location.href = "index.html";

    }

}
/*==================================
      ADD TO CART
==================================*/

function addToCart(name, price, image){

    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    let existing = cart.find(function(item){
        return item.name === name;
    });

    if(existing){

        existing.quantity++;

    }else{

        cart.push({
            name: name,
            price: price,
            image: image,
            quantity: 1
        });

    }

    localStorage.setItem("cart", JSON.stringify(cart));

    alert(name + " added to cart successfully!");

}
/*==================================
      OPEN CART
==================================*/
function openCart(){

    const isLoggedIn = localStorage.getItem("isLoggedIn");

    if(isLoggedIn === "true"){

        window.location.href = "cart.html";

    }else{

        alert("Please Login or Register first.");

        window.location.href = "login.html";

    }

}
function registerUser(){

    localStorage.setItem("isLoggedIn","true");

    alert("Registration Successful!");

    window.location.href = "products.html";

}
/*==================================
      LOAD CART
==================================*/

function loadCart(){

    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    let cartItems = document.getElementById("cartItems");

    if(!cartItems) return;

    cartItems.innerHTML = "";

    let grandTotal = 0;

    cart.forEach(function(item,index){

        let total = item.price * item.quantity;

        grandTotal += total;

        cartItems.innerHTML += `
        <tr>

            <td>${item.name}</td>

            <td>
                <img src="${item.image}" width="80">
            </td>

            <td>₹${item.price.toLocaleString("en-IN")}</td>

            <td>
                <input
                    type="number"
                    min="1"
                    value="${item.quantity}"
                    onchange="updateQuantity(${index},this.value)">
            </td>

            <td>
                ₹${total.toLocaleString("en-IN")}
            </td>

            <td>
                <button
                    class="btn remove-btn"
                    onclick="removeItem(${index})">
                    Remove
                </button>
            </td>

        </tr>
        `;

    });

    document.getElementById("subtotal").innerHTML =
    "₹" + grandTotal.toLocaleString("en-IN");

    document.getElementById("grandTotal").innerHTML =
    "₹" + grandTotal.toLocaleString("en-IN");

}
/*==================================
      UPDATE QUANTITY
==================================*/

function updateQuantity(index,qty){

    let cart = JSON.parse(localStorage.getItem("cart"));

    cart[index].quantity = parseInt(qty);

    localStorage.setItem("cart",JSON.stringify(cart));

    loadCart();

}/*==================================
      REMOVE ITEM
==================================*/

function removeItem(index){

    let cart = JSON.parse(localStorage.getItem("cart"));

    cart.splice(index,1);

    localStorage.setItem("cart",JSON.stringify(cart));

    loadCart();

}loadCart();