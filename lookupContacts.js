let contacts = [
  {
    firstName: "Akira",
    lastName: "Laine",
    number: "0543236543",
    likes: ["Pizza", "Coding", "Brownie Points"],
  },
  {
    firstName: "Harry",
    lastName: "Potter",
    number: "0994372684",
    likes: ["Hogwarts", "Magic", "Hagrid"],
  },
  {
    firstName: "Sherlock",
    lastName: "Holmes",
    number: "0487345643",
    likes: ["Intriguing Cases", "Violin"],
  },
  {
    firstName: "Kristian",
    lastName: "Vos",
    number: "unknown",
    likes: ["JavaScript", "Gaming", "Foxes"],
  },
];

function lookUpContact(name,prop){
  let result = "No such contact"

  contacts.forEach((contact) =>{
    if(contact.firstName === name){
      if(prop in contact){ // checks wether a property exists in an object
        result = contact[prop]
      }else{
        result = "No such property"
      }
    }
  })

  return result
}

console.log(lookUpContact("Harry","lastName"))