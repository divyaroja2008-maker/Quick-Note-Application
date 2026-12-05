
from flask import Flask, render_template, request, jsonify
import sqlite3
import os
from flask_cors import CORS

app = Flask(__name__)

# Allow GitHub Pages to connect to Render
CORS(app, origins=[
    "https://divyaroja2008-maker.github.io"
])

DB_PATH = os.path.join(app.root_path, "notes.db")


def get_db():
    conn = sqlite3.connect(DB_PATH)
    conn.row_factory = sqlite3.Row

    conn.execute("""
        CREATE TABLE IF NOT EXISTS notes (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            content TEXT NOT NULL
        )
    """)

    return conn


@app.route("/")
def home():
    return render_template("index.html")


@app.route("/notes", methods=["GET"])
def get_notes():
    conn = get_db()

    notes = conn.execute(
        "SELECT * FROM notes ORDER BY id DESC"
    ).fetchall()

    conn.close()

    return jsonify([dict(note) for note in notes])


@app.route("/notes", methods=["POST"])
def save_note():
    data = request.get_json(silent=True) or {}
    content = data.get("content", "").strip()

    if not content:
        return jsonify({"error": "Empty note"}), 400

    conn = get_db()

    conn.execute(
        "INSERT INTO notes (content) VALUES (?)",
        (content,)
    )

    conn.commit()
    conn.close()

    return jsonify({
        "message": "Note saved successfully!"
    }), 200


if __name__ == "__main__":
    app.run(debug=True)
