export class User {
    id: number;
    name: string;
    dob: Date;
    salary:number

    constructor(id: number,name: string,dob: Date,salary:number) {
     this.id=id;
     this.name=name;
     this.dob=dob;
     this.salary=salary;
    }
}