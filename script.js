// Mode Toggle
const modeSwitch = document.getElementById('mode-switch');
const body = document.body;
const header = document.getElementById('header');

modeSwitch.addEventListener('change', () => {
    if (modeSwitch.checked) {
        body.classList.remove('light-mode');
        body.classList.add('dark-mode');
    } else {
        body.classList.remove('dark-mode');
        body.classList.add('light-mode');
    }
    localStorage.setItem('mode', body.classList.value);
    header.classList.toggle('dark-mode', modeSwitch.checked);
});

// Load saved mode on page load
window.addEventListener('load', () => {
    const savedMode = localStorage.getItem('mode');
    if (savedMode && savedMode.includes('dark-mode')) {
        body.classList.add('dark-mode');
        modeSwitch.checked = true;
        header.classList.add('dark-mode');
    } else {
        body.classList.add('light-mode');
    }
});

// Scroll Effects
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
});

// === Auto-load Zykie Pabelonia's Grades ===
window.addEventListener('load', () => {
    // ✅ Use CORS-safe API proxy for local testing
    const apiURL = 'https://api.allorigins.win/raw?url=' + encodeURIComponent('http://class-grades-cs.mywebcommunity.org/grades_api.php');
    const targetID = '2340058';
    const targetName = 'PABELONIA';

    // --- FETCH (AJAX) for Midterm Grade ---
    fetch(apiURL)
        .then(response => {
            if (!response.ok) throw new Error('Network error');
            return response.text();
        })
        .then(str => {
            const xml = new window.DOMParser().parseFromString(str, "text/xml");
            const students = xml.getElementsByTagName("student");
            let found = false;
            for (let i = 0; i < students.length; i++) {
                const id = students[i].getElementsByTagName("student_id")[0].textContent;
                const lastname = students[i].getElementsByTagName("student_lastname")[0].textContent;
                if (id === targetID && lastname === targetName) {
                    const midterm = students[i].getElementsByTagName("midterm_grade")[0].textContent;
                    document.getElementById("midterm-grade").textContent = `Midterm Grade: ${midterm}`;
                    found = true;
                    break;
                }
            }
            if (!found) {
                document.getElementById("midterm-grade").textContent = "Midterm Grade: Not found.";
            }
        })
        .catch(error => {
            document.getElementById("midterm-grade").textContent = `Error fetching midterm grade: ${error.message}`;
        });

    // --- XMLHttpRequest for Final Grade ---
    const xhr = new XMLHttpRequest();
    xhr.open('GET', apiURL, true);
    xhr.onreadystatechange = function() {
        if (xhr.readyState === 4) {
            if (xhr.status === 200) {
                try {
                    const parser = new DOMParser();
                    const xml = parser.parseFromString(xhr.responseText, "text/xml");
                    const students = xml.getElementsByTagName("student");
                    let found = false;
                    for (let i = 0; i < students.length; i++) {
                        const id = students[i].getElementsByTagName("student_id")[0].textContent;
                        const lastname = students[i].getElementsByTagName("student_lastname")[0].textContent;
                        if (id === targetID && lastname === targetName) {
                            const finalGrade = students[i].getElementsByTagName("final_grade")[0].textContent;
                            document.getElementById("final-grade").textContent = `Final Grade: ${finalGrade}`;
                            found = true;
                            break;
                        }
                    }
                    if (!found) {
                        document.getElementById("final-grade").textContent = "Final Grade: Not found.";
                    }
                } catch (e) {
                    document.getElementById("final-grade").textContent = "Error parsing final grade.";
                }
            } else {
                document.getElementById("final-grade").textContent = `Error loading final grade (status ${xhr.status})`;
            }
        }
    };
    xhr.send();
});
