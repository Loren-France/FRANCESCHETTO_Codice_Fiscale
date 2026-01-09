let fiscalcode="";
function calcola() {
fiscalcode="";
document.getElementById("output").innerHTML = "Codice fiscale calcolato: ";
let conom = document.getElementById("cognome").value;
let nom = document.getElementById("nome").value;
let s = document.getElementById("sesso").value;
let data = document.getElementById("data").value;

console.log(fiscalcode);
fiscalcode+=cognome(conom);
console.log(fiscalcode);
fiscalcode+=nome(nom);
console.log(fiscalcode);
fiscalcode+=giornomeseanno(data,s);
console.log(fiscalcode);
CodiceComune(document.getElementById("lista-luoghi"));
}

function cognome(conom) {//funzione per prendere le prime 3 consonanti del cognome
let output1="";
let x=conom.length;//variabile che prende lunghezza stringa per ciclo for
let c=0;

    for(let i=0;i<x;i++) {//ciclo for per trovare le prime 3 consonanti
        if(conom[i]!="A" && conom[i]!="E" && conom[i]!="I" && conom[i]!="O" && conom[i]!="U" && conom[i]!="a" && conom[i]!="e" && conom[i]!="i" && conom[i]!="o" &&conom[i]!="u") {
            output1+=conom[i].toUpperCase();//condizione che scarta le vocali e assegnazione in carattere maiuscolos
            c++;//contatore per finire quando trovata 3a consonante
            if(c==3) {
                break;
            }
            else{
            }
        }
        else {
        }
    }

    return output1;
}

function nome(nom) {//funzione per prendere le prime 3 consonanti del nome
let output2="";
let consonanti=[];
let y=nom.length;//variabile che prende lunghezza stringa per ciclo for
let d=0;

    for(let i=0;i<y;i++) {//ciclo for per trovare le prime 3 consonanti
        if(nom[i]!="A" && nom[i]!="E" && nom[i]!="I" && nom[i]!="O" && nom[i]!="U" && nom[i]!="a" && nom[i]!="e" && nom[i]!="i" && nom[i]!="o" && nom[i]!="u") {
            consonanti[d]=nom[i].toUpperCase();
            d++;//contatore per finire quando trovata 2a consonante
        }
        else {
        }
    }
    if(d>=4) {
        output2+=consonanti[0]+consonanti[2]+consonanti[3];
    }
    else{
        output2+=consonanti[0]+consonanti[1]+consonanti[2];
    }

    return output2;
}

function giornomeseanno(data,s) {//funzione per prendere le prime 2 cifre dell'anno di nascita e per convertire mese di nascita in lettera
let output3="";

output3+=data.slice(2,4);//riga per estrazione delle 2 cifre dell'anno di nascita

switch(data.slice(5,7)) {//switch che associa ad ogni mese una lettera, il mese lo si capisce in base al numero
    case "01":
        output3+="A";
    break;

    case "02":
        output3+="B";
    break;

    case "03":
        output3+="C";
    break;

    case "04":
        output3+="D";
    break;

    case "05":
        output3+="E";
    break;

    case "06":
        output3+="H";
    break;

    case "07":
        output3+="L";
    break;

    case "08":
        output3+="M";
    break;

    case "09":
        output3+="P";
    break;

    case "10":
        output3+="R";
    break;

    case "11":
        output3+="S";
    break;

    case "12":
        output3+="T";
    break;

    default://caso di errore che però non dovrebbe venire mai raggiunto
        output3="Errore, mese inserito non valido";
    break;
}

if (s=="F") {//condizione per capire se utente maschio, femmina o non ha assegnato il prorpio sesso per calcolare le successive 2 cifre
    output3+=parseInt(data.slice(8,10))+40;
}
else if (s=="M") {
    if(data.slice(8,10)<10) {
    output3+="0"+parseInt(data.slice(8,10));
    }
    else {
    output3+=parseInt(data.slice(8,10));
    }
}
else{
    output3="Errore, macato inserimento del sesso della persona, reinserire"
}
return output3;
} 

function CodiceComune(input) {
let immesso=document.getElementById("comune").value;
let inputfile = input.files[0];

if (inputfile) {
let reader = new FileReader();

    reader.readAsText(inputfile);
  
    reader.onload = function() {
        let comune=reader.result;
        let trovato=false;

        if (comune.includes(immesso.toUpperCase())) {
            let righe = comune.split("\n");
            for (let i = 0; i < righe.length; i++) {
                let parti = righe[i].split(";");
                let nomeComune = parti[0].toUpperCase();

                if (nomeComune == immesso.toUpperCase()) {
                    let codice = parti[1].trim();
                    fiscalcode+=codice;
                    trovato=true;
                    break;
                }
            }
        } else {
            document.getElementById("output").innerHTML="Errore, comune non trovato nella lista";
            return;
        }
        if (!trovato) {
            document.getElementById("output").innerHTML = "Codice fiscale calcolato: ";
        }
        else {
        fiscalcode+=cifracontrollo(fiscalcode);
        console.log(cifracontrollo(fiscalcode));
        document.getElementById("output").innerHTML = "Codice fiscale calcolato: " + fiscalcode;
        }
    };
    return;
}
}

function cifracontrollo(fiscalcode) {
    let temp = 0;
    let somma = 0;

    for (let j = 0; j < fiscalcode.length; j++) {
        let ch = fiscalcode[j];

        if (j % 2 == 0) {
            switch (ch) {
                case "0": temp = 1; break;
                case "1": temp = 0; break;
                case "2": temp = 5; break;
                case "3": temp = 7; break;
                case "4": temp = 9; break;
                case "5": temp = 13; break;
                case "6": temp = 15; break;
                case "7": temp = 17; break;
                case "8": temp = 19; break;
                case "9": temp = 21; break;

                case "A": temp = 1; break;
                case "B": temp = 0; break;
                case "C": temp = 5; break;
                case "D": temp = 7; break;
                case "E": temp = 9; break;
                case "F": temp = 13; break;
                case "G": temp = 15; break;
                case "H": temp = 17; break;
                case "I": temp = 19; break;
                case "J": temp = 21; break;
                case "K": temp = 2; break;
                case "L": temp = 4; break;
                case "M": temp = 18; break;
                case "N": temp = 20; break;
                case "O": temp = 11; break;
                case "P": temp = 3; break;
                case "Q": temp = 6; break;
                case "R": temp = 8; break;
                case "S": temp = 12; break;
                case "T": temp = 14; break;
                case "U": temp = 16; break;
                case "V": temp = 10; break;
                case "W": temp = 22; break;
                case "X": temp = 25; break;
                case "Y": temp = 24; break;
                case "Z": temp = 23; break;
                default:  temp = 0; break;
            }
        } else {
            switch (ch) {
                case "0": temp = 0; break;
                case "1": temp = 1; break;
                case "2": temp = 2; break;
                case "3": temp = 3; break;
                case "4": temp = 4; break;
                case "5": temp = 5; break;
                case "6": temp = 6; break;
                case "7": temp = 7; break;
                case "8": temp = 8; break;
                case "9": temp = 9; break;

                case "A": temp = 0; break;
                case "B": temp = 1; break;
                case "C": temp = 2; break;
                case "D": temp = 3; break;
                case "E": temp = 4; break;
                case "F": temp = 5; break;
                case "G": temp = 6; break;
                case "H": temp = 7; break;
                case "I": temp = 8; break;
                case "J": temp = 9; break;
                case "K": temp = 10; break;
                case "L": temp = 11; break;
                case "M": temp = 12; break;
                case "N": temp = 13; break;
                case "O": temp = 14; break;
                case "P": temp = 15; break;
                case "Q": temp = 16; break;
                case "R": temp = 17; break;
                case "S": temp = 18; break;
                case "T": temp = 19; break;
                case "U": temp = 20; break;
                case "V": temp = 21; break;
                case "W": temp = 22; break;
                case "X": temp = 23; break;
                case "Y": temp = 24; break;
                case "Z": temp = 25; break;
                default:  temp = 0; break;
            }
        }

        somma += temp;
    }

    let resto = somma % 26;

    let output5 =
        resto == 0 ? "A" :
        resto == 1 ? "B" :
        resto == 2 ? "C" :
        resto == 3 ? "D" :
        resto == 4 ? "E" :
        resto == 5 ? "F" :
        resto == 6 ? "G" :
        resto == 7 ? "H" :
        resto == 8 ? "I" :
        resto == 9 ? "J" :
        resto == 10 ? "K" :
        resto == 11 ? "L" :
        resto == 12 ? "M" :
        resto == 13 ? "N" :
        resto == 14 ? "O" :
        resto == 15 ? "P" :
        resto == 16 ? "Q" :
        resto == 17 ? "R" :
        resto == 18 ? "S" :
        resto == 19 ? "T" :
        resto == 20 ? "U" :
        resto == 21 ? "V" :
        resto == 22 ? "W" :
        resto == 23 ? "X" :
        resto == 24 ? "Y" :
        "Z";

    return output5;
}
