function error(event){
    event.preventDefault();

    const emailInput=document.getElementById("input");
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    
    if(!emailPattern.test(emailInput.value)){
       document.getElementById("input").style.borderColor="red"
       document.getElementById("hide").style.display="block";
    }
    else{
        document.getElementById("input").style.borderColor="black"
        document.getElementById("hide").style.display="hide";
    }

    }