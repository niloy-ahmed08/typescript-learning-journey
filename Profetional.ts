type ProductStaus = 'available'  | "unavailable";


type  productcards = {
  title: string;
  id: number;
  status: ProductStaus;
};

const productDettels :productcards = {
     title: "Laptop",
  id: 101,
  status: "available",
}



function getProductinfo(product:productcards) : string {

    return `product : ${product.title},iD:${product.id},status:${product.status}`
    
}


function checkProductStatus(product:productcards): string {

    if (product.status === 'available') {
        return 'Products is in stock'
        
    }else{
        return'Product is out of stock'
    }
    
}


console.log(checkProductStatus(productDettels))

console.log(getProductinfo(productDettels))

