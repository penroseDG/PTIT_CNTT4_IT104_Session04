interface Student  {
    name : string ;
    age  : number ; 
    email : string  ;  
}

let student1 : Student = {
    name : "Ducvip",
    age : 21,
    email : "dudangdaide@gmail.com"
}

function inforStudent(student1 : Student) : void  {
    `My name is ${student1.name} , i am  $${student1.age} years old and my email is ${student1.email}`
}
inforStudent(student1);

