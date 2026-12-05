async function saveNote() {
    const input = document.getElementById("noteInput");
    const content = input.value.trim();

    if (!content) {
        alert("Please write a note!");
        return;
    }

    const response = await fetch("/notes", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ content: content })
    });

    const result = await response.json();

    if (response.ok) {
        input.value = "";
        alert(result.message);
        loadNotes();
    } else {
        alert(result.error);
    }
}

async function loadNotes() {
    const response = await fetch("/notes");
    const notes = await response.json();

    const list = document.getElementById("notesList");
    list.innerHTML = "";

    notes.forEach(note => {
        const div = document.createElement("div");
        div.className = "note";
        div.textContent = note.content;
        list.appendChild(div);
    });
}

loadNotes();