//console.log("Hello World");
//datatype variablename
//let a:number=20;
//int a=20;
//let a=10;
// let a;
// a=10;
// a="Test"
//a="Test";


//a=10;
//a="Test";
//number,string,boolean, any
//add(int x,int x)
//{


//}

// function add(a:number,b:number):number
// {
//     let result=a+b;
//    // console.log(result);
//     return result ;;


// }
// let result=add(3,4);
// console.log(result);

//let arr=[1,2,3,"Code"];
//let arr:(number|string)[]=[1,2,3,4,"Code"];
// let arr:number[]=[1,2,3,4];
// arr.forEach((item)=>{
//     //let data=10;

//    // console.log(item);

// })

//Tuple Record, Fixed length array
//let employee:[number,string,number]=[1,"Baljeet",100000];
//Enum 
// const small=1;
// const medium=2;
// const large=5;

// let a:number=1;
// if(a==large)
// {

// }

// enum Size{
//     small=20,
//     medium=40,
//     large
// }

// //console.log(Size.large);
// let mysize:Size;
// mysize=Size.large;




//console.log(a);

//optional
//default parameter
// function add(x:number,y:number=0)
// {
//     //narrowing

//     // if(!y)
//     //     y=0;
//     // if(y==undefined)
//     //     y=0;

//     //y=y||0;

//     let result=x+y;
//     console.log(result)
// }

// add(3,4);
// add(2);

//optional Chaining

// type Customer={
//     birthDate:Date|null
// }
// function getCustomer(id:number):Customer|null
// {
//     if(id==0)
//         return null;
//     else if(id==1)
//         return {birthDate:null}
//         else
//     return  {birthDate:new Date()}
// }
// let customer:Customer|null;
// customer=getCustomer(0);
// // if(customer)
// // console.log(customer.birthDate);
// console.log(customer?.birthDate?.getDay());

//Objects
//let obj={name:"Test"};
//obj.city="ABC";

// let obj:{name:string,city:string};
// obj={name:"Test",city:"ABC"};
// let obj:{name:string,city:string,age?:number}={name:"Test",city:"ABC"};
// obj.name="test";
// obj.age=20;

// let emp:{id:number,name:string,city:string}={id:1,name:"ABC",city:"Test"};


// let emp1:{id:number,name:string,city:string}={id:2,name:"ABC",city:"Test"};

// type Employee={
//   readonly  id:number,
//     name:string,
//     city:string
// }

// let emp1:Employee={id:1,name:"Test",city:"ABC"};
// let emp2:Employee={id:2,name:"Test",city:"ABC"};
// //emp1.id=20;
// //emp1.id=20;

//union
// let a:number|string;
// a=10;

// a="Test";


// function price(weight:number|string)
// {
//     if(typeof weight=="string")
//         return parseInt(weight)*10;
//     else
//     return weight*10;
// }
// console.log(price('51Kg1'));

//Intersection

// type Resizable={
//     resize:()=>void;
// }
// type Draggable={
//     drag:()=>void;
// }

// type UI=Resizable&Draggable;

// let button:UI={
//     resize:()=>{},
//     drag:()=>{}

// }

// type Size=10|20;
// let data:Size;
// data=10;

// type metric='cm'|'inch';
// let unit:metric;
// unit='cm';

// function drawPoint(x:number,y:number)
// {
//     console.log(x,y);

// }
// drawPoint(3,4);

// function getDistance(x:number,y:number,x1:number,y1:number)
// {

// }
// function drawPoint(point:{x:number,y:number})
// {

//     console.log(point.x,point.y);

// }
// function getDistance(point1:{x:number,y:number},point2:{x:number,y:number})
// {

// }
// type Point={
//     x:number,
//     y:number
// }
// function drawPoint(point:Point)
// {

// }
// function getDistance(point:Point,point1:Point)
// {

// }
class Point{
    x:number=0;
    y:number=0;
    drawPoint()
    {
        //Caller->Object->this
        console.log(this.x,this.y);
    }
    getDistance(point:Point)
    {
        //1. Caller
        //2. Argument
    }

}
// let point:Point;
// point=new Point();

//let point:Point=new Point();
let point=new Point();

point.drawPoint();
