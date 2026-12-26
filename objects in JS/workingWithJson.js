const userData = {
    userId: "clark123",
    email: "clarkkent3off@example.com",
    age: 21 ,
    phone : "0123456789"
};


const jsonString = JSON.stringify(userData,null,2);

console.log(jsonString);

const jsObjParse = JSON.parse(jsonString).age;
console.log(jsObjParse);