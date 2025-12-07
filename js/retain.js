document.addEventListener('DOMContentLoaded', () => {
    'use strict';

    const STORAGE_KEY = 'notes';

    const storage = {
        init() {
            if (!localStorage.getItem(STORAGE_KEY)) {
                localStorage.setItem(STORAGE_KEY, JSON.stringify([]));
            }
        },
        read() {
            try {
                const raw = localStorage.getItem(STORAGE_KEY);
                if (!raw) {
                    return [];
                }

                const notes = JSON.parse(raw);
                return Array.isArray(notes) ? notes : [];
            } catch (err) {
                // Reset corrupted storage to a safe empty state.
                localStorage.setItem(STORAGE_KEY, JSON.stringify([]));
                return [];
            }
        },
        write(notes) {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(notes));
        },
        add(note) {
            const notes = this.read();
            notes.push(note);
            this.write(notes);
        }
    };

    const octopus = {
        addNewNote(noteStr) {
            const content = (noteStr || '').trim();
            if (!content) {
                return;
            }

            storage.add({ content });
            view.render();
        },

        getNotes() {
            return storage.read();
        },

        init() {
            storage.init();
            view.init();
        }
    };

    const view = {
        init() {
            this.noteList = document.getElementById('notes');
            this.newNoteForm = document.getElementById('new-note-form');
            this.newNoteContent = document.getElementById('new-note-content');

            if (this.newNoteForm) {
                this.newNoteForm.addEventListener('submit', (event) => {
                    event.preventDefault();
                    octopus.addNewNote(this.newNoteContent ? this.newNoteContent.value : '');
                    if (this.newNoteContent) {
                        this.newNoteContent.value = '';
                    }
                });
            }

            this.render();
        },

        render() {
            if (!this.noteList) {
                return;
            }

            const notes = octopus.getNotes();
            this.noteList.innerHTML = '';

            const fragment = document.createDocumentFragment();
            notes.forEach((note) => {
                const li = document.createElement('li');
                li.className = 'note';
                li.textContent = note.content;
                fragment.appendChild(li);
            });

            this.noteList.appendChild(fragment);
        }
    };

    octopus.init();
});