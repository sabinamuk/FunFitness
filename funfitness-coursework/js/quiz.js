// Данные тренеров (дополняем существующих)
        const trainers = [
            {
                id: 1,
                name: "Константин Кочетов",
                specialty: ["силовые", "масса"],
                level: ["любитель", "профессиональный"],
                ageGroup: ["26-40", "40+"],
                description: "Сертифицированный тренер по бодибилдингу",
                experience: "15 лет",
                matchReason: "Отлично подходит для набора мышечной массы и силовых тренировок"
            },
            {
                id: 2,
                name: "Анастасия Вишнева",
                specialty: ["кардио", "похудение", "тонус"],
                level: ["начинающий", "любитель"],
                ageGroup: ["14-25", "26-40"],
                description: "Специалист по функциональному тренингу",
                experience: "6 лет",
                matchReason: "Идеальна для похудения и улучшения общего тонуса тела"
            },
            {
                id: 3,
                name: "Виктор Ковалёв",
                specialty: ["йога", "пилатес", "тонус"],
                level: ["начинающий", "любитель", "профессиональный"],
                ageGroup: ["14-25", "26-40", "40+"],
                description: "Инструктор по йоге и пилатесу",
                experience: "10 лет",
                matchReason: "Поможет с гибкостью, осанкой и гармоничным развитием"
            }
        ];

        // Вопросы опроса
        const questions = [
            {
                id: 1,
                text: "Ваша основная цель?",
                options: [
                    { value: "похудение", text: "🥗 Похудение" },
                    { value: "масса", text: "💪 Набор мышечной массы" },
                    { value: "тонус", text: "✨ Улучшение тонуса и формы" }
                ]
            },
            {
                id: 2,
                text: "Ваш уровень подготовки?",
                options: [
                    { value: "начинающий", text: "🌱 Начинающий" },
                    { value: "любитель", text: "🚀 Любитель (тренируюсь 1-3 года)" },
                    { value: "профессиональный", text: "🏆 Профессиональный (опыт 3+ года)" }
                ]
            },
            {
                id: 3,
                text: "Предпочитаемый тип тренировок?",
                options: [
                    { value: "силовые", text: "🏋️‍♂️ Силовые тренировки" },
                    { value: "кардио", text: "🏃‍♀️ Кардио тренировки" },
                    { value: "йога", text: "🧘‍♀️ Йога" },
                    { value: "пилатес", text: "🤸‍♀️ Пилатес" }
                ]
            },
            {
                id: 4,
                text: "Ваша возрастная группа?",
                options: [
                    { value: "14-25", text: "👨‍🎓 14-25 лет" },
                    { value: "26-40", text: "👨‍💼 26-40 лет" },
                    { value: "40+", text: "👴 40+ лет" }
                ]
            }
        ];

        // Переменные состояния
        let currentQuestion = 0;
        let userAnswers = {};

        // Элементы DOM
        const questionContainer = document.getElementById('question-container');
        const progressBar = document.getElementById('progress-bar');
        const prevBtn = document.getElementById('prev-btn');
        const nextBtn = document.getElementById('next-btn');
        const resultContainer = document.getElementById('result-container');
        const quizContainer = document.getElementById('quiz-container');

        // Функция показа вопроса
        function showQuestion() {
            const question = questions[currentQuestion];
            
            // Обновляем прогресс-бар
            progressBar.style.width = `${((currentQuestion + 1) / questions.length) * 100}%`;
            
            // Показываем/скрываем кнопку "Назад"
            prevBtn.style.display = currentQuestion > 0 ? 'flex' : 'none';
            
            // Меняем текст кнопки "Далее" на последнем вопросе
            nextBtn.textContent = currentQuestion === questions.length - 1 ? 'Узнать результат →' : 'Далее →';
            
            // Создаем HTML для вопроса с учетом мобильных устройств
            let html = `
                <h3 style="
                    margin-bottom: 1rem; 
                    color: #ff6b35; 
                    font-size: clamp(1rem, 4vw, 1.3rem);
                ">
                    Вопрос ${question.id} из ${questions.length}
                </h3>
                <p style="
                    font-size: clamp(1.1rem, 4.5vw, 1.4rem); 
                    margin-bottom: 1.2rem;
                    line-height: 1.4;
                ">${question.text}</p>
                <div style="display: flex; flex-direction: column; gap: 0.7rem;">
            `;
            
            // Добавляем варианты ответов
            question.options.forEach((option, index) => {
                const isSelected = userAnswers[question.id] === option.value;
                html += `
                    <label style="
                        display: flex;
                        align-items: center;
                        padding: clamp(0.8rem, 3vw, 1rem);
                        background: ${isSelected ? 'rgba(255, 107, 53, 0.2)' : 'rgba(255, 255, 255, 0.05)'};
                        border: 2px solid ${isSelected ? '#ff6b35' : 'transparent'};
                        border-radius: 10px;
                        cursor: pointer;
                        transition: all 0.3s;
                        min-height: 60px;
                    ">
                        <input type="radio" 
                            name="question${question.id}" 
                            value="${option.value}"
                            style="
                                margin-right: 0.8rem;
                                min-width: 18px;
                                min-height: 18px;
                            "
                            ${isSelected ? 'checked' : ''}
                            onchange="selectAnswer(${question.id}, '${option.value}')">
                        <span style="
                            font-size: clamp(1rem, 3.5vw, 1.1rem);
                            line-height: 1.3;
                        ">${option.text}</span>
                    </label>
                `;
            });
            
            html += `</div>`;
            questionContainer.innerHTML = html;
            
            // Добавляем отступ для мобильных
            if (window.innerWidth < 768) {
                questionContainer.style.minHeight = '300px';
            }
        }

        // Функция выбора ответа
        function selectAnswer(questionId, value) {
            userAnswers[questionId] = value;
        }

        // Функция поиска подходящего тренера
        function findMatchingTrainer() {
            let bestMatch = null;
            let bestScore = 0;
            
            trainers.forEach(trainer => {
                let score = 0;
                
                // Проверяем специализацию (цель)
                if (trainer.specialty.includes(userAnswers[1])) {
                    score += 3; // Самый важный критерий
                }
                
                // Проверяем уровень подготовки
                if (trainer.level.includes(userAnswers[2])) {
                    score += 2;
                }
                
                // Проверяем тип тренировок
                if (trainer.specialty.includes(userAnswers[3])) {
                    score += 2;
                }
                
                // Проверяем возрастную группу
                if (trainer.ageGroup.includes(userAnswers[4])) {
                    score += 1;
                }
                
                // Если этот тренер лучше подходит
                if (score > bestScore) {
                    bestScore = score;
                    bestMatch = trainer;
                }
            });
            
            return bestMatch || trainers[0]; // Если никого не нашли, возвращаем первого тренера
        }

        // Функция показа результата
        function showResult() {
            const trainer = findMatchingTrainer();
            
            // Прячем опрос
            quizContainer.style.display = 'none';
            
            // Показываем результат
            resultContainer.style.display = 'block';
            
            const isMobile = window.innerWidth < 768;
            
            resultContainer.innerHTML = `
                <div style="text-align: center;">
                    <h3 style="
                        color: #00b4d8; 
                        font-size: ${isMobile ? '1.6rem' : '2rem'}; 
                        margin-bottom: ${isMobile ? '0.8rem' : '1rem'};
                        line-height: 1.3;
                    ">
                        🎉 Ваш идеальный тренер найден!
                    </h3>
                    
                    <div style="
                        background: rgba(255, 255, 255, 0.1);
                        border-radius: 15px;
                        padding: ${isMobile ? '1.5rem' : '2rem'};
                        margin-top: ${isMobile ? '1rem' : '2rem'};
                        backdrop-filter: blur(10px);
                        max-width: 500px;
                        margin-left: auto;
                        margin-right: auto;
                    ">
                        <div style="
                            width: ${isMobile ? '100px' : '120px'};
                            height: ${isMobile ? '100px' : '120px'};
                            background: linear-gradient(45deg, #ff6b35, #00b4d8);
                            border-radius: 50%;
                            margin: 0 auto ${isMobile ? '1rem' : '1.5rem'};
                            display: flex;
                            align-items: center;
                            justify-content: center;
                            font-size: ${isMobile ? '3rem' : '3.5rem'};
                            color: white;
                        ">
                            👨‍🏫
                        </div>
                        
                        <h4 style="
                            font-size: ${isMobile ? '1.3rem' : '1.5rem'}; 
                            color: #ff6b35; 
                            margin-bottom: 0.5rem;
                        ">
                            ${trainer.name}
                        </h4>
                        
                        <p style="
                            color: #ccc; 
                            margin-bottom: 0.8rem;
                            font-size: ${isMobile ? '0.95rem' : '1rem'};
                        ">${trainer.description}</p>
                        
                        <p style="
                            color: #00b4d8; 
                            margin-bottom: 0.8rem;
                            font-size: ${isMobile ? '0.9rem' : '1rem'};
                        ">Опыт: ${trainer.experience}</p>
                        
                        <div style="
                            background: rgba(255, 107, 53, 0.1);
                            border-left: 4px solid #ff6b35;
                            padding: 0.8rem;
                            margin: ${isMobile ? '1rem 0' : '1.5rem 0'};
                            text-align: left;
                            font-size: ${isMobile ? '0.9rem' : '1rem'};
                        ">
                            <p style="color: #ff8e53; font-style: italic;">
                                "${trainer.matchReason}"
                            </p>
                        </div>
                        
                        <p style="
                            color: #ccc; 
                            margin-bottom: 1rem;
                            font-size: ${isMobile ? '0.9rem' : '1rem'};
                        ">
                            На основе ваших ответов мы подобрали именно этого тренера!
                        </p>
                        
                        <div style="
                            display: flex;
                            flex-direction: ${isMobile ? 'column' : 'row'};
                            gap: ${isMobile ? '0.8rem' : '1rem'};
                            justify-content: center;
                            margin-top: ${isMobile ? '1rem' : '1.5rem'};
                        ">
                            <button onclick="restartQuiz()" style="
                                background: linear-gradient(45deg, #ff6b35, #ff8e53);
                                color: white;
                                border: none;
                                padding: ${isMobile ? '0.7rem 1rem' : '0.8rem 1.5rem'};
                                border-radius: 50px;
                                font-weight: bold;
                                cursor: pointer;
                                font-size: ${isMobile ? '0.85rem' : '0.9rem'};
                                flex: ${isMobile ? '1' : 'none'};
                                width: ${isMobile ? '100%' : 'auto'};
                            ">
                                🔄 Пройти тест еще раз
                            </button>
                            
                            <a href="#trainers" style="
                                background: #00b4d8;
                                color: white;
                                padding: ${isMobile ? '0.7rem 1rem' : '0.8rem 1.5rem'};
                                border-radius: 50px;
                                text-decoration: none;
                                font-weight: bold;
                                display: inline-block;
                                font-size: ${isMobile ? '0.85rem' : '0.9rem'};
                                flex: ${isMobile ? '1' : 'none'};
                                width: ${isMobile ? '100%' : 'auto'};
                            ">
                                👥 Посмотреть всех тренеров
                            </a>
                        </div>
                    </div>
                    
                    <p style="
                        margin-top: 1.5rem; 
                        color: #888; 
                        font-size: ${isMobile ? '0.8rem' : '0.9rem'};
                        padding: 0 ${isMobile ? '0.5rem' : '1rem'};
                    ">
                        *Рекомендация основана на ваших ответах. Вы всегда можете выбрать другого тренера.
                    </p>
                </div>
            `;
            
            // Плавно скроллим к результату
            resultContainer.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }

        // Функция перезапуска теста
        function restartQuiz() {
            currentQuestion = 0;
            userAnswers = {};
            quizContainer.style.display = 'block';
            resultContainer.style.display = 'none';
            showQuestion();
        }

        // Обработчики кнопок
        prevBtn.addEventListener('click', () => {
            if (currentQuestion > 0) {
                currentQuestion--;
                showQuestion();
            }
        });

        nextBtn.addEventListener('click', () => {
            if (!userAnswers[currentQuestion + 1]) {
                alert('Пожалуйста, выберите ответ!');
                return;
            }
            
            if (currentQuestion < questions.length - 1) {
                currentQuestion++;
                showQuestion();
            } else {
                showResult();
            }
        });

        window.addEventListener('resize', function() {
            // Если перерисовываем вопрос
            if (quizContainer.style.display !== 'none') {
                const question = questions[currentQuestion];
                if (question) {
                    showQuestion();
                }
            }
        });

        // Запускаем первый вопрос при загрузке
        showQuestion();