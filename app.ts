let StudentName : string = "Sowrish";
let StudentAge : number = 17;
let iPassed : boolean = false;
let StudentMarks : number = 90;
let  StudentGrade : string = "A+";
let course : string = "B.Tech";
console.log("Student Name : " + StudentName);
console.log("Student Age : " + StudentAge);
console.log("PASSED :" +iPassed);
console.log("Marks :" + StudentMarks);
console.log("Grade :" + StudentGrade);
type Student = {
    id: number;
    name: string;
    age: number;
    course: string;
};
let student1 : Student = {
    id: 101,
    name: "Sowrish",
    age: 17,
    course: "B.Tech"

};
