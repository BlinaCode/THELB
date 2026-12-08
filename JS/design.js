//design studio functionality

document.addEventListener("DOMContentLoaded",function(){
     //marrja e elementeve nga html
    const roomType= document.getElementById("roomType");
    const interiorStyle= document.getElementById("interiorStyle");
    const material= document.getElementById("material");
    const furniture= document.getElementById("furniture");


    const previewRoomName = document.getElementById("previewRoomName");
    const previewStyleName =document.getElementById("previewStyleName");
    const furnitureName= document.getElementById("furnitureName");

    const previewArea= document.getElementById("previewArea");
    const roomPreview= document.getElementById("roomPreview");
    const furniturePreview= document.getElementById("furniturePreview");

    const colourButtons= document.querySelectorAll(".colour-choice");


    //ndryshimi i llojit te dhomes

    roomType.addEventListener("change",function () {

        const selectedRoom = roomType.options[roomType.selectedIndex].text;

        previewRoomName.textContent= selectedRoom;
        roomPreview.alt= selectedRoom + "interior design preview";
    
});

//ndryshimi i stilit te interierit

interiorStyle.addEventListener("change", function (){
    const selectedStyle =
    interiorStyle.options[interiorStyle.selectedIndex].text;

    previewStyleName.textContent = selectedStyle;

});

//zgjedhja e ngjyres
colourButtons.forEach(function(button){
    button.addEventListener("click",function (){

        colourButtons.forEach(function(item){
            item.classList.remove("selected");
            item.setAttribute("aria-pressed","false");

        });

        button.classList.add("selected");
        button.setAttribute("aria-pressed","true");

        const selectedColour = button.dataset.colour;

        previewArea.style.backgroundColor= selectedColour;
        previewArea.style.borderColor = selectedColour;
    });

    

});

//ndryshimi i materialit
material.addEventListener("change",function(){

    const selectedMaterial =
        material.options[material.selectedIndex].text;

    const previewStatus = document.querySelector(".preview-status");

    previewStatus.textContent = "Material:" + selectedMaterial;

});

//ndryshimi i mobilies
furniture.addEventListener("change",function(){

    const furnitureOptions = {
        sofa : "The Oslo Sofa",
        chair : "Forma Lounge chair",
        table : "Atelier Coffee Table",
        lighting : "Arc Floor Lamp"

    };

    const selectedFurniture = furniture.value;

    furnitureName.textContent = furnitureOptions[selectedFurniture];

    furniturePreview.src = furnitureOptions[selectedFurniture];


});

//ngarkimi i fotografis personale
const roomPhoto =  document.getElementById ("roomPhoto");
const uploadNote = document.querySelector(".upload-note");

roomPhoto.addEventListener("change", function (){
    
    const file = roomPhoto.files[0];

    if(!file){
        return;
    }
    
    if(!file.type.startsWith("image/")){
        uploadNote.textContent = "Please select a valid image.";
        roomPhoto.value = "";
        return;
    }

    const imageURL = URL.createObjectURL(file);

    roomPreview.src = imageURL;
    roomPreview.alt = "Your uploaded room photograph";

    uploadNote.textContent = "Your room photo has been uploaded successfully";



});


});




    


