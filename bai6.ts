interface Product {
  
    id: string;
  
  name: string;
  
  price: number;
  
  category: {
  
    id: string;
  
    name: string;
  };

  discount?: number; 
}

let listProduct: Product[] = [
  {
    id: "sdsa",
    name: "Áo sơ mi",
    price: 300000, 
    category: {
      id: "dasa",
      name: "Quần Áo"
    }
  },
  {
    id: "wwww",
    name: "Quần jean jacket",
    price: 500000,
    category: {
      id: "dasa",
      name: "Quần Áo"
    },
    discount: 0.2 
  },
  {
    id: "qqqq",
    name: "iPhone 16 Pro Max",
    price: 13000000,
    category: {
      id: "adasd",
      name: "Điện Thoại"
    }
  }
];
function getFinalPrice(product: Product) : void {
    if(product.discount){
     `${(product.price * ( 1 - product.discount)).toLocaleString()} VND ` ;
    } else {
     product.price ;
    }
}
function printProductInfo(product: Product): void {
  console.log(`ID: ${product.id}`);
  console.log(`Ten san pham: ${product.name}`);
  console.log(`Danh muc: ${product.category.name}`);
  console.log(`Gia goc : ${product.price.toLocaleString()} VND`);

  if (product.discount) {
    console.log(`Giam gia : ${product.discount * 100}%`);
    console.log(`Gia sau giam ${getFinalPrice(product)} VND`);
  } else {
    console.log("Không có giảm giá.");
  }
  console.log("");
}
printProductInfo(listProduct[0]);
