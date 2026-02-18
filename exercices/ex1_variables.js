function infosEtudiant(nom, note){
let message;
if(note<0 || note >20)
    message="note invalide";
else if(note>=10)
    message="admis";
else message="ajourné(e)";
console.log(nom + " |"+ note +"/20|" +" --> "+message);
}
infosEtudiant("Hiba",16);
infosEtudiant("Mohamed",19);
infosEtudiant("Sara",18);
infosEtudiant("Hind",9);
infosEtudiant("Brahim",-11);

