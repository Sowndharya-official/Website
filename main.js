// main.js
// Import the database connection we created
import { db } from "./firebase.js";
import { collection, addDoc } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

const saveBtn = document.getElementById('saveBtn');
const nameInput = document.getElementById('nameInput');

saveBtn.addEventListener('click', async () => {
    const nameValue = nameInput.value;

    try {
        // 'users' is the name of the collection (like a folder in the DB)
        // addDoc automatically creates a new document with a unique ID
        const docRef = await addDoc(collection(db, "users"), {
            name: nameValue,
            timestamp: new Date()
        });
        console.log("Document written with ID: ", docRef.id);
        alert("Data saved to backend!");
    } catch (e) {
        console.error("Error adding document: ", e);
        alert("Error saving data");
    }
});