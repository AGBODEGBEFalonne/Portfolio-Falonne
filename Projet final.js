window.onload = function() {
    let maintenant = new Date();
    let heure = maintenant.getHours();
    let message ; 
    if (heure >=0 && heure < 12 ){
        message = "Bonjour 😊 ! Bienvenue sur mon portfolio";
    } else{
        message = "Bonsoir ! Bienvenue sur mon portfolio"
    }
     alert(message)
};




  function monterEnHaut(){
    window.scrollTo(0, 0);
  }

function toggleDark(){
    document.body.classList.toggle('dark');
}