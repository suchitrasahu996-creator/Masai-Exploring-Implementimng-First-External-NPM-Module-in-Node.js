const boxen =require("boxen");

const message="I am using my first external model!";
const title ="Hurray!!!!";

const classicBox = boxen(message ,{
    title: title,
    titleAlignment:"center",

});

const singleDoubleBox =boxen(message,{
    title: title,
    titleAlignment:"center",
    borderStyle:"singleDouble",
});

const roundBox = boxen(message,{
    title:title,
    titleAlignment:"center",
    borderStyle:"round",
    backgroundColor:"cyan",
    padding: 1,
})

console.log(classicBox);
console.log();
console.log(singleDoubleBox);
console.log();
console.log(roundBox);