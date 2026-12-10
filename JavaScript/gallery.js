function revealText(photoId, infoId) {
    var photo = document.getElementById(photoId);
    var info = document.getElementById(infoId);

    var image = photo.querySelector("img");
    var text = photo.querySelector("span");

    if (info.hidden === true) {
        info.hidden = false;
       
    } else {
        info.hidden = true;
        text.textContent = "View Information";
    }
}

