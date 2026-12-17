
let carsbox = document.getElementById("carsbox");

let cars = [
    {
        id: 1,
        img: "https://images.unsplash.com/photo-1555215695-3004980ad54e?w=600",
        name: "BMW",
        color: "#ffffff",
        price: 256000
    },
    {
        id: 2,
        img: "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=600",
        name: "MERCEDES",
        color: "#bdbdbd",
        price: 330000
    },
    {
        id: 3,
        img: "https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=600",
        name: "LAMBORGHINI",
        color: "#ffffff",
        price: 150000
    }
];

cars.forEach((car) => {

    let box = document.createElement("div");

    box.className = "p-[20px] border rounded-[12px] w-[300px] bg-white shadow-sm";

    box.innerHTML = `
        <img class="h-[200px] w-full object-cover rounded-[8px]"
        src="${car.img}" alt="">

        <h2 class="text-xl font-bold mt-3">${car.id}. ${car.name}</h2>

        <div class="flex items-center gap-3 mt-3">
            <p>Rangi:</p>
            <div style="width:35px; height:20px; background-color:${car.color}; border:1px solid #ccc; border-radius:5px;"></div>
        </div>

        <p class="mt-3">Narxi: <b>${car.price}$</b></p>

        <button class="like bg-[#26344A] text-white w-full p-2 rounded-lg mt-4">
            🤍 Yoqtirish
        </button>
    `;

    carsbox.appendChild(box);

    let like = box.querySelector(".like");

    like.onclick = () => {
        if (like.textContent.includes("🤍")) {
            like.textContent = "❤️ Yoqtirildi";
        } else {
            like.textContent = "🤍 Yoqtirish";
        }
    };

});
