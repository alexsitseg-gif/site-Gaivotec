/**
 * GAIVOTEC SOLAR - High-Conversion Logic
 * Author: Antigravity AI
 */

document.addEventListener('DOMContentLoaded', () => {
    initNavbarScroll();
    initQuiz();
    initFAQ();
    initCTAScroll();
    initInputMasks();
});

// --- NAVBAR SCROLL EFFECT ---
function initNavbarScroll() {
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });
}

// --- QUIZ SIMULATOR LOGIC ---
function initQuiz() {
    let currentStep = 1;
    const totalSteps = 5;
    
    // Quiz state data
    const quizData = {
        imovel: 'Residência',
        conta: 'Até R$ 300',
        cidade: '',
        pagamento: 'À vista',
        nome: '',
        whatsapp: ''
    };

    const prevBtn = document.getElementById('quiz-prev');
    const nextBtn = document.getElementById('quiz-next');
    const progressBar = document.getElementById('quiz-progress');

    // Handle Option Selection
    const options = document.querySelectorAll('.quiz-option');
    options.forEach(opt => {
        opt.addEventListener('click', () => {
            const step = parseInt(opt.getAttribute('data-step'));
            const value = opt.getAttribute('data-value');

            // Update local state
            if (step === 1) quizData.imovel = value;
            else if (step === 2) quizData.conta = value;
            else if (step === 4) quizData.pagamento = value;

            // Highlight chosen item in grid
            const stepOptions = document.querySelectorAll(`.quiz-option[data-step="${step}"]`);
            stepOptions.forEach(o => o.classList.remove('selected'));
            opt.classList.add('selected');

            // Micro-interaction: auto-advance for steps 1, 2, and 4 (options grid steps)
            setTimeout(() => {
                if (currentStep === step && currentStep < totalSteps && step !== 5) {
                    goToStep(currentStep + 1);
                }
            }, 300);
        });
    });

    // Handle Navigation Buttons
    if (nextBtn) {
        nextBtn.addEventListener('click', () => {
            if (currentStep === 3) {
                // Validate City
                const cityInput = document.getElementById('quiz-city');
                const cityVal = cityInput.value.trim();
                if (!cityVal) {
                    alert('Por favor, informe a cidade onde fica o imóvel.');
                    cityInput.focus();
                    return;
                }
                quizData.cidade = cityVal;
            }

            if (currentStep === 5) {
                // Validate Name & WhatsApp
                const nameInput = document.getElementById('quiz-name');
                const whatsappInput = document.getElementById('quiz-whatsapp');
                const nameVal = nameInput.value.trim();
                const whatsappVal = whatsappInput.value.trim();

                if (!nameVal) {
                    alert('Por favor, informe o seu nome completo.');
                    nameInput.focus();
                    return;
                }

                if (!whatsappVal || whatsappVal.replace(/\D/g, '').length < 10) {
                    alert('Por favor, insira um número de WhatsApp válido.');
                    whatsappInput.focus();
                    return;
                }

                quizData.nome = nameVal;
                quizData.whatsapp = whatsappVal;

                // All valid! Execute redirect
                submitQuizToWhatsapp(quizData);
                return;
            }

            goToStep(currentStep + 1);
        });
    }

    if (prevBtn) {
        prevBtn.addEventListener('click', () => {
            if (currentStep > 1) {
                goToStep(currentStep - 1);
            }
        });
    }

    // Function to go to step
    function goToStep(step) {
        currentStep = step;

        // Hide all panes
        document.querySelectorAll('.quiz-pane').forEach((pane, idx) => {
            if (idx + 1 === step) {
                pane.classList.add('active');
            } else {
                pane.classList.remove('active');
            }
        });

        // Update Progress Bar
        const progressPct = (step / totalSteps) * 100;
        progressBar.style.width = `${progressPct}%`;

        // Update Prev Button Visibility
        if (step === 1) {
            prevBtn.style.visibility = 'hidden';
        } else {
            prevBtn.style.visibility = 'visible';
        }

        // Update Next/Submit Button Text
        if (step === totalSteps) {
            nextBtn.innerHTML = 'Receber minha simulação gratuita <i class="fa-brands fa-whatsapp"></i>';
            nextBtn.style.background = '#25d366';
            nextBtn.style.boxShadow = '0 0 20px rgba(37, 211, 102, 0.3)';
        } else {
            nextBtn.innerHTML = 'Avançar <i class="fa-solid fa-arrow-right"></i>';
            nextBtn.style.background = '';
            nextBtn.style.boxShadow = '';
        }
    }
}

// Format lead data and redirect user to WhatsApp
function submitQuizToWhatsapp(data) {
    const phone = '5548992015976';
    
    // Compile formatted message
    const message = `Olá, quero receber minha simulação gratuita de energia solar. Preenchi o formulário no site da Gaivotec.

*Resumo da minha Simulação:*
• Imóvel: ${data.imovel}
• Conta de Luz Média: ${data.conta}
• Cidade: ${data.cidade}
• Opção de Pagamento: ${data.pagamento}
• Meu Nome: ${data.nome}
• Meu WhatsApp: ${data.whatsapp}`;

    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/${phone}?text=${encodedMessage}`;
    
    // Redirect
    window.location.href = whatsappUrl;
}

// --- FAQ ACCORDIONS ---
function initFAQ() {
    const faqItems = document.querySelectorAll('.faq-item');

    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        const answer = item.querySelector('.faq-answer');

        question.addEventListener('click', () => {
            const isActive = item.classList.contains('active');

            // Close all items
            faqItems.forEach(i => {
                i.classList.remove('active');
                i.querySelector('.faq-answer').style.maxHeight = null;
            });

            // If it wasn't active, open it
            if (!isActive) {
                item.classList.add('active');
                answer.style.maxHeight = answer.scrollHeight + 'px';
            }
        });
    });
}

// --- SMOOTH SCROLL FOR CTAS ---
function initCTAScroll() {
    const triggers = document.querySelectorAll('.scroll-trigger, #hero-cta-scroll, #nav-cta-btn');
    const target = document.getElementById('simulador-card');

    if (!target) return;

    triggers.forEach(trigger => {
        trigger.addEventListener('click', (e) => {
            e.preventDefault();
            
            // Scroll to the quiz widget
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'center'
            });

            // Focus first empty field of quiz (City or name if visible)
            setTimeout(() => {
                const visibleInput = target.querySelector('.quiz-pane.active input');
                if (visibleInput) visibleInput.focus();
            }, 800);
        });
    });
}

// --- WHATSAPP INPUT MASK ---
function initInputMasks() {
    const phoneInput = document.getElementById('quiz-whatsapp');
    if (!phoneInput) return;

    phoneInput.addEventListener('input', (e) => {
        let x = e.target.value.replace(/\D/g, '').match(/(\d{0,2})(\d{0,5})(\d{0,4})/);
        e.target.value = !x[2] ? x[1] : '(' + x[1] + ') ' + x[2] + (x[3] ? '-' + x[3] : '');
    });
}
