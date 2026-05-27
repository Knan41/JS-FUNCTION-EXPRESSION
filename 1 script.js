// 1. Nested Function – Stipendiya hesabla
// Funksiya yaz:
// tələbənin ortalama balını qəbul etsin
// daxili funksiya faiz hesablasın
// 80+ bal → "Stipendiya qazanır"
// əks halda → "Qazana bilmir"

let a = prompt('enter your point')

function point(check){
    if(a > 80){
        return 'stipendiya qazanir';
    }else{
        return 'qazana bilmir';
    }
} alert(point())