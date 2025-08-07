let heroName = "Dosan Codes"
let heroXp = 6521
let heroRank = ""

if(heroXp <= 1000){
    heroRank = "Ferro"
}
else if(heroXp >= 1001 && heroXp <= 2000){
    heroRank = "Bronze"
}
else if(heroXp >= 2001 && heroXp <= 5000){
    heroRank = "Prata"
}
else if(heroXp >= 6001 && heroXp <= 7000){
    heroRank = "Ouro"
}
else if(heroXp >= 7001 && heroXp <= 8000){
    heroRank = "Platina"
}
else if(heroXp >= 8001 && heroXp <= 9000){
    heroRank = " Ascendente"
}
else if(heroXp >= 9001 && heroXp <= 10000){
    heroRank = "Imortal"
}
else if(heroXp >= 10001 ){
    heroRank = "Radiante"
}
else{
    heroRank = "Ainda não definido"
}

console.log("O herói " + heroName + " está com " + heroXp + " de XP e está no rank " + heroRank)