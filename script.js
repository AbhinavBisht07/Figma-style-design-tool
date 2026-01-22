let editorState = {
    elements: [
        {
            id: "elem1",
            type: "rectangle", //or text
            x: 100,
            y: 100,
            width: 120,
            height: 80,
            rotation: 0,
            styles: {
                backgroundColor: "red"
            },
            content: "", //only for text
        }
    ],
    selectedElemId: null,
}













let shapes = document.querySelectorAll(".toolsBottom .shapes .shapeMenu .shape");
let shapeMenu = document.querySelector(".toolsBottom .shapes .shapeMenu");
let shapeSelect = document.querySelector(".toolsBottom .shapes button.shapeSelect");
let shapeSelectImg = document.querySelector(".toolsBottom .shapes .shapeSelect .shapeSelectImg");


let defaultShape = document.querySelector(".toolsBottom .shapes .defaultShape");
let defaultShapeImg = document.querySelector(".toolsBottom .shapes .defaultShape .defaultShapeImg");
let textTool = document.querySelector(".toolsBottom .textTool");
let textToolImg = document.querySelector(".toolsBottom .textTool .textToolImg");

let menuIsOpen = false;


// on page reload rectangle shape visible(not selected) by default:-
let selectedShape = "";
shapes.forEach(s => {
    let tick = s.querySelector(".tick");
    tick.style.visibility = "hidden";
});

// higlighting selected Tool :-
//for defaultShape
defaultShape.addEventListener("click", function () {
    defaultShape.style.backgroundColor = "rgb(13,153,255)";
    // if nothing selected yet, default to rectangle
    if (selectedShape === "") {
        selectedShape = "rectangle";
    }
    if (selectedShape === "rectangle") {
        defaultShapeImg.src = "./figmaIcons/rectWhite.png";
    }
    else if (selectedShape === "ellipse") {
        defaultShapeImg.src = "./figmaIcons/circleWhite.png";
    }
    else {
        defaultShapeImg.src = "./figmaIcons/lineWhite.png";
    }

    // updating tick when defaultShape is clicked
    shapes.forEach(s => {
        let tick = s.querySelector(".tick");
        tick.style.visibility = s.id === selectedShape ? "visible" : "hidden";
    });

    textTool.style.backgroundColor = "rgba(13, 154, 255, 0)";
    textToolImg.src = "./figmaIcons/textBlack.png";
})
//for textTool
textTool.addEventListener("click", function () {
    textTool.style.backgroundColor = "rgb(13,153,255)";
    textToolImg.src = "./figmaIcons/textWhite.png";

    defaultShape.style.backgroundColor = "rgba(13, 154, 255, 0)";
    if (selectedShape === "" || selectedShape === "rectangle") {
        defaultShapeImg.src = "./figmaIcons/rectBlack.png";
    }
    // else if (selectedShape === "rectangle") {
    //     defaultShapeImg.src = "./figmaIcons/rectBlack.png";
    // }
    else if (selectedShape === "ellipse") {
        defaultShapeImg.src = "./figmaIcons/circleBlack.png";
    }
    else {
        defaultShapeImg.src = "./figmaIcons/lineBlack.png";
    }
})

// selecting shape by pressing keys R(rectangle), O(ellips), L(line).
function shapeKey() {
    document.addEventListener("keydown", function (e) {
        //to prevent event from firing i we are typing something inside input or textarea.
        if (e.target.tagName === "INPUT" || e.target.tagName === "TEXTAREA") return;

        let pressedKey = e.key.toUpperCase();
        let shapeType = "";

        if (pressedKey === "R") shapeType = "rectangle"
        else if (pressedKey === "O") shapeType = "ellipse"
        else if (pressedKey === "L") shapeType = "line";
        else return; // for ignoring all other keys

        //updating global state
        selectedShape = shapeType;
        localStorage.setItem("selectedShape", shapeType)

        //updating default shape 
        defaultShape.style.backgroundColor = "rgb(13,153,255)";
        if (shapeType === "rectangle") defaultShapeImg.src = "./figmaIcons/rectWhite.png";
        else if (shapeType === "ellipse") defaultShapeImg.src = "./figmaIcons/circleWhite.png";
        else defaultShapeImg.src = "./figmaIcons/lineWhite.png";

        // updating tick based on selected shape
        shapes.forEach(s => {
            let tick = s.querySelector(".tick");
            tick.style.visibility = s.id === shapeType ? "visible" : "hidden";
        })

        //closing menu if its open :-
        shapeSelect.style.backgroundColor = "rgba(220, 220, 220, 0)";
        shapeSelectImg.src = "./figmaIcons/arrowUp.png";
        shapeMenu.style.display = "none";
        menuIsOpen = false;

        // deselecting text tool when shape is selected
        textTool.style.backgroundColor = "rgba(13, 154, 255, 0)";
        textToolImg.src = "./figmaIcons/textBlack.png";
    })
}
shapeKey();


//making shapeMenu appear and dissapear by clicking on shapeSelect button:-
// let menuIsOpen = false;
shapeSelect.addEventListener("click", function (e) {
    e.stopPropagation();
    if (!menuIsOpen) {
        shapeSelect.style.backgroundColor = "rgb(220, 220, 220)";
        shapeSelectImg.src = "./figmaIcons/arrowDown.png"

        shapeMenu.style.display = "block";
        menuIsOpen = true;
    }
    else {
        shapeSelect.style.backgroundColor = "rgba(220, 220, 220, 0)";
        shapeSelectImg.src = "./figmaIcons/arrowUp.png";

        shapeMenu.style.display = "none";
        menuIsOpen = false;
    }
})
document.addEventListener("click", function () {
    shapeSelect.style.backgroundColor = "rgba(220, 220, 220, 0)";
    shapeSelectImg.src = "./figmaIcons/arrowUp.png";
    shapeMenu.style.display = "none";
    menuIsOpen = false;
})
shapeMenu.addEventListener("click", function (e) {
    e.stopPropagation();
});


// selecting shapes from shape menu
shapes.forEach(function (shape) {
    shape.addEventListener("click", function () {
        //making tick visible in front of the shape selected(only one shape at a time):-
        shapes.forEach(s => {
            let tick = s.querySelector(".tick");
            tick.style.visibility = "hidden";
        })
        let currentTick = shape.querySelector(".tick");
        currentTick.style.visibility = "visible";


        //changing the defaultShape after a new shape is selected :-
        // console.log(shape.id);
        const shapeType = shape.id;   // "rectangle" | "ellipse" | "line"
        selectedShape = shapeType;
        localStorage.setItem("selectedShape", shapeType);
        defaultShape.style.backgroundColor = "rgb(13,153,255)";

        if (shapeType === "rectangle") {
            defaultShapeImg.src = "./figmaIcons/rectWhite.png";
        }
        else if (shapeType === "ellipse") {
            defaultShapeImg.src = "./figmaIcons/circleWhite.png";
        }
        else {
            defaultShapeImg.src = "./figmaIcons/lineWhite.png";
        }


        //closing shapeMenu when a shape is selected
        shapeSelect.style.backgroundColor = "rgba(220, 220, 220, 0)";
        shapeSelectImg.src = "./figmaIcons/arrowUp.png";
        shapeMenu.style.display = "none";
        menuIsOpen = false;
        // when a shape is selected , highlighting the shape tool instead of text tool :-
        // defaultShapeImg.src = "./figmaIcons/rectWhite.png";
        textTool.style.backgroundColor = "rgba(13, 154, 255, 0)";
        textToolImg.src = "./figmaIcons/textBlack.png";
    })
})

