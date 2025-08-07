let scoreStudent : number[] = [
    8.5, 7.2, 9.0, 6.8, 7.5, 8.0, 6.9, 9.2, 7.8, 8.3
]
let sum = scoreStudent.reduce((sum , current) => sum + current ,0) ; 
let average = sum / scoreStudent.length ; 
console.log(`diem trung binh cua 10 hoc sinh la : ${average.toFixed(2)}`);
