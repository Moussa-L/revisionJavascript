//1.J'affiche dans la console log le nom de mon chanteur préféré
console.log("Mon chanteur préféré est : The Weeknd");

// 4.Je declare' une variable pour enregistrer son âge
let age = 33;

//2.Je declare' une variable pour enregistrer le nom de sa ville natale
let villeNatale = "Toronto";

//3.Je crée une autre variable pour enregistrer son année de naissance
const anneeNaissance = 1990;

//5.Je crée un tableau qui liste les 5 albums de mon chanteur préféré
let albums = ["Kiss Land", "Beauty Behind the Madness", "Starboy", "After Hours", "Dawn FM"];

//6.J'affiche dans la console log les albums N°1, N°4 et N°5
console.log("Album N°1 : " + albums[0]);
console.log("Album N°4 : " + albums[3]);
console.log("Album N°5 : " + albums[4]);

/*7. Je crée un disque CD sous forme d'objet.
     Le disque contient 1 morceau
     Les informations du morceau sont :
     titre 
     nom du chanteur
     date de sortie
     durée
     style de musique
     compsiteur
     auteur
     prix
     lien ver Youtube
     */
    
     
let client = {
    morceau: {
        titre: "Blinding Lights",
        nomDuChanteur: "The Weeknd",
        dateDeSortie: "2019",
        duree: "3:20",
        styleDeMusique: "Synth-pop",
        compositeur: ["The Weeknd", "Max Martin", "Oscar Holter"],
        auteur: ["The Weeknd", "Max Martin", "Oscar Holter"],
        prix: 1.29,
        lienVersYoutube: "https://www.youtube.com/watch?v=4NRXx6U8VvY"
    }
};
console.log(client);
//8.J'affiche dans la console log le titre du morceau et son lien vers Youtube

console.log("Lien vers Youtube : " + client.morceau.lienVersYoutube);

//9.J'affiche dans la console log tout l'objet disque CD
console.log("Disque CD : ", client);

//10.J'affiche dans la console log le titre du morceau en MAJUSCULES
console.log("Titre du morceau en MAJUSCULES : " + client.morceau.titre.toUpperCase());

//11.J'affiche dans la concole log tout en minuscules le style du morceau
console.log("Style du morceau en minuscules : " + client.morceau.styleDeMusique.toLowerCase());

//12.Je declare une liste de notes: 34, 26, 86, 33, 17, 68
let notes = [34, 26, 86, 33, 17, 68];

//13.Je recupere la plus grande note et je l'affiche dans la console log
let maxNote = Math.max(...notes);
console.log("La plus grande note est : " , maxNote);

//14.Je recupere la plus petite note et je l'affiche dans la console log
let minNote = Math.min(...notes);
console.log("La plus petite note est : " , minNote);

//15 je vais fusioner deux tableaux
let tableaufruit = ["Manga", "Papaya", "Sindza"];
let tableaulegume = ["Tamati","Saladi", "Demba"];
//j'utilise le recopie à l'aide de l'opérateur spread (...)
let tableauFusionne =[ ...tableaufruit, ...tableaulegume];
console.log("Tableau fusionné : " , tableauFusionne);

// La notion de MAP
//Une MAP permet de structurer (coder) les informations sous forme de paires (couple)
//Le couple est formé d'une clé et d'une valeur clee-valeur ou key-value en anglais
//MAP()est un objet
//Je vais créer une ou plusieurs instances de l'objet MAP()

let mapVetement = new Map([
    ["T-shirt", 100],
    ["Chemise", 200],
    ["Salouva", 250],
    ["Robes", 300]
]);
console.log("Map des vêtements : ", mapVetement);

// J'utilise  des Getters et Setters pour manipuler les données de ma MAP
// Getter (anglais) = Accesseur (français) il permmet d'accéder a la map et de recuperer une valeur (value) à partir d'une clé (key)//J'utilise le Getter pour recuperer la valeur associée à la clé "Chemise"
Exemple:
console.log("Il y'a ",mapVetement.get("T-shirt"),"T-shirt");
console.log("Il y'a ",mapVetement.get("Salouva"),"Salouva"); 


// Setter (anglais) = Mutateur (français) il permet de modifier la map en ajoutant ou modifiant une paire clé-valeur (key-value)
Exemple:
mapVetement.set("Pantalon", 150);
console.log("Map des vêtements après ajout : ", mapVetement);

// je vais console log pour la taille de ma map
console.log("Taille de la map des vêtements : ", mapVetement.size);

// je vais utiliser la fonction forEach pour parcourir ma map et afficher chaque paire clé-valeur
let text = "";
mapVetement.forEach(function(value, key) {
    text += key +  ' = ' + value;
})
console.log("Parcours de la map des vêtements : ", text);


//  je vais utiliser la fonction keys() pour obtenir toutes les clés de ma map
let keys = mapVetement.keys();
console.log("Clés de la map des vêtements : ", keys);


// je vais utiliser la fonction has() pour vérifier l'existence d'une clé dans ma map
let hasKey = mapVetement.has("Robes");
console.log("La clé 'Robes' existe-t-elle dans la map ? ", hasKey);

let couplesMap = mapVetement.entries();
console.log("Couples clé-valeur de la map des vêtements : ", couplesMap);

for(let couple of couplesMap){
    console.log(couple);
}

