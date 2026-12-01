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


  // chatGpt challange    



     

    type ProductStatus = "available" | "unavailable";


    type productcardtwo = {

       title : string,
       id : number,
       status : productstatus

    }


    const productdata : productcardtwo  = {
      title: "i phone 17",
      id: 101,
      status: "Avaliable"
    }


    function ProductAIdettels(aiproduct:productcardtwo) : string {

      return ` title : ${aiproduct.title}, ID:${aiproduct.id}, staus:${aiproduct.status} `
      
    }

    console.log(ProductAIdettels(productdata))

    type secstatus = 'available' | 'unavailable' 


    type productdatatwo =   {

      title : string,
      id : number,
      statust : secstatus,
    }

      const productse : productdatatwo[] = [
        {title:'headset',id:105,statust:'available'},
            {title:'MacBook',id:106,statust:'unavailable'},
         {title:'pc',id:107,statust:'available'},
        {title:'laptop',id:108,statust:'available'},
      {title:'MacBook',id:109,statust:'unavailable'},
          {title:'MacBook',id:110,statust:'unavailable'}
      ]



      function chapgptdata(chatgptproduct: productdatatwo[]): string {
        return chatgptproduct.map((itemai) => {
          return `Title: ${itemai.title}`
       }).join("\n");

      }

      function filterdata(productfilter:productdatatwo[]):string {

        return productfilter.map((itemfilter)=>{

          return itemfilter.statust == 'unavailable';

        }).join("\n");
        
      }

            function filterdatas(productfilters:productdatatwo[]):string {

        return productfilters.map((itemfilters)=>{

          return itemfilters.id < 110;

        }).join("\n");
        
      }
        console.log(filterdata(productse))

      console.log(chapgptdata(productse))

      console.log(filterdatas(productse))

