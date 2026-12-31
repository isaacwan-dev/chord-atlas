// Handbook to Read
/*
TypeScript for Java/C# Programmers: a short page written for people like you
The Basics
Everyday Types: the most useful one, so read it properly

Skim when you need it

Narrowing: handy when a string might be muted or have a fret number
Object Types: when you write your fingering type
Modules: when you split your code into files
*/

// Free functions and Daata: functions can live anywhere (like in Python),
// Each type is a set; objects can be elements of multiple sets

interface Pointlike {
    x: number;
    y: number;
}
interface Named {
    name: string;
}

function logPoint(point: Pointlike) {
    console.log("x = " + point.x + ", y = " + point.y);
}

function logName(nameable: Named) {
    console.log("My name is: " + nameable.name);
}

const hello = {
    x: 0,
    y: 0,
    name: "Origin",
};

logPoint(hello);
logName(hello);


// Accessing the property 'toLowerCase'
// on 'message' and then calling it
message.toLowerCase();
// Calling 'message'
message();

const message = "Hello World!";

// static type-checker like TypeScript does
// Static type systems describe the shapes and behaviors of what our values will be
// when we run our programs.

