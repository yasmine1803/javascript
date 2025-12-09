/* string manipulation functions */
/* function for counting how many characters */
var countchar=function(ch){
    var long=ch.length;
    /* display result */
    console.log("this is how many characters are in the string: "+long);
}
/* function for reversesing a string */
var reversestring=function (ch) {
    /* declaring variables */
    var rev="";
    /* reversing the string */
    for (let i = 0; i < long; i++) {
        rev=ch[i]+rev;
    }
    /* displaying result*/
    console.log("this is the reversed string: "+rev);
}
/* function for capitalizing each word in a string */
var capitalize=function(ch){
    /* declaring variables */
    var cap="";
    /* capitalising the first letter of each word in the string */
    for (let i = 0; i < ch.length; i++) {
        if (i==0 || ch[i-1]==" ") {
            cap=cap+ch[i].toUpperCase();
        }else{
            cap=cap+ch[i];
        }
    }
    /* display result */
    console.log("this is the string capitalized: "+cap);
}
/* array manipulation functions */
/* function for finding maximum in array */
var maximum=function(arr){
    /* declaring variables */
    var max=arr[0];/* assuming the first case is the maximum */
    for (let i = 1; i < arr.length; i++) {
        if(arr[i]>max){
            max=arr[i];
        }
    }
    /* display result */
    console.log("maximum= "+max);
}
/* function for finding minimum in array */
var minimum=function(arr){
    /* declaring variables */
    var min=arr[0];/* assuming the first case is the minimum */
    for (let i = 1; i < arr.length; i++) {
        if(arr[i]>min){
            min=arr[i];
        }
    }
    /* display result */
    console.log("minimum= "+min);
}
/* function that calculates the sum of all elements in an array. */
var calcsum=function(arr){
    /* declaring variables */
    var s=0;
    for (let i = 0; i < arr.length; i++) {
        s=s+arr[i];
    }
    /* display result */
    console.log("sum= "+s);
}
/* a function that filters out elements from an array based on a given condition. */
var filterarray=function(arr,condition){
    /* declaring variables */
    for (let i = 0; i < arr.length; i++) {
        if(condition(arr[i])){
            delete arr[i];
        }
    }
   /*  displaying result */
    console.log(arr);
}
/* function to calculate the factorial of a given number.*/
var factorial=function(num){
    /* declaring variables */
    fact=1;
    for (let i = 1; i <= num; i++) {
        fact=fact*i;        
    }
    /* display result */
    console.log("factorial= "+fact);
}
/* function to check if a number is prime or not. */
var prime=function(num){
    /* declaring variables */
    var divs=2;
    for (let i = 2; i <= num/2; i++) {
        if(num%i==0){
            divs++;
        }
    }
    /* display result */
    if(divs==2){
        console.log("is prime");
    }else{
        console.log("is not prime");
    }
}
/* function to generate the Fibonacci sequence up to a given number of terms */
var fibonacci=function(terms){
    /* declaring array */
    const arr=[];
    for (let i = 0; i <= terms; i++) {
        if (i==0 || i==1){
            arr.push(i);
        }else{
            arr.push[arr[i-2]+arr[i-1]]
        }   
    }
    /* display result */
    console.log(arr);
}
/* testing functions */
/* testing functiong for countinf how many characters in a string */
console.log(countchar("Hello!"));
/* testing reverse string*/
console.log(reversestring("get ready with me!"));
/* testing capitalizing first letter of each word */
console.log(capitalize("let's go to the beach"));
/* testing finding maximum in an array */
console.log(maximum(15,-5,11,6,0,25,-99));
/* testing finding minimum in an array*/
console.log(minimum(15,-5,11,6,0,25,-99));
/* testing calculatting sum of array*/
console.log(calcsum(15,-5,11,6,0,25,-99));
/* testing filtering an array based on a condition*/
console.log(filterarray(((15,-5,11,6,0,25,-99)),condition));
/* testing calculating the factorial of a number*/
console.log(factorial(5));
/* testing checking prime number */
console.log(prime(17));
/* testing fibonacci sequence */
console.log(fibonacci(7));