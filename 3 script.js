let mebleg = prompt('mebleg daxil edin')

function netice(qiymet){

    if(mebleg > 200){
        let result = mebleg - (mebleg*0.2)
        return '20% endirim ile odenilecek mebleg: ' + result

    }if(mebleg > 100){
        let result = mebleg - (mebleg*0.1)
        return '10% endirim ile odenilecek mebleg: ' + result
    } return 'endirim yoxdu odenilecek mebleg: ' + mebleg
    
} alert(netice())