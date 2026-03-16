import { initializeApp } from "https://www.gstatic.com/firebasejs/12.10.0/firebase-app.js";
import { getFirestore, doc, setDoc, addDoc,collection,getDocs, updateDoc ,deleteDoc } from "https://www.gstatic.com/firebasejs/12.10.0/firebase-firestore.js";

  const firebaseConfig = {
    apiKey: "AIzaSyB61VvyuqLZr8jkiGfwM8oYyzP9gAe6AiI",
    authDomain: "project-1-fe5e0.firebaseapp.com",
    projectId: "project-1-fe5e0",
    storageBucket: "project-1-fe5e0.firebasestorage.app",
    messagingSenderId: "160941488810",
    appId: "1:160941488810:web:802923741d965272ba6ed3",
    measurementId: "G-VSEYT27THX"
  };

  // Initialize Firebase
  const app = initializeApp(firebaseConfig);
  console.log("initialized App", app);
  
  
const db = getFirestore(app);
console.log("db=>",db);

var addbtn = document.getElementById("addBtn");
var quoteList = document.getElementById("quoteList");
addbtn.addEventListener("click", addQuote);

var quoteInput = document.getElementById("quoteInput");

const quoteCollection = collection(db, "quotes")

async function addQuote() {

if(quoteInput.value.trim() === ""){
  showPopup("⚠ Please enter a quote first");
  return;
}

await addDoc(quoteCollection, {
  quote: quoteInput.value
});

showPopup("✅ Quote Added Successfully");

quoteInput.value = "";
getQuote();

}

async function getQuote(quote) {
  quoteList.innerHTML =  " "
  const querySnapshot = await getDocs(quoteCollection);
querySnapshot.forEach((doc) => {
  console.log(doc.id, " => ", doc.data().quote);
  const li = document.createElement("li");

  li.textContent = doc.data().quote + " " 

  const editBtn = document.createElement("button");
  editBtn.textContent = "Edit"
  editBtn.addEventListener("click", function(){
    editQuote(doc.id,doc.data().quote)
  });

  const dltBtn = document.createElement("button");
  dltBtn.textContent = "Delete";
   dltBtn.addEventListener("click", function(){
    deleteQuote(doc.id,doc.data().quote)
  })

  li.appendChild(editBtn)
  li.appendChild(dltBtn)
  quoteList.appendChild(li)
});

}
getQuote();

async function editQuote(id,oldQuote) {
  const newQuote = prompt("Enter a quote",oldQuote);

  if(newQuote){
    await updateDoc(doc(db,"quotes",id),{
      quote : newQuote
    });

    showPopup("✔ Quote Updated Successfully");
    getQuote();
  }
}

// deleteQuote

async function deleteQuote(id) {

  const confirmDelete = confirm("Are you sure you want to delete?");

  if(confirmDelete){
    await deleteDoc(doc(db,"quotes",id));

    showPopup("✔  Quote Deleted Successfully");
    getQuote();
  }
}

// popup code
const popup = document.getElementById("popup");
const popupText = document.getElementById("popupText");
const closeBtn = document.getElementById("closeBtn");

function showPopup(message){
  popupText.innerText = message;
  popup.classList.add("active");
}

closeBtn.addEventListener("click", function(){
  popup.classList.remove("active");
});