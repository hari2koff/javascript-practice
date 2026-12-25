const personData =  {
    name : "Clark Kent" ,
    age : 21 ,
    contact :  {
        email : "clarkkent30ff@gmail.com",
        phone : {
            home : "123456" ,
            work : "2345678" ,

        }
    },
    addresses: [
    { type: "home", street: "123 Main St", city: "Anytown" },
    { type: "work", street: "456 Market St", city: "Workville" }
  ]

};

//console.log(personData.addresses[1].city);

//console.log(Object.hasOwn(personData,"email"));

//console.log("email" in personData);

//console.log("job" in personData);

delete personData.age ;

console.log(personData);

