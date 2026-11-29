//  variable ar shata data type nirdaron

import Declaration_ from "postcss/lib/declaration";

  const username : string = 'Niloy Ahmed'
  const Usercontect : number = 43;
  const userdata : boolean = true;
    

//   step 2 array ar bitor koto ti data thakva nirdaron kora 

const skills : string [] = ['html','css' ,'js','React','typescript','nextJs']

let Dataskill : number[] = [5,6,9,34,4,5]


// step 3 object ar protiti type nirdaron


type MySkills = {

   name : string,
   numbers : number,
   bollens : boolean,

}

const yourSKills : MySkills = {
    name: "Nadim",
    numbers: 14,
    bollens: false
}

//  step  4 kuno property thaka baddotomuluk nh 


type user ={
    name : string,
    num : number,
    optional?:string,
}


const mainuser : user = {
    name: "",
    num: 67
}


// Union Type step 5 variable a akadik type use krta parba UNION TYpe


  let OUrWish:string | number 

  OUrWish = 'hello'
  OUrWish = 98



//   Step 6 Literal Type nirdisto value chara onno kuno value dauya jabe nh 


    type Bangladesh = 'Football' | 'Cricket' | 'Bat-mainton'


     const Country : Bangladesh = 'Bat-mainton'


    //  Object With Litereal Type   


    type yourchoice = 'FootBall' | 'Cricket'


     type OurCHoice = {

      Village : string
      Town : boolean,
      City : number
      AllChoice : yourchoice,

     }

     const ALlEtc : OurCHoice = {
         Village: "Mymensingh",
         Town: false,
         City: 20,
         AllChoice: "Cricket"
     }


    //  Step 8 INtersection type   


    type Personalinfo = {

        Name : string,
        age : number
    }

    type Devoloper = {
        StockName : string[],
        EXperience : number [],
    }


    type FullStackDevoloper = Personalinfo & Devoloper;


    const ProfetionalMan : FullStackDevoloper = {
        Name: "Niloy Ahmed",
        age: 25,
        StockName: ["React", "Node.js", "TypeScript"],
        EXperience: [2, 3, 4]
    }


    // Step 9 interface and object ar  stucture use krta interface babohar kra hoi     


       interface username {
        name : string
        age : number
       }

       const bio : username = {
        name : 'niloy',
        age : 24
       }


    //    Step 10 ak  Declaration margin ak e nam
    //    ar akadik interface toioyri krla typescript ogulu akshata kra 

     interface Rafsan {
        age : number
        city : string
     }

     interface Rafsan {
        Favorite : string,
        tshart : string
     }


     const childeren : Rafsan = {
         age : 6, 
         city : 'dhaka',
         Favorite : 'chicken',
         tshart : 'nike'
     }

