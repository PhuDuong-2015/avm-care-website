if (localStorage.getItem("users") === null) {
    window.location.href = "dangky.html";
}

else if (localStorage.getItem("isLogin") !== "true") {
    window.location.href = "dangnhap.html";
}

const currentUser = localStorage.getItem("currentUser");

if (currentUser && document.getElementById("welcomeUser")) {
    document.getElementById("welcomeUser").innerHTML = "Xin chào, " + currentUser + "!";
}

function logout() {
    localStorage.setItem("isLogin", "false");
    localStorage.removeItem("currentUser");
    window.location.href = "dangnhap.html";
}

// =========================
// API DEMO SẢN PHẨM
// =========================

let productAPI = {};

fetch("products.json")
    .then(function(response) {
        return response.json();
    })
    .then(function(data) {
        productAPI = data;
        console.log("Đã tải API sản phẩm thành công:", productAPI);
    })
    .catch(function(error) {
        console.log("Lỗi khi tải API:", error);
    });

// =========================
// HIỂN THỊ SẢN PHẨM KHI BẤM CARD
// =========================

function showProduct(groupId) {
    const group = productAPI[groupId];

    if (!group) {
        alert("Không tìm thấy nhóm sản phẩm!");
        return;
    }

    let html = `
        <div class="api-card">
            <h3>${group.title}</h3>
            <p>${group.description}</p>
            <p><b>Chúng tôi có các sản phẩm:</b></p>
    `;

    group.products.forEach(function (product, index) {
        html += `
            <div class="medicine-item">
                <h4>${index + 1}. ${product.name}</h4>
                <p><b>Nhóm:</b> ${product.type}</p>
                <p><b>Công dụng:</b> ${product.use}</p>
                <p><b>Đối tượng sử dụng:</b> ${product.target}</p>
                <p><b>Tình trạng:</b> ${product.status}</p>
            </div>
        `;
    });

    html += `</div>`;

    document.getElementById("apiResult").innerHTML = html;

    document.getElementById("apiBox").scrollIntoView({
        behavior: "smooth"
    });
}

// =========================
// AI SUPPORT ĐƠN GIẢN
// =========================

function askAI() {
    const input = document.getElementById("aiInput").value.toLowerCase();
    const answer = document.getElementById("aiAnswer");

    if (input.trim() === "") {
        answer.innerHTML = `
            <div class="ai-result">
                Vui lòng nhập câu hỏi để AI tư vấn.
            </div>
        `;
        return;
    }

    if (
        input.includes("kháng sinh") ||
        input.includes("ho") ||
        input.includes("khò khè") ||
        input.includes("crd") ||
        input.includes("viêm")
    ) {
        answer.innerHTML = `
            <div class="ai-result">
                AI gợi ý: Bạn có thể tham khảo nhóm <b>Thuốc Kháng Sinh</b>.
                Một số sản phẩm: Florfenicol, Doxycycline, Amoxicillin.
            </div>
        `;
    }

    else if (
        input.includes("chậm lớn") ||
        input.includes("tăng trọng") ||
        input.includes("yếu") ||
        input.includes("sức đề kháng")
    ) {
        answer.innerHTML = `
            <div class="ai-result">
                AI gợi ý: Bạn có thể tham khảo nhóm <b>Vitamin - Khoáng</b>
                hoặc <b>Men Tiêu Hoá</b>.
            </div>
        `;
    }

    else if (
        input.includes("xương") ||
        input.includes("canxi") ||
        input.includes("d3")
    ) {
        answer.innerHTML = `
            <div class="ai-result">
                AI gợi ý: Bạn có thể tham khảo sản phẩm <b>Vitamin D3</b>.
            </div>
        `;
    }

    else if (
        input.includes("tiêu hóa") ||
        input.includes("tiêu hoá") ||
        input.includes("tiêu chảy") ||
        input.includes("đường ruột")
    ) {
        answer.innerHTML = `
            <div class="ai-result">
                AI gợi ý: Bạn có thể tham khảo nhóm <b>Men Tiêu Hoá</b>.
                Một số sản phẩm: Men Tiêu Hoá, Probiotic Plus, Enzyme Digest.
            </div>
        `;
    }

    else if (
        input.includes("tôm") ||
        input.includes("cá") ||
        input.includes("nước") ||
        input.includes("ao")
    ) {
        answer.innerHTML = `
            <div class="ai-result">
                AI gợi ý: Bạn có thể tham khảo nhóm <b>Thuỷ Sản</b>.
                Một số sản phẩm: Water Clean, Mineral Aqua, Aqua Probiotic.
            </div>
        `;
    }

    else {
        answer.innerHTML = `
            <div class="ai-result">
                AI gợi ý: Bạn nên nhập rõ hơn triệu chứng hoặc đối tượng vật nuôi.
                Ví dụ: "gà chậm lớn", "tôm nước ao xấu", "heo tiêu chảy".
            </div>
        `;
    }
}
// =========================
// CRUD SẢN PHẨM
// =========================

function getProducts() {
    return JSON.parse(localStorage.getItem("crudProducts")) || [];
}

function saveProducts(products) {
    localStorage.setItem("crudProducts", JSON.stringify(products));
}

function addProduct() {
    const name = document.getElementById("productName").value.trim();
    const type = document.getElementById("productType").value.trim();
    const use = document.getElementById("productUse").value.trim();

    if (name === "" || type === "" || use === "") {
        alert("Vui lòng nhập đầy đủ thông tin sản phẩm.");
        return;
    }

    const products = getProducts();

    products.push({
        id: Date.now(),
        name: name,
        type: type,
        use: use
    });

    saveProducts(products);

    document.getElementById("productName").value = "";
    document.getElementById("productType").value = "";
    document.getElementById("productUse").value = "";

    showCrudProducts();
}

function showCrudProducts() {
    const products = getProducts();
    const result = document.getElementById("crudResult");

    if (!result) return;

    if (products.length === 0) {
        result.innerHTML = `
            <div class="ai-result">
                Chưa có sản phẩm nào được thêm.
            </div>
        `;
        return;
    }

    let html = "";

    products.forEach(function(product) {
        html += `
            <div class="crud-item">
                <h3>${product.name}</h3>
                <p><b>Nhóm:</b> ${product.type}</p>
                <p><b>Công dụng:</b> ${product.use}</p>

                <button class="delete-btn" onclick="deleteProduct(${product.id})">
                    Xoá sản phẩm
                </button>
            </div>
        `;
    });

    result.innerHTML = html;
}

function deleteProduct(id) {
    let products = getProducts();

    products = products.filter(function(product) {
        return product.id !== id;
    });

    saveProducts(products);
    showCrudProducts();
}

showCrudProducts();