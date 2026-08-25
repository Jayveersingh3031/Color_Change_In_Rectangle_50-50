var rect = document.querySelector("#rectangle");

rect.addEventListener("mousemove",function(dets){
    var rectlocation=rect.getBoundingClientRect();
    var rectInside=dets.x - rectlocation.left;
    if(rectInside<rectlocation.width/2){
        rect.style.backgroundColor="red";
        console.log("left");
    }
    else{
        rect.style.backgroundColor="blue";
        console.log("right");
    }
});


