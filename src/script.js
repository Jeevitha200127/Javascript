class contact
{
constructor(name,email,phone)
{
this.name=name;
this.email=email;
this.phone=phone;
}
details()
{
let {name,email,phone}=this;
return `${this.name} ${this.email} ${this.phone}`
}
}
function addcontact()
{
let name = document.getElementById("name").value.trim()
let email= document.getElementById("email").value.trim()
let phone = document.getElementById('phone').value.trim()

if(!name || !email || !phone){
              alert("please fill all the details!..")
              return;
}
            let obj = new contact(name,email,phone)
            document.getElementById("contactInfo").innerHTML=obj.details();
}