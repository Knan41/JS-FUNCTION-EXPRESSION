// 2. Maaşdan vergi çıxma
// Funksiya yaz:
// maaş qəbul etsin
// 13% vergi çıx
// net maaşı qaytar

let maas = +prompt('maasi daxil et')
let vergi = 0.13

function netice(vergi){
    if(maas > 0){
    return maas - (maas * vergi)
    }

    return 'maas yoxdu'
} alert(netice(vergi))