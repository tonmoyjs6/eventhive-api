

export const availableSeats=(sold:number,new_total_seats:number):number=>{

    if(new_total_seats<sold){

        throw new Error("400 Bad Request.")

    }

    let available_seats =new_total_seats-sold

    return available_seats

}