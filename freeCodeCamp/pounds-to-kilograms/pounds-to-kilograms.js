function convertToKgs(lbs) {
  let conversion = 0.453592;
  let kilograms = (lbs * conversion).toFixed(2);

  return `${lbs} ${lbs === 1 ? "pound" : "pounds"} equals ${kilograms} ${kilograms === "1.00" ? "kilogram" : "kilograms"}.`;
}

/*
P - number
R - string
E - to the left
P


create conversion variable and equal it to the converstion
create kilogram variable lbs time conversion
if statment
if 1 lb return string
else return other string


*/
