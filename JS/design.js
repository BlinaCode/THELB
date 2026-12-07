/*design studio functionality*/

document.addEventListener("DOMContentLoaded",function(){
     
    const roomType= document.getElementById("roomType");
    const interiorStyle= document.getElementById("interiorStyle");
    const material= document.getElementById("materal");
    const furniture= document.getElementById("furniture");


    const previewRoomName = document.getElementById("previewRoomName");
    const previewStyleName =document.getElementById("previewStyleName");
    const furnitureName= document.getElementById("furnitureName");

    const previewArea= document.getElementById("previewArea");
    const roomPreview= document.getElementById("roomPreview");
    const furniturePreview= document.getElementById("furniturePreview");

    const colourButtons= document.getElementById(".colour-choice");


    //ndryshimi i llojit te dhomes

    roomType.addEventListener("change",function() {

        const selectedRoom = roomType.options[roomType.selectedIndex].text;

        previewRoomName.textContent= selectedRoom;
        roomPreview.alt= selectedRoom + "interior design preview";
    }
});


//ndryshimi i stilit te interierit

interiorStyle.addEventListener("change", function (){

})