let tableau_notes = [12, 8, 15, 10, 7];
var somme=0;
var moyenne=0;
var meilleur_note=tableau_notes[0];
var nombre_notes_sup10=0;

for( let i=0 ; i< tableau_notes.length;i++ ){

somme+=tableau_notes[i];

if(meilleur_note<tableau_notes[i]){
    meilleur_note=tableau_notes[i];
}
if(tableau_notes[i]>=10){nombre_notes_sup10++;}
}
moyenne=somme/tableau_notes.length;
console.log("La moyenne est : " +moyenne);
console.log("La meilleur note est : " + meilleur_note);
console.log("Le nombre des notes supérieur ou égale à 10 est  : " + nombre_notes_sup10);