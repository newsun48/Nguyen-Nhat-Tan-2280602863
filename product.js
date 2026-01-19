// Câu 1: Khải báo constructor function Product
function Product(id, name, price, quantity, category, isAvailable) {
  this.id = id;
  this.name = name;
  this.price = price;
  this.quantity = quantity;
  this.category = category;
  this.isAvailable = isAvailable;
}

// Câu 2: Khởi tạo mảng products gồm ít nhất 5 sản phẩm, thuộc tối thiểu 2 danh mục khác nhau
const products = [
  new Product(1, "Laptop", 15000000, 5, "Electronics", true),
  new Product(2, "Mouse", 500000, 15, "Accessories", true),
  new Product(3, "Keyboard", 2000000, 8, "Accessories", true),
  new Product(4, "Monitor", 5000000, 3, "Electronics", true),
  new Product(5, "Headphones", 1000000, 0, "Accessories", false),
  new Product(6, "USB Hub", 300000, 10, "Accessories", true),
  new Product(7, "Webcam", 2000000, 2, "Electronics", true)
];

console.log("=== DANH SÁCH SẢN PHẨM ===");
products.forEach(product => {
  console.log(product);
});

// Câu 3: Tạo mảng mới chỉ chứa name, price của mỗi sản phẩm
console.log("\n=== CÂU 3: Mảng name và price ===");
const productInfo = products.map(product => ({
  name: product.name,
  price: product.price
}));
console.log(productInfo);

// Câu 4: Lọc ra các sản phẩm còn hàng trong kho (quantity > 0)
console.log("\n=== CÂU 4: Sản phẩm còn hàng ===");
const availableProducts = products.filter(product => product.quantity > 0);
console.log(availableProducts);

// Câu 5: Kiểm tra xem có ít nhất một sản phẩm có giá trên 30 hay không
console.log("\n=== CÂU 5: Kiểm tra giá >= 30? ===");
const hasExpensiveProduct = products.some(product => product.price >= 30);
console.log(`Có sản phẩm có giá >= 30: ${hasExpensiveProduct}`);

// Câu 6: Kiểm tra xem tất cả sản phẩm thuộc danh mục "Accessories" có đang được bán (isAvailable = true) hay không
console.log("\n=== CÂU 6: Kiểm tra Accessories có sẵn bán ===");
const accessoriesAvailable = products
  .filter(product => product.category === "Accessories")
  .every(product => product.isAvailable === true);
console.log(`Tất cả sản phẩm Accessories có sẵn bán: ${accessoriesAvailable}`);

// Chi tiết các sản phẩm Accessories
const accessoriesProducts = products.filter(product => product.category === "Accessories");
console.log("Sản phẩm Accessories:");
accessoriesProducts.forEach(product => {
  console.log(`- ${product.name}: isAvailable = ${product.isAvailable}`);
});

// Câu 7: Tính tổng giá trị kho hàng. Giá trị kho = price × quantity
console.log("\n=== CÂU 7: Tính tổng giá trị kho hàng ===");
const totalInventoryValue = products.reduce((sum, product) => {
  return sum + (product.price * product.quantity);
}, 0);
console.log(`Tổng giá trị kho hàng: ${totalInventoryValue.toLocaleString('vi-VN')} VNĐ`);

// Chi tiết giá trị từng sản phẩm
console.log("Chi tiết giá trị từng sản phẩm:");
products.forEach(product => {
  const value = product.price * product.quantity;
  console.log(`- ${product.name}: ${value.toLocaleString('vi-VN')} VNĐ`);
});

// Câu 8: Dùng for...of duyệt mảng products và in ra: Tên sản phẩm - Danh mục - Trạng thái
console.log("\n=== CÂU 8: Duyệt for...of ===");
console.log("Tên sản phẩm - Danh mục - Trạng thái");
for (const product of products) {
  const status = product.isAvailable ? "Có sẵn" : "Hết hàng";
  console.log(`${product.name} - ${product.category} - ${status}`);
}

// Câu 9: Dùng for...in để:
console.log("\n=== CÂU 9: Dùng for...in ===");
console.log("Các thuộc tính và kiểu dữ liệu của sản phẩm đầu tiên:");
const firstProduct = products[0];
for (const key in firstProduct) {
  if (firstProduct.hasOwnProperty(key)) {
    console.log(`- ${key}: ${typeof firstProduct[key]}`);
  }
}

// Câu 10: Lập danh sách tên các sản phẩm đang bán và còn hàng
console.log("\n=== CÂU 10: Danh sách sản phẩm đang bán và còn hàng ===");
const availableAndInStockProducts = products
  .filter(product => product.isAvailable && product.quantity > 0)
  .map(product => product.name)
  .sort();
console.log(availableAndInStockProducts);
