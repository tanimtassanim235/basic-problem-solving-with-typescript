const filterEvenNumbers = (num: number[]): number[] => {
    return num.filter((num) => num % 2 !== 1);
}
filterEvenNumbers([1, 2, 3, 4, 5, 6]);


const reverseString =(str: string): string => {
    return str.split("").reverse().join("");
}
reverseString("typescript");


type StringOrNumber = string | number;

const checkType = (num1: StringOrNumber) => {
    if(typeof num1 === "string" )
        return "String";
    if(typeof num1 === 'number') {
        return "Number";
    }
}
checkType("Hello");


type User = {
    id: number;
    name: string;
    age: number;
};

const getProperty = (obj: User, key: keyof User) => {
    return obj[key];
};

const user = { id: 1, name: "John Doe", age: 21 };
getProperty(user, "name");

interface Book {
    title: string;
    author: string;
    publishedYear: number;
}
interface BookWithReadStat extends Book{
    isRead: boolean;
}
const toggleReadStatus = (book: Book, isRead: boolean=  true): BookWithReadStat => ({
    ...book,
    isRead,
});

const myBook = { title: "TypeScript Guide", author: "Jane Doe", publishedYear: 2024 };
toggleReadStatus(myBook);



class Person{
    name: string;
    age: number;

    constructor(name: string, age: number){
        this.name = name;
        this.age = age;
    }
}

class Student extends Person{
    grade: string;

    constructor(name: string, age: number, grade: string){
        super(name, age);
        this.grade = grade;
    }

    getDetails(): string{
        return `"Name: ${this.name}, Age: ${this.age}, Grade: ${this.grade}"`;
    }
}

const student = new Student("Alice", 20, "A");
student.getDetails();

const getIntersection = (array_1: number[], array_2: number[]): number[] => {
  return array_1.filter(item => array_2.includes(item));
};

getIntersection([1, 2, 3, 4, 5], [3, 4, 5, 6, 7]);