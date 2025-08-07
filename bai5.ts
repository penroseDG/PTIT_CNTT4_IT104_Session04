interface Person {
    name : string ;
    age : number 
}

type Employee = {
    employeed : string ; 
    department : string 
}

type StaffMember = Person & Employee ; 
let staff : StaffMember = {
    name : "penroseDG",
    age : 21 ,
    employeed : "DG1612",
    department : "Chu Tich Rikkei"
}
 function printStaffInfo(staff: StaffMember): void { 
    console.log(
    `Nhan vien : ${staff.name}(${staff.age}) ,Ma nhan vien : ${staff.employeed} - Phong : ${staff.department}`);
}

printStaffInfo(staff);