// let text : number | string ;
// text = prompt("nhap vao 1 thu gi do bat ky ");
// function checkText (text) :void {
//     if(typeof text == "number"){
//         if (isNaN()) {
            
//         }
        
//     }
// }

// let text : number | string ;
// text = "123"
// console.log(typeof text);

let text  :number | string ; 
function checkText(text) :void {
    if( typeof text == "number"){
        if(text %2 == 0){
            console.log(` ${text} la so chan `);
        }else {
            console.log(` ${text} la so le `);
        }
    }
    else if ( typeof text == "string"){
        console.log(`chuuoi ${text} co ${text.length} ky tu `);
    }
}
checkText(4534);
checkText("dadassa");