
export interface IUserType{
    name:string;
    email:string;
    password:string;
    role:string;
}

//   "title": ,
//   "description": "Deep dive into enterprise TS patterns and modular design.",
//   "category": "tech",
//   "date": "2026-12-10T10:00:00.000Z",
//   "location": "Dhaka Tech Hub",
//   "total_seats": 50,
//   "price": 1500.00




export interface IEvents{
    title:string;
    description:string;
    category:"tech"| "music"| "workshop";
    date:Date;
    location:string;
    total_seats:number;
    available_seats:number;
    price:number



   
}