let username: string | number = "user123";
console.log(`Username is: ${username}`);

let u : any = true;
u = "suhani";
console.log(`Value of u is: ${u}`);

let data : unknown = 42;
data = "Now I'm a string";
    if (typeof data === "string") {
        let Data = data.toUpperCase();
        console.log(`${Data}`)   
    } 

//function that never returns
function throwError(message: string): never {
    throw new Error(message);
}

function logMessage(msg: string): void {
    console.log(msg);
}
logMessage('hello');

// readonly array prevents modification of the array
//const names: readonly string[] = [];
const names: string[] = [];
names.push("suhani", "padmani");
console.log(`Array's of names: ${names}`)

let T : [number, boolean, string];
T = [9, true, "hello"];

enum StatusCodes {
  NotFound = 404,
  Success = 200,
  Accepted = 202,
  BadRequest = 400
}
console.log(StatusCodes.NotFound);
console.log(StatusCodes.Success);

type User = {
    id: number;
    name: string;
    email?: string; 
}
const user1 : User = {
    id: 1,
    name: "Suhani Padmani",
    email: "suhani@gmail.com"
}

type Admin = User & {
    role: string;
}
const admin1: Admin = {
    id: 2,
    name: "AdminUser",
    role: "Lead",
    email: "leadadmin@gmail.com"
}
 type Status = "active"|"iinactive"|"pending";
    let userStatus: Status = "active";
    console.log(`User status is: ${userStatus}`);


type Add = (a: number, b: number) => number;
const add: Add = (x, y) => x + y;
console.log(`Sum is: ${add(23,9)}`);

interface Rectangle {
  height: number,
  width: number
}
interface ColoredRectangle extends Rectangle {
  color: string
}
const coloredRectangle: ColoredRectangle = {
  height: 20,
  width: 10,
  color: "red"
};

let a : unknown = "Hello World";
console.log((a as string).toUpperCase());

let x: unknown = 'hello';
console.log((<string>x).length);

function identity<T>(value:T): T {
    return value;
}
console.log(identity<string>("Generic TypeScript"));
console.log(identity<boolean>(true));

type updateUser = Partial<User>;

const update: updateUser = {
    name: "Suhani"
}
console.log(`Updated user: ${update.name}`);


type UserOptional = {
    id? : number;
    name? : string;
    isActive? : boolean;
}

type UserRequired = Required<UserOptional>;

const userReq : UserRequired = {
    id: 1,
    name: "Suhani",
    isActive: true
}
console.log(`User Required: ${userReq.name},${userReq.isActive}`);

type status = "online" | "offline";
type StatusMessage = Record<status, boolean>;

const userMessage: StatusMessage = {
    online: true,
    offline: false
}
console.log(`User is online: ${userMessage.online}`);

type userWithoutEmail = Omit<User, "email">;
const userNoEmail: userWithoutEmail = {
    id: 3, 
    name: "Suhani"
}

interface Person {
    name: string;
    age: number;
    location?: string;
}

const userBob: Pick<Person, 'name'> = {
    name: 'Bob'
};
console.log(userBob);


type Role = "admin" | "user" | "guest";
type NonGuest = Exclude<Role, "guest">;

const role1: NonGuest = "admin";
console.log(`Role assigned: ${role1}`);

function getUser() {
    return {id: 1, name: "Suhani"};
}
const userReturn : ReturnType<typeof getUser> = getUser();
console.log(userReturn);


function login(email: string, password: string) {}
type LoginParams = Parameters<typeof login>;
const loginArgs: LoginParams = ["a@gmail.com","qbwufeur"];
console.log(loginArgs);

//keyof with explicit type
type Car = {
    model: string;
    year: number;
}
type CarKeys = keyof Car;
const carkey : CarKeys = "model";
console.log(`Car key is: ${typeof carkey}`);

//keyof with index signature
type Dictionary = {
    [key: string] : string;
}
type DictKeys = keyof Dictionary;
const dictkey: DictKeys = "jfrndjf";
console.log(`Type of Dictionary: ${typeof dictkey}`)