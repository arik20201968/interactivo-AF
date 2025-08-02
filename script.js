const quizData = [
            {
                question: "¿En qué situaciones ocurre la conducta?",
                options: [
                    { text: "e-Discriminativo-ex", correct: true, category: "Ed-externo" },
                    { text: "e-Reforzador-ex", correct: false, category: "Er-externo" },
                    { text: "resp-Fisiológica", correct: false, category: "R-fisiologico" },
                    { text: "e-Discriminativo-in", correct: false, category: "Ed-interno" },
                    { text: "resp-Cognitiva", correct: false, category: "R-cognitivo" },
                    { text: "resp-Emocional", correct: false, category: "R-emocional" },
                    { text: "resp-Conductual", correct: false, category: "R-conductual" },
                    { text: "e-Reforzador-in", correct: false, category: "Er-interno" }
                ],
                explanation: "Los estímulos discriminativos externos son las situaciones o señales en el entorno que preceden a la conducta."
            },
            {
                question: "¿Cuándo ocurre la misma?",
                options: [
                    { text: "e-Discriminativo-ex", correct: true, category: "Ed-externo" }, // Asumiendo que se refiere a tiempo/situación
                    { text: "e-Reforzador-ex", correct: false, category: "Er-externo" },
                    { text: "resp-Fisiológica", correct: false, category: "R-fisiologico" },
                    { text: "e-Discriminativo-in", correct: false, category: "Ed-interno" },
                    { text: "resp-Cognitiva", correct: false, category: "R-cognitivo" },
                    { text: "resp-Emocional", correct: false, category: "R-emocional" },
                    { text: "resp-Conductual", correct: false, category: "R-conductual" },
                    { text: "e-Reforzador-in", correct: false, category: "Er-interno" }
                ],
                explanation: "La pregunta '¿Cuándo ocurre la misma?' se refiere al tiempo o momento en que aparece la conducta, lo cual está relacionado con los estímulos discriminativos (externos o internos) que la señalan. En este contexto, a menudo se relaciona con Ed Externo."
            },
            {
                question: "¿Dónde ocurre la misma?",
                options: [
                    { text: "e-Discriminativo-ex", correct: true, category: "Ed-externo" },
                    { text: "e-Reforzador-ex", correct: false, category: "Er-externo" },
                    { text: "resp-Fisiológica", correct: false, category: "R-fisiologico" },
                    { text: "e-Discriminativo-in", correct: false, category: "Ed-interno" },
                    { text: "resp-Cognitiva", correct: false, category: "R-cognitivo" },
                    { text: "resp-Emocional", correct: false, category: "R-emocional" },
                    { text: "resp-Conductual", correct: false, category: "R-conductual" },
                    { text: "e-Reforzador-in", correct: false, category: "Er-interno" }
                ],
                explanation: "La pregunta '¿Dónde ocurre la misma?' se refiere al lugar o contexto físico donde se presenta la conducta, lo cual forma parte de los estímulos discriminativos externos."
            },
            {
                question: "¿Qué te decías antes de que ocurra la conducta?",
                options: [
                    { text: "e-Discriminativo-ex", correct: false, category: "Ed-externo" },
                    { text: "e-Reforzador-ex", correct: false, category: "Er-externo" },
                    { text: "resp-Fisiológica", correct: false, category: "R-fisiologico" },
                    { text: "e-Discriminativo-in", correct: true, category: "Ed-interno" },
                    { text: "resp-Cognitiva", correct: false, category: "R-cognitivo" },
                    { text: "resp-Emocional", correct: false, category: "R-emocional" },
                    { text: "resp-Conductual", correct: false, category: "R-conductual" },
                    { text: "e-Reforzador-in", correct: false, category: "Er-interno" }
                ],
                explanation: "Los pensamientos o diálogos internos que ocurren antes de la conducta son considerados estímulos discriminativos internos."
            },
            {
                question: "¿Anticipaste  lo que podría suceder?",
                options: [
                    { text: "e-Discriminativo-ex", correct: false, category: "Ed-externo" },
                    { text: "e-Reforzador-ex", correct: false, category: "Er-externo" },
                    { text: "resp-Fisiológica", correct: false, category: "R-fisiologico" },
                    { text: "e-Discriminativo-in", correct: true, category: "Ed-interno" },
                    { text: "resp-Cognitiva", correct: false, category: "R-cognitivo" },
                    { text: "resp-Emocional", correct: false, category: "R-emocional" },
                    { text: "resp-Conductual", correct: false, category: "R-conductual" },
                    { text: "e-Reforzador-in", correct: false, category: "Er-interno" }
                ],
                explanation: "La anticipación de un evento implica pensamientos o procesos cognitivos internos que actúan como estímulos discriminativos internos."
            },
            {
                question: "¿Qué te decías? (en el momento)", // Ajustado para diferenciar de 'antes'
                options: [
                    { text: "e-Discriminativo-ex", correct: false, category: "Ed-externo" },
                    { text: "e-Reforzador-ex", correct: false, category: "Er-externo" },
                    { text: "resp-Fisiológica", correct: false, category: "R-fisiologico" },
                    { text: "e-Discriminativo-in", correct: false, category: "Ed-interno" }, // Si es "en el momento" es R.Cognitivo
                    { text: "resp-Cognitiva", correct: true, category: "R-cognitivo" },
                    { text: "resp-Emocional", correct: false, category: "R-emocional" },
                    { text: "resp-Conductual", correct: false, category: "R-conductual" },
                    { text: "e-Reforzador-in", correct: false, category: "Er-interno" }
                ],
                explanation: "El diálogo interno o los pensamientos que ocurren *durante* la situación se consideran parte de la respuesta cognitiva."
            },
            {
                question: "¿Qué sensaciones corporales tuviste?",
                options: [
                    { text: "e-Discriminativo-ex", correct: false, category: "Ed-externo" },
                    { text: "e-Reforzador-ex", correct: false, category: "Er-externo" },
                    { text: "resp-Fisiológica", correct: true, category: "R-fisiologico" },
                    { text: "e-Discriminativo-in", correct: false, category: "Ed-interno" },
                    { text: "resp-Cognitiva", correct: false, category: "R-cognitivo" },
                    { text: "resp-Emocional", correct: false, category: "R-emocional" },
                    { text: "resp-Conductual", correct: false, category: "R-conductual" },
                    { text: "e-Reforzador-in", correct: false, category: "Er-interno" }
                ],
                explanation: "Las sensaciones corporales (como taquicardia, sudoración, tensión muscular) son resp-Fisiológica."
            },
            {
                question: "¿Qué sentías en tu cuerpo?",
                options: [
                    { text: "e-Discriminativo-ex", correct: false, category: "Ed-externo" },
                    { text: "e-Reforzador-ex", correct: false, category: "Er-externo" },
                    { text: "resp-Fisiológica", correct: true, category: "R-fisiologico" },
                    { text: "e-Discriminativo-in", correct: false, category: "Ed-interno" },
                    { text: "resp-Cognitiva", correct: false, category: "R-cognitivo" },
                    { text: "resp-Emocional", correct: false, category: "R-emocional" },
                    { text: "resp-Conductual", correct: false, category: "R-conductual" },
                    { text: "e-Reforzador-in", correct: false, category: "Er-interno" }
                ],
                explanation: "Las sensaciones físicas o corporales son manifestaciones de la resp-Fisiológica."
            },
            {
                question: "¿Qué emoción tuviste en ese momento?",
                options: [
                    { text: "e-Discriminativo-ex", correct: false, category: "Ed-externo" },
                    { text: "e-Reforzador-ex", correct: false, category: "Er-externo" },
                    { text: "resp-Fisiológica", correct: false, category: "R-fisiologico" },
                    { text: "e-Discriminativo-in", correct: false, category: "Ed-interno" },
                    { text: "resp-Cognitiva", correct: false, category: "R-cognitivo" },
                    { text: "resp-Emocional", correct: true, category: "R-emocional" },
                    { text: "resp-Conductual", correct: false, category: "R-conductual" },
                    { text: "e-Reforzador-in", correct: false, category: "Er-interno" }
                ],
                explanation: "Las emociones experimentadas en un momento dado son resp-Emocional."
            },
            {
                question: "¿En qué nivel de intensidad (emoción)?",
                options: [
                    { text: "e-Discriminativo-ex", correct: false, category: "Ed-externo" },
                    { text: "e-Reforzador-ex", correct: false, category: "Er-externo" },
                    { text: "resp-Fisiológica", correct: false, category: "R-fisiologico" },
                    { text: "e-Discriminativo-in", correct: false, category: "Ed-interno" },
                    { text: "resp-Cognitiva", correct: false, category: "R-cognitivo" },
                    { text: "resp-Emocional", correct: true, category: "R-emocional" },
                    { text: "resp-Conductual", correct: false, category: "R-conductual" },
                    { text: "e-Reforzador-in", correct: false, category: "Er-interno" }
                ],
                explanation: "La intensidad de una emoción es una característica de la resp-Emocional."
            },
            {
                question: "¿Qué pensabas en ese momento?",
                options: [
                    { text: "e-Discriminativo-ex", correct: false, category: "Ed-externo" },
                    { text: "e-Reforzador-ex", correct: false, category: "Er-externo" },
                    { text: "resp-Fisiológica", correct: false, category: "R-fisiologico" },
                    { text: "e-Discriminativo-in", correct: false, category: "Ed-interno" },
                    { text: "resp-Cognitiva", correct: true, category: "R-cognitivo" },
                    { text: "resp-Emocional", correct: false, category: "R-emocional" },
                    { text: "resp-Conductual", correct: false, category: "R-conductual" },
                    { text: "e-Reforzador-in", correct: false, category: "Er-interno" }
                ],
                explanation: "Los pensamientos, interpretaciones o cogniciones que ocurren durante o después de la conducta son resp-Cognitiva."
            },
            {
                question: "¿Qué pasaba por tu mente?",
                options: [
                    { text: "e-Discriminativo-ex", correct: false, category: "Ed-externo" },
                    { text: "e-Reforzador-ex", correct: false, category: "Er-externo" },
                    { text: "resp-Fisiológica", correct: false, category: "R-fisiologico" },
                    { text: "e-Discriminativo-in", correct: false, category: "Ed-interno" },
                    { text: "resp-Cognitiva", correct: true, category: "R-cognitivo" },
                    { text: "resp-Emocional", correct: false, category: "R-emocional" },
                    { text: "resp-Conductual", correct: false, category: "R-conductual" },
                    { text: "e-Reforzador-in", correct: false, category: "Er-interno" }
                ],
                explanation: "El contenido mental o los pensamientos son resp-Cognitiva."
            },
            {
                question: "¿Qué hiciste en ese momento?",
                options: [
                    { text: "e-Discriminativo-ex", correct: false, category: "Ed-externo" },
                    { text: "e-Reforzador-ex", correct: false, category: "Er-externo" },
                    { text: "resp-Fisiológica", correct: false, category: "R-fisiologico" },
                    { text: "e-Discriminativo-in", correct: false, category: "Ed-interno" },
                    { text: "resp-Cognitiva", correct: false, category: "R-cognitivo" },
                    { text: "resp-Emocional", correct: false, category: "R-emocional" },
                    { text: "resp-Conductual", correct: true, category: "R-conductual" },
                    { text: "e-Reforzador-in", correct: false, category: "Er-interno" }
                ],
                explanation: "Las acciones o comportamientos observables son resp-Conductual."
            },
            {
                question: "¿Saliste del lugar o lo evitaste?",
                options: [
                    { text: "e-Discriminativo-ex", correct: false, category: "Ed-externo" },
                    { text: "e-Reforzador-ex", correct: false, category: "Er-externo" },
                    { text: "resp-Fisiológica", correct: false, category: "R-fisiologico" },
                    { text: "e-Discriminativo-in", correct: false, category: "Ed-interno" },
                    { text: "resp-Cognitiva", correct: false, category: "R-cognitivo" },
                    { text: "resp-Emocional", correct: false, category: "R-emocional" },
                    { text: "resp-Conductual", correct: true, category: "R-conductual" },
                    { text: "e-Reforzador-in", correct: false, category: "Er-interno" }
                ],
                explanation: "Evitar o escapar de una situación son resp-Conductual."
            },
            {
                question: "¿Consumía alguna sustancia?",
                options: [
                    { text: "e-Discriminativo-ex", correct: false, category: "Ed-externo" },
                    { text: "e-Reforzador-ex", correct: false, category: "Er-externo" },
                    { text: "resp-Fisiológica", correct: false, category: "R-fisiologico" },
                    { text: "e-Discriminativo-in", correct: false, category: "Ed-interno" },
                    { text: "resp-Cognitiva", correct: false, category: "R-cognitivo" },
                    { text: "resp-Emocional", correct: false, category: "R-emocional" },
                    { text: "resp-Conductual", correct: true, category: "R-conductual" },
                    { text: "e-Reforzador-in", correct: false, category: "Er-interno" }
                ],
                explanation: "El consumo de sustancias es una resp-Conductual."
            },
            {
                question: "¿Qué te dijeron los demás?",
                options: [
                    { text: "e-Discriminativo-ex", correct: false, category: "Ed-externo" },
                    { text: "e-Reforzador-ex", correct: true, category: "Er-externo" },
                    { text: "resp-Fisiológica", correct: false, category: "R-fisiologico" },
                    { text: "e-Discriminativo-in", correct: false, category: "Ed-interno" },
                    { text: "resp-Cognitiva", correct: false, category: "R-cognitivo" },
                    { text: "resp-Emocional", correct: false, category: "R-emocional" },
                    { text: "resp-Conductual", correct: false, category: "R-conductual" },
                    { text: "e-Reforzador-in", correct: false, category: "Er-interno" }
                ],
                explanation: "Las reacciones o comentarios de otras personas después de la conducta son estímulos reforzadores externos."
            },
            {
                question: "¿Qué ocurrió después?",
                options: [
                    { text: "e-Discriminativo-ex", correct: false, category: "Ed-externo" },
                    { text: "e-Reforzador-ex", correct: true, category: "Er-externo" }, // Generalmente, consecuencias externas
                    { text: "resp-Fisiológica", correct: false, category: "R-fisiologico" },
                    { text: "e-Discriminativo-in", correct: false, category: "Ed-interno" },
                    { text: "resp-Cognitiva", correct: false, category: "R-cognitivo" },
                    { text: "resp-Emocional", correct: false, category: "R-emocional" },
                    { text: "resp-Conductual", correct: false, category: "R-conductual" },
                    { text: "e-Reforzador-in", correct: true, category: "Er-interno" } // Podría ser interno si es "¿cómo te sentiste después?"
                ],
                explanation: "Las consecuencias externas o los eventos que siguen a la conducta son estímulos reforzadores externos. Si se refiere a consecuencias internas, sería Er Interno."
            },
            {
                question: "¿Algo importante te dijeron o hicieron los demás?",
                options: [
                    { text: "e-Discriminativo-ex", correct: false, category: "Ed-externo" },
                    { text: "e-Reforzador-ex", correct: true, category: "Er-externo" },
                    { text: "resp-Fisiológica", correct: false, category: "R-fisiologico" },
                    { text: "e-Discriminativo-in", correct: false, category: "Ed-interno" },
                    { text: "resp-Cognitiva", correct: false, category: "R-cognitivo" },
                    { text: "resp-Emocional", correct: false, category: "R-emocional" },
                    { text: "resp-Conductual", correct: false, category: "R-conductual" },
                    { text: "e-Reforzador-in", correct: false, category: "Er-interno" }
                ],
                explanation: "Las interacciones sociales que actúan como consecuencias de la conducta son estímulos reforzadores externos."
            },
            {
                question: "¿Cómo te sentiste después?",
                options: [
                    { text: "e-Discriminativo-ex", correct: false, category: "Ed-externo" },
                    { text: "e-Reforzador-ex", correct: false, category: "Er-externo" },
                    { text: "resp-Fisiológica", correct: false, category: "R-fisiologico" },
                    { text: "e-Discriminativo-in", correct: false, category: "Ed-interno" },
                    { text: "resp-Cognitiva", correct: false, category: "R-cognitivo" },
                    { text: "resp-Emocional", correct: false, category: "R-emocional" }, // Si es la emoción sentida *después* como consecuencia
                    { text: "resp-Conductual", correct: false, category: "R-conductual" },
                    { text: "e-Reforzador-in", correct: true, category: "Er-interno" } // Esta es la más adecuada para "sentimientos post-conducta" como reforzadores
                ],
                explanation: "Las sensaciones o estados internos (como alivio, satisfacción, culpa) que ocurren después de la conducta y la refuerzan o castigan son estímulos reforzadores internos."
            },
            {
                question: "¿Qué pensaste después?",
                options: [
                    { text: "e-Discriminativo-ex", correct: false, category: "Ed-externo" },
                    { text: "e-Reforzador-ex", correct: false, category: "Er-externo" },
                    { text: "resp-Fisiológica", correct: false, category: "R-fisiologico" },
                    { text: "e-Discriminativo-in", correct: false, category: "Ed-interno" },
                    { text: "resp-Cognitiva", correct: false, category: "R-cognitivo" }, // Si es solo el pensamiento
                    { text: "resp-Emocional", correct: false, category: "R-emocional" },
                    { text: "resp-Conductual", correct: false, category: "R-conductual" },
                    { text: "e-Reforzador-in", correct: true, category: "Er-interno" } // Si el pensamiento actúa como reforzador/castigo
                ],
                explanation: "Los pensamientos o interpretaciones que actúan como consecuencias internas de la conducta, reforzándola o castigándola, son estímulos reforzadores internos."
            }
        ];

        let currentQuestion = 0;
        let score = 0;
        let quizQuestions = [];
        let wrongQuestions = [];
        let currentQuestionData = null;

        const quizContainer = document.getElementById('quiz');
        const resultsContainer = document.getElementById('results');
        const questionTextElement = document.getElementById('question-text');
        const optionsContainer = document.getElementById('options');

        const currentQuestionDisplay = document.getElementById('current-question');
        const totalQuestionsDisplay = document.getElementById('total-questions');
        const scoreDisplay = document.getElementById('score');
        const progressBar = document.getElementById('progress');
        const finalScoreDisplay = document.getElementById('final-score');
        const finalTotalDisplay = document.getElementById('final-total');
        const restartButton = document.getElementById('restart-btn');
        const reviewButton = document.getElementById('review-btn');
        const reviewContainer = document.getElementById('review-container');
        const reviewList = document.getElementById('review-list');

        const categoryColors = {
            'Ed-externo': '#3498db', 'Er-externo': '#e74c3c', 'R-fisiologico': '#2ecc71',
            'Ed-interno': '#9b59b6', 'R-cognitivo': '#f39c12', 'R-emocional': '#1abc9c',
            'R-conductual': '#34495e', 'Er-interno': '#e67e22'
        };

        function startQuiz() {
            currentQuestion = 0;
            score = 0;
            wrongQuestions = [];
            quizData.forEach(q => q.answeredCorrectly = false);
            quizQuestions = [...quizData].sort(() => Math.random() - 0.5);
            totalQuestionsDisplay.textContent = quizQuestions.length;
            scoreDisplay.textContent = score;
            quizContainer.style.display = 'block';
            resultsContainer.style.display = 'none';
            reviewContainer.style.display = 'none';
            reviewList.innerHTML = '';
            showQuestion();


            
        }



        function showQuestion() {
            progressBar.style.width = `${(currentQuestion / quizQuestions.length) * 100}%`;
            currentQuestionData = quizQuestions[currentQuestion];

            questionTextElement.textContent = currentQuestionData.question;
            questionTextElement.draggable = true;
            questionTextElement.style.opacity = '1';
            questionTextElement.style.cursor = 'grab';
            questionTextElement.setAttribute('tabindex', '0');
            questionTextElement.setAttribute('aria-grabbed', 'false');

            optionsContainer.innerHTML = '';

            // Dynamically generate fixedOptionsOrder from all unique categories in quizData
            const allCategories = new Set();
            quizData.forEach(q => {
                q.options.forEach(opt => allCategories.add(opt.category));
            });
            const fixedOptionsOrder = Array.from(allCategories).map(category => {
                // Find a corresponding text for the category from quizData (can be any option with that category)
                const sampleOption = quizData[0].options.find(opt => opt.category === category);
                return { text: sampleOption ? sampleOption.text : category, category: category };
            }).sort((a, b) => a.text.localeCompare(b.text)); // Sort alphabetically for consistent display

            fixedOptionsOrder.forEach(option => {
                const optionElement = document.createElement('div');
                optionElement.classList.add('option');
                optionElement.dataset.category = option.category; // Use category for identification
                optionElement.setAttribute('tabindex', '0');
                optionElement.setAttribute('aria-dropeffect', 'move');

                const categoryIcon = document.createElement('span');
                categoryIcon.classList.add('category-icon');
                categoryIcon.style.backgroundColor = categoryColors[option.category] || '#cccccc';

                const optionTextNode = document.createElement('span');
                optionTextNode.classList.add('option-text');
                optionTextNode.textContent = option.text;

                optionElement.appendChild(categoryIcon);
                optionElement.appendChild(optionTextNode);

                optionElement.addEventListener('dragover', handleDragOver);
                optionElement.addEventListener('dragenter', handleDragEnter);
                optionElement.addEventListener('dragleave', handleDragLeave);
                optionElement.addEventListener('drop', handleDrop);
                optionElement.addEventListener('keydown', handleKeyboardDrop);
                optionElement.addEventListener('focus', (e) => e.target.classList.add('focused-option'));
                optionElement.addEventListener('blur', (e) => e.target.classList.remove('focused-option'));

                optionsContainer.appendChild(optionElement);
            });
            currentQuestionDisplay.textContent = currentQuestion + 1;
        }

        // --- Drag and Drop Handlers ---
        let isQuestionGrabbed = false; // Track if question is "grabbed" by keyboard

        function handleDragStart(event) {
            if (event.target === questionTextElement) {
                event.dataTransfer.setData('text/plain', 'question'); // Indicate what's being dragged
                questionTextElement.classList.add('dragging');
                questionTextElement.setAttribute('aria-grabbed', 'true');
                // Clear previous feedback on options when a new drag starts
                const optionElements = optionsContainer.querySelectorAll('.option');
                optionElements.forEach(opt => opt.classList.remove('correct', 'wrong'));
            }
        }

        function handleDragEnd(event) {
            if (event.target === questionTextElement) {
                questionTextElement.classList.remove('dragging');
                questionTextElement.setAttribute('aria-grabbed', 'false');
            }
        }

        function handleKeyboardGrab(event) {
            if (event.key === ' ' || event.key === 'Enter') { // Space or Enter to "grab"
                event.preventDefault();
                if (event.target === questionTextElement && questionTextElement.draggable) {
                    isQuestionGrabbed = !isQuestionGrabbed;
                    questionTextElement.classList.toggle('dragging', isQuestionGrabbed);
                    questionTextElement.setAttribute('aria-grabbed', isQuestionGrabbed);
                    if (isQuestionGrabbed) {
                        // Announce to screen reader that item is grabbed
                        // For a real app, you'd use an ARIA live region
                        console.log("Question grabbed. Navigate to an option and press Space/Enter to drop.");
                    } else {
                        console.log("Question ungrabbed.");
                    }
                }
            }
        }

        function handleKeyboardDrop(event) {
            if ((event.key === ' ' || event.key === 'Enter') && isQuestionGrabbed) { // Space or Enter to "drop"
                event.preventDefault();
                const targetOption = event.target.closest('.option');
                if (targetOption) {
                    // Simulate a drop event
                    handleDrop({
                        preventDefault: () => {},
                        target: targetOption,
                        dataTransfer: { getData: () => 'question' }
                    });
                    isQuestionGrabbed = false; // Reset grabbed state
                    questionTextElement.classList.remove('dragging');
                    questionTextElement.setAttribute('aria-grabbed', 'false');
                }
            }
        }

        function handleDragOver(event) {
            event.preventDefault(); // Necessary to allow dropping
        }

        function handleDragEnter(event) {
            event.preventDefault();
            const targetOption = event.target.closest('.option');
            if (targetOption) {
                targetOption.classList.add('drag-over');
            }
        }

        function handleDragLeave(event) {
            const targetOption = event.target.closest('.option');
            if (targetOption) {
                targetOption.classList.remove('drag-over');
            }
        }

        function handleDrop(event) {
            event.preventDefault();
            const droppedOnElement = event.target.closest('.option');
            if (!droppedOnElement || !questionTextElement.draggable) return; // Do nothing if not on an option or q is answered

            droppedOnElement.classList.remove('drag-over');

            // Clear previous selections/feedback
            const allOptions = optionsContainer.querySelectorAll('.option');
            allOptions.forEach(opt => opt.classList.remove('correct', 'wrong'));

            const droppedCategory = droppedOnElement.dataset.category;
            const correctOptionData = currentQuestionData.options.find(opt => opt.correct);
            const isCorrect = correctOptionData.category === droppedCategory;

            if (isCorrect) {
                droppedOnElement.classList.add('correct');
                questionTextElement.draggable = false; // Question answered
                questionTextElement.style.opacity = '0.6';
                questionTextElement.style.cursor = 'default';

                if (!currentQuestionData.answeredCorrectly) {
                    score++;
                    scoreDisplay.textContent = score;
                    currentQuestionData.answeredCorrectly = true;
                }
                // Remove from wrongQuestions if it was there
                const wrongQuestionIndex = wrongQuestions.findIndex(item => item.question === currentQuestionData.question);
                if (wrongQuestionIndex !== -1) {
                    wrongQuestions.splice(wrongQuestionIndex, 1);
                }

                // Automáticamente pasar a la siguiente pregunta después de 1.5 segundos
                setTimeout(() => {
                    currentQuestion++;
                    if (currentQuestion < quizQuestions.length) {
                        showQuestion();
                    } else {
                        showResults();
                    }
                }, 1500);
            } else {
                droppedOnElement.classList.add('wrong');
                questionTextElement.draggable = false; // Disable dragging after a wrong attempt
                questionTextElement.style.opacity = '0.6';
                questionTextElement.style.cursor = 'default';

                // Add/update in wrongQuestions
                const existingWrongQuestion = wrongQuestions.find(item => item.question === currentQuestionData.question);
                const selectedOptionCategory = droppedCategory; // Store the category, not just the text
                if (!existingWrongQuestion) {
                    wrongQuestions.push({
                        question: currentQuestionData.question,
                        selectedAnswer: selectedOptionCategory,
                        correctAnswer: correctOptionData.category,
                        explanation: currentQuestionData.explanation || 'No hay explicación disponible.'
                    });
                } else {
                    existingWrongQuestion.selectedAnswer = selectedOptionCategory; // Update if they choose another wrong answer
                }

                // Automatically move to the next question after a short delay for wrong answers
                setTimeout(() => {
                    currentQuestion++;
                    if (currentQuestion < quizQuestions.length) {
                        showQuestion();
                    } else {
                        showResults();
                    }
                }, 1500); // Same delay as correct answers for consistency
            }
        }
        // Add dragstart and dragend to the question text element itself
        questionTextElement.addEventListener('dragstart', handleDragStart);
        questionTextElement.addEventListener('dragend', handleDragEnd);
        questionTextElement.addEventListener('keydown', handleKeyboardGrab);


        function showResults() {
            quizContainer.style.display = 'none';
            resultsContainer.style.display = 'block';
            finalScoreDisplay.textContent = score;
            finalTotalDisplay.textContent = quizQuestions.length;
            progressBar.style.width = '100%';
            reviewButton.disabled = wrongQuestions.length === 0;
        }

        function showReview() {
            reviewContainer.style.display = 'block';
            reviewList.innerHTML = '';
            if (wrongQuestions.length === 0) {
                reviewList.innerHTML = '<p>¡No hay errores para revisar! ¡Excelente trabajo!</p>';
                return;
            }
            wrongQuestions.forEach((item, index) => {
                const reviewItem = document.createElement('div');
                reviewItem.classList.add('review-item', 'wrong');
                reviewItem.innerHTML = `
                    <h4>${index + 1}. ${item.question}</h4>
                    <p><strong>Tu respuesta:</strong> <span style="color: var(--wrong-color);">${item.selectedAnswer}</span></p>
                    <p><strong>Respuesta correcta:</strong> <span style="color: var(--correct-color);">${item.correctAnswer}</span></p>
                    <p class="explanation">${item.explanation}</p>
                `;
                reviewList.appendChild(reviewItem);
            });
        }

        window.addEventListener('DOMContentLoaded', () => {
            startQuiz();
            restartButton.addEventListener('click', startQuiz);
            reviewButton.addEventListener('click', showReview);
        });