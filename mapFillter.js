let arr = [1,2,3,4,5,6,7,8,9,10];
const result = (arr) =>{
    return arr.filter(num => num%2 !==0).map(num => num * num);
}
console.log(result(arr));