function convertListItem(markdown) {
  if (!/^\s*[1-9][0-9]*\.\s+\S/.test(markdown)) {
    return "Invalid format";
  } else {
    let listItem = markdown.slice(markdown.indexOf(".") + 1).trim();
    return `<li>${listItem}</li>`;
  }
}

/*
P - string
R -string
E - to the left
P
turn string into line item
if statement
  doesnt contain a number or doesnt include /\d\./.test(str) or
return "Invalid format"
else
slice after .
template `$ slice variable

/^[0-9]\./
*/
