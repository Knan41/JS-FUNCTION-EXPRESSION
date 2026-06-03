// 1. Nested Function – Stipendiya hesabla
// Funksiya yaz:
// tələbənin ortalama balını qəbul etsin
// daxili funksiya faiz hesablasın
// 80+ bal → "Stipendiya qazanır"
// əks halda → "Qazana bilmir"

let b = prompt('enter your general point')
let a = prompt('enter your point')

function point(check){

    function faiz{
        let qiymet = (a/b)*100;
        return qiymet;
    }
    let hesab = faiz();

    if(hesab > 80 && hesab<100){
        return 'stip alacaqsinz'
    }else if( hesab >0 && hesab <80){
        return 'stip ala bilmiyeceysiz'
    }else{return 'bali duzgun yazin'} 


} alert(point(a, b))