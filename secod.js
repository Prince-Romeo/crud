const submit = document.getElementById("button");

let arr = JSON.parse(localStorage.getItem("userdata")) || [];

let editindex = null;

dataShow()

submit.addEventListener("click", function (e) {
    e.preventDefault()


    const firstName = document.getElementById("Firstname");
    const lastName = document.getElementById("Lastname");
    const email = document.getElementById("email");
    const PassWord = document.getElementById("Password");

    let userobj = {
        f_Name: firstName.value.trim(),
        l_Name: lastName.value.trim(),
        e_mail: email.value.trim(),
        Pass_Word: PassWord.value.trim()
    }

        
    arr.unshift(userobj);
    localStorage.setItem("userdata", JSON.stringify(arr));
    dataShow()


    firstName.value = "";
    lastName.value = "";
    email.value = "";
    PassWord.value = "";

})
datauser
function dataShow() {

    let datauser = ""
    arr.forEach((el, i) => {
        datauser += `
    <tr>
        <td>${i + 1}</td>
        <td>${el.f_Name}</td>
        <td>${el.l_Name}</td>
        <td>${el.e_mail}</td>
        <td>${el.Pass_Word}</td>
        <td>
        <button id="tod" onclick="detleteitem(${i})">DELETE</button>
        <button id="tips" onclick="Editdata(${i})">EDIT</button>
        </td>
      </tr>
        `
    });

    tabledata.innerHTML = datauser


}


function detleteitem(i) {
    if (!confirm("kya soure hai delete karne ke liyea")) return;

    arr.splice(i, 1);
    localStorage.setItem("userdata", JSON.stringify(arr));

    dataShow();
}
function Editdata(i) {

    editindex = i;

    const obj = arr[i];
    document.getElementById("Firstname").value = obj.f_Name;
    document.getElementById("Lastname").value = obj.l_Name;
    document.getElementById("email").value = obj.e_mail;
    document.getElementById("Password").value = obj.Pass_Word;

    submit.innerText = "EDIT";
    dataShow();
}
