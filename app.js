                                    // chapter 43 to 48
        //   question no 01

// function showMsg(Message)
// {
//     alert(Message);
// }

        //   question no 02

// function deleteRow(button) 
// {
// var row = button.parentNode.parentNode;
// row.parentNode.removeChild(row);
// }

        //   question no 03

// function changeImage() 
// {
// document.getElementById("Images").src = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSRRcAYXee-1gbmRuN9Kk-evQXfzqSKXSxeCg&s";
// }
// function resetImage() 
// {
// document.getElementById("Images").src = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSzgL66PDjQXc3O6_vu3TKYme0KrMW3RQkKyA&s";
// }

        //   question no 04

// var counting = 0;
// function increase() 
// {
// count++;
// document.getElementById("count").innerText = count;
// }
// function decrease() {
// count--;
// document.getElementById("count").innerText = count;
// }

                        //  chapter 49 to 52

        //   question no 05

// function showData(event) 
// {
// event.preventDefault(); 
// var name = document.getElementById("name").value;
// var email = document.getElementById("email").value;
// var password = document.getElementById("password").value;
// ocument.getElementById("displayName").innerText = name;
// document.getElementById("displayEmail").innerText = email;
// document.getElementById("displayPassword").innerText = password;
// }

        //   question no 06

function toggleText() 
{
var moreText = document.getElementById("moreText");
var btn = document.getElementById("readMoreBtn");
if (moreText.style.display === "none") 
{
moreText.style.display = "inline";
btn.innerText = "Read Less";
} 
else 
{
moreText.style.display = "none";
btn.innerText = "Read More";
}
}


