document
.getElementById("resourceForm")
.addEventListener("submit",function(e){

e.preventDefault();

const hospital=document.getElementById("hospital").value;
const beds=document.getElementById("beds").value;
const icu=document.getElementById("icu").value;
const ventilators=document.getElementById("ventilators").value;

fetch("/resources",{

method:"POST",

headers:{
"Content-Type":"application/json"
},

body:JSON.stringify({
hospital,
beds,
icu,
ventilators
})

})

.then(res=>res.json())
.then(data=>{

alert("Resource Updated Successfully");

document.getElementById("resourceForm").reset();

});

});