//Assignment8  8..Count the number of occurrences of a specific charcater
function countCharacter(str, char){
    let count=0;
    for (let i=0; i<str.length;i++){
        if (str[i]===char){
            count++;
        }
    }
    return count;
}
console.log(countCharacter("hello world", "o"));