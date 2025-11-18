


function upDate(previewPic){

  let x=document.querySelector('#image');
  x.style.backgroundImage="url("+previewPic.src+")";
   
    x.innerHTML=previewPic.alt;
	}

	function unDo(){
     
   let y=document.getElementById('image');
    y.style.backgroundImage="url('')";
    

  y.innerHTML=("Hover over an image below to display here.");
		}




function addTabFocus(){
    let previews = document.getElementsByClassName("preview");
    for (let i = 0; i < previews.length; i++) {
        previews[i].setAttribute("tabindex", "0");

        previews[i].addEventListener("focus", function() {
            
            upDate(this);
        });

        previews[i].addEventListener("blur", function() {
            
            unDo();
        });
    }
}

function initGallery(){
    
    addTabFocus();
}

window.addEventListener("load", initGallery);

  