type productstatus = 'Avaliable' | 'unaiable'  


type productCard = {
    title : string,
    id : number,
    status : productstatus
}


const productDettels : productCard = {

     title : 'Headset',
     id: 105,
     status : 'Avaliable'

}


function Allproducts(product:productCard) {

    // return ` products : ${product.title}, ID : ${product.id}, status : ${product.status}   `
    
    if (product.status === 'Avaliable') {

        return 'product is Available'
        
    }else {
        return 'product is unavailable'
    }



}


console.log(Allproducts(productDettels))



// function with optional parametar     



  function FunProducts(product:string , price ?: number) {

     if (price !== undefined) {

        return `products : ${product}, prices ${price}$`
        
     } else {
       return `products: ${product} price not provied`
     }
    
  }


// deficuault parameter kuno parameter value
//  jokhn agha thake set kra thake takhe 
//  defacult parameter bola



function defacult(name:string, age: number = 24) : string {

    return ` my name is ${name} , age : ${age} `
    
}

console.log(defacult('niloy'))

console.log(defacult('niloy',25))




// Arrow function   



const Arrow = (A:number,B :number):number=>{

     return A * B ;

}

 console.log(Arrow(10,50))


 const add = (a: number, b: number): number => {
    return a + b;
};

console.log(add(40,10))



//   console.log(FunProducts('headset',23))

//   console.log(FunProducts('Laptop'))



// Array of Objects + TypeScript Function 



  type product = {
    title : string,
    id : number,
    price : number
  }

  const Products : product [] = [
    { id: 1, title: "Headset", price: 1500 },
    { id: 2, title: "Laptop", price: 50000 },
    { id: 3, title: "Keyboard", price: 2000 }

  ]


  function productscard(productall:product[]) : string{

   return productall.map((item) => {
        return `ID: ${item.id}, Title: ${item.title}, Price: ${item.price}`;
    }).join("\n");
    
  }

  console.log(productscard(Products))