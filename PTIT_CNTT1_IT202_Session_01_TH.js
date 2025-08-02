// id: mã sinh viên (string)
// name: tên sinh viên (string)
// age: tuổi (number)
// scores: mảng điểm 3 môn sinh (number[])
const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

function input(promptText) {
    return new Promise((resolve) => {
        rl.question(promptText, (answer) => {
            resolve(answer);
        });
    });
}

class student {
    constructor(id, name, age, scores) {
        this.id = id;
        this.name = name;
        this.age = age;
        this.scores = scores;
    }
}

student1 = new student("B24.PTIT", "Nguyen Van B", 19,[8.5,9,7]);
student2 = new student("B22.PTIT", "Nguyen Van E", 19,[2.5,8,7]);
student3 = new student("B21.PTIT", "Nguyen Van C", 19,[7.5,7,7]);
student4 = new student("B25.PTIT", "Nguyen Van D", 19,[4.5,5,7]);
student5 = new student("B28.PTIT", "Nguyen Van B", 19,[6.5,6,7]);
student6 = new student("B28.PTIT", "Nguyen Van A", 19,[9.5,10,7]);
const studentList= [student1, student2, student3, student4, student5, student6];


function getStudentById(studentList, id){
    for(let students of studentList){
        if(students.id === id){
            console.log(students);
        }
    }
}

function getTopStudents(studentList){
    let highScore = 0;
    let topStudents;
    for(let student of studentList){
      let total = student.scores.reduce((a, b) => a + b, 0);
      let avg = total / student.scores.length;
        if(avg > highScore){
            highScore = avg;
            topStudents = student;
        }
    }
    console.log(topStudents);
}

function getClassAverage(studentList){
    let average = 0;
    for(let student of studentList){
        let total = student.scores.reduce((a, b) => a + b, 0);
        let avg = total / student.scores.length;
        average += avg;
    }
    console.log(`Average: ${(average/studentList.length).toFixed(2)}`);
}
function getStudentsByScoreRange(studentList, min, max){
    for(let student of studentList){
        let total = student.scores.reduce((a, b) => a + b, 0);
        let avg = total / student.scores.length;
        if(avg >= min && avg <= max){
            console.log(student);
        }

    }
}

function sortStudentsByName(studentList){
    studentList.sort((a,b) => {
        let nameA = a.name.toLowerCase();
        let nameB = b.name.toLowerCase();
        if(nameA < nameB){
            return -1;
        }
        if(nameA > nameB){
            return 1;
        }
        return 0;
    });
    console.log(studentList);
}

function showMenu(){
    console.log("----------Show Menu--------------");
    console.log("1. Trả về thông tin sinh viên dạng chuỗi (hoặc object)")
    console.log("2. Trả về sinh viên có điểm trung bình cao nhất")
    console.log("3. Trả về điểm trung bình của toàn bộ lớp")
    console.log("4. Lọc sinh viên có điểm TB trong khoảng [min, max]")
    console.log("5. Sắp xếp sinh viên theo tên từ A → Z")
}

async function main(){
    let menu;

    do{
        showMenu();
        menu = parseInt(await input("Enter: "))

         switch(menu){
             case 1:getStudentById(studentList, await input("Enter: "))
                 break;
             case 2:
                 getTopStudents(studentList);
                 break;
             case 3:
                 getClassAverage(studentList);
                 break;
             case 4:
                 getStudentsByScoreRange(studentList,parseInt(await input("Min: ")),parseInt(await input("Max: ")) )
                 break;
              case 5:
                  sortStudentsByName(studentList);
                  break;
             case 6:
                 console.log("Exited");
                 break;
             default:
                 console.log("invalid input");
                 break;
         }


    }while(menu !== 6)
    rl.close()
}

main();
