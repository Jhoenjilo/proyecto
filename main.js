// JavaScript para manejar la navegación entre pantallas y simular la API
        document.addEventListener('DOMContentLoaded', () => {
            const navLinks = document.querySelectorAll('nav a');
            navLinks.forEach(link => {
                link.addEventListener('click', (event) => {
                    event.preventDefault();
                    const screenId = link.getAttribute('data-screen');
                    showScreen(screenId);
                });
            });
        });

        function showScreen(screenId) {
            const screens = document.querySelectorAll('.screen');
            screens.forEach(screen => {
                screen.classList.remove('active');
            });
            const targetScreen = document.getElementById(screenId);
            if (targetScreen) {
                targetScreen.classList.add('active');
            }
        }

        // Simulación de llamada a API para la sección "Mis Cursos"
        function loadRegisteredCourses() {
            console.log("Simulando llamada a API para obtener cursos registrados...");
            // Esta función podría hacer un fetch a una API real
            // fetch('https://api.ejemplo.com/cursos_registrados')
            //     .then(response => response.json())
            //     .then(data => {
            //         const courseListDiv = document.getElementById('cursos-registrados');
            //         courseListDiv.innerHTML = '';
            //         data.forEach(course => {
            //             const courseItem = document.createElement('div');
            //             courseItem.classList.add('card', 'course-item');
            //             courseItem.innerHTML = `<h3>${course.title}</h3><p>${course.description}</p>`;
            //             courseListDiv.appendChild(courseItem);
            //         });
            //     });
        }