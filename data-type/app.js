   
        // document.write("hello World");
        // console.log("hello world");
        // alert("hi");
// primitive datatype

    // string,number,null,undefine,boolean

    // var,let, const

    // var a ="hello";
    // document.write(a);
    console.log(typeof(a))
    var b =45;
     console.log(typeof(b))
    var app;
    console.log(typeof(app))
    var y =null;
     console.log(typeof(y))

let num =5;
let num2 =6;
let result =num>num2;
document.write(result);



// non-primitive data-type(function,array,object)

     function add(){ 
        var a=2;
        var b=3;
        var total=a+b
        document.write(total);
     }

     add();
document.write("<br>");
let fruits =["BAnana","Apple","Mango"];
console.log(fruits[0]);

// object

let student ={ 
    name:"Rahim",
    id:5768,
    contact_number:16875645
};
document.write("Name:"+student.name +" ID:"+student.id+"<br>"+"Contact number: "+student.contact_number);
console.log(student);