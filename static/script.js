const API_URL = "https://quick-note-application-wg6g.onrender.com/notes";

async function saveNote() {
    const input = document.getElementById("noteInput");
    const content = input.value.trim();

    if (!content) {
        alert("Please write a note!");
        return;
    }

    try {
        const response = await fetch(API_URL, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ content: content })
        });

        const result = await response.json();

        if (response.ok) {
            input.value = "";
            alert("Note saved successfully!");
            loadNotes();
        } else {
            alert(result.error || "Unable to save note.");
        }
    } catch (error) {
        alert("Connection error. Please try again.");
    }
}

async function loadNotes() {
    const list = document.getElementById("notesList");
    list.innerHTML = "Loading notes...";

    try {
        const response = await fetch(API_URL);
        const notes = await response.json();

        list.innerHTML = "";

        notes.forEach(note => {
            const div = document.createElement("div");
            div.className = "note";
            div.textContent = note.content;
            list.appendChild(div);
        });
    } catch (error) {
        list.textContent = "Unable to load notes.";
    }
}

loadNotes();
