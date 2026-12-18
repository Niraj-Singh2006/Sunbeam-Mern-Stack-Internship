const arr1 = [1, 2, 3, 4, 5]

// const arr2 = arr1.filter((e)=> e%2==0)
// console.log(arr2)

// const arr3 = arr1.filter((e)=> e%2==0).forEach((e)=>console.log(e))

arr1.map((e)=>(e*e)).forEach((e)=>console.log(e))
arr1.map((e)=>"JS -"+e).forEach((e)=>console.log(e))

arr1.filter((e)=>e%2!=0).map((e)=>e*e).forEach((e)=>console.log(e))