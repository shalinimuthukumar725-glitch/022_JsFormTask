
let Name=document.createElement("label");
Name.innerText="Name: ";
let input=document.createElement("input");
let br1=document.createElement("br")
let br2=document.createElement("br")
// document.body.append(Name,input,br1,br2)
input.style.marginLeft="37px"
Name.style.fontSize="30px"
input.style.width="205px"
input.style.borderRadius="8px"
input.style.borderColor="black"
input.style.padding="3px"

let age=document.createElement("label");
age.innerText="Age: ";
let input1=document.createElement("input");
let br3=document.createElement("br")
let br4=document.createElement("br")
// document.body.append(age,input1,br3,br4)
input1.style.marginLeft="58px"
age.style.fontSize="30px"
input1.style.padding="3px"
input1.style.width="205px"
input1.style.borderRadius="8px"
input1.style.borderColor="black"

let Email=document.createElement("label");
Email.innerText="Email: ";
let input2=document.createElement("input");
let br5=document.createElement("br")
let br6=document.createElement("br")
// document.body.append(Email,input2,br5,br6)
input2.style.marginLeft="37px"
Email.style.fontSize="30px"
input2.style.width="205px"
input2.style.borderRadius="8px"
input2.style.padding="3px"
input2.style.borderColor="black"

let Address=document.createElement("label");
Address.innerText="Address: ";
let input3=document.createElement("input");
let br7=document.createElement("br")
let br8=document.createElement("br")
// document.body.append(Address,input3,br7,br8)
input3.style.marginLeft="11px"
Address.style.fontSize="30px"
input3.style.width="205px"
input3.style.padding="3px"
input3.style.borderRadius="8px"
input3.style.borderColor="black"

let contact=document.createElement("label");
contact.innerText="Contact: ";
let input4=document.createElement("input");
let br9=document.createElement("br")
let br10=document.createElement("br")
// document.body.append(contact,input4,br9,br10)
input4.style.marginLeft="15px"
input4.style.padding="3px"
contact.style.fontSize="30px"
input4.style.width="205px"
input4.style.borderRadius="8px"
input4.style.borderColor="black"

let submit=document.createElement("button");
submit.innerText="Submit"
submit.style.fontSize="20px"
submit.style.padding="4px"
submit.style.textAlign="center"
submit.style.width="200px"
submit.style.borderRadius="8px"
submit.style.borderColor="black"
submit.style.color="blue"

let form=document.createElement("div");
form.style.width="40vw";
form.style.height="60vh";
form.style.border="2px solid black"
form.style.margin="50px 360px"
form.style.textAlign="center"
form.style.paddingTop="100px"
form.style.borderRadius="15px";

form.append(Name,input,br1,br2,age,input1,br3,br4,Email,input2,br5,br6,Address,input3,br7,br8,contact,input4,br9,br10,submit)
document.body.append(form)
 

