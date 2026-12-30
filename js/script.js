const title = document.getElementById("title");
const note = document.getElementById("note");
const save = document.getElementById("save");
const notes = document.getElementById("notes");
const search = document.getElementById("search");

let data = JSON.parse(localStorage.getItem("notes") || "[]");

function showNotes() {
    notes.innerHTML = "";

    data.forEach((item, index) => {
        const value = search.value.toLowerCase();

        if (!(item.title + " " + item.note).toLowerCase().includes(value)) {
            return;
        }

        const div = document.createElement("div");
        div.className = "note-card";

        const h3 = document.createElement("h3");
        const p = document.createElement("p");

        h3.textContent = item.title;
        p.textContent = item.note;

        const edit = document.createElement("button");
        edit.textContent = "Edit";

        edit.onclick = function() {
            const t = prompt("Edit Title", item.title);
            if (t === null) return;

            const n = prompt("Edit Note", item.note);
            if (n === null) return;

            if (t.trim() && n.trim()) {
                data[index].title = t;
data[index].note = n;
                storeNotes();
            }
        };

        const del = document.createElement("button");
        del.textContent = "Delete";

        del.onclick = function() {
            if (confirm("Delete this note?")) {
                data.splice(index, 1);
                storeNotes();
            }
        };

       const date = document.createElement("small");
	date.textContent = item.date || "Old Note";

	div.append(h3, p, date, edit, del);
        notes.appendChild(div);
    });
}

function storeNotes() {
    localStorage.setItem("notes", JSON.stringify(data));
    showNotes();
}

save.onclick = function() {
    if (title.value.trim() && note.value.trim()) {
        data.push({
            title: title.value,
            note: note.value,
	date: new Date().toLocaleString("en-IN")
        });

        title.value = "";
        note.value = "";
        storeNotes();
    } else {
        alert("Enter title and note");
    }
};

search.oninput = showNotes;

showNotes();
const theme = document.getElementById("theme");

if (localStorage.getItem("theme") === "light") {
    document.body.classList.add("light");
}

theme.onclick = function() {
    document.body.classList.toggle("light");

    if (document.body.classList.contains("light")) {
        localStorage.setItem("theme", "light");
    } else {
        localStorage.setItem("theme", "dark");
    }
};
if ("serviceWorker" in navigator) {
    navigator.serviceWorker.register("./sw.js")
    .then(() => {
        console.log("Offline Mode Ready");
    })
    .catch(error => {
        console.log(error);
    });
}
