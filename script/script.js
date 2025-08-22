// Carrol Simples
        document.addEventListener('DOMContentLoaded', function() {
            const carouselItems = document.querySelectorAll('.carousel-item');
            const indicators = document.querySelectorAll('.carousel-indicators button');
            let currentIndex = 0;
            
            function showSlide(index) {
                carouselItems.forEach((item, i) => {
                    item.style.transform = `translateX(${100 * (i - index)}%)`;
                });
                
                indicators.forEach((indicator, i) => {
                    if (i === index) {
                        indicator.classList.add('bg-opacity-100');
                        indicator.classList.remove('bg-opacity-30');
                    } else {
                        indicator.classList.remove('bg-opacity-100');
                        indicator.classList.add('bg-opacity-30');
                    }
                });
            }
            
            // Auto slide
            setInterval(() => {
                currentIndex = (currentIndex + 1) % carouselItems.length;
                showSlide(currentIndex);
            }, 5000);
            
            // Controles Manuais
            document.querySelector('.carousel-prev').addEventListener('click', () => {
                currentIndex = (currentIndex - 1 + carouselItems.length) % carouselItems.length;
                showSlide(currentIndex);
            });
            
            document.querySelector('.carousel-next').addEventListener('click', () => {
                currentIndex = (currentIndex + 1) % carouselItems.length;
                showSlide(currentIndex);
            });
            
            // Indicadores
            indicators.forEach((indicator, i) => {
                indicator.addEventListener('click', () => {
                    currentIndex = i;
                    showSlide(currentIndex);
                });
            });
            
            // Inicialização
            showSlide(0);
        });


        // Simple carousel 2
        document.addEventListener('DOMContentLoaded', function() {
            const carousel = document.querySelector('.product-carousel');
            if (carousel) {
                let isDown = false;
                let startX;
                let scrollLeft;

                carousel.addEventListener('mousedown', (e) => {
                    isDown = true;
                    startX = e.pageX - carousel.offsetLeft;
                    scrollLeft = carousel.scrollLeft;
                });

                carousel.addEventListener('mouseleave', () => {
                    isDown = false;
                });

                carousel.addEventListener('mouseup', () => {
                    isDown = false;
                });

                carousel.addEventListener('mousemove', (e) => {
                    if(!isDown) return;
                    e.preventDefault();
                    const x = e.pageX - carousel.offsetLeft;
                    const walk = (x - startX) * 2;
                    carousel.scrollLeft = scrollLeft - walk;
                });
            }
        });


        // Password visibility toggle
        function togglePassword(fieldId) {
            const field = document.getElementById(fieldId);
            const icon = field.nextElementSibling.querySelector('i');
            
            if (field.type === 'password') {
                field.type = 'text';
                icon.classList.replace('fa-eye', 'fa-eye-slash');
            } else {
                field.type = 'password';
                icon.classList.replace('fa-eye-slash', 'fa-eye');
            }
        }
        
        // Password strength checker
        document.getElementById('password').addEventListener('input', function(e) {
            const password = e.target.value;
            const strengthBars = [
                document.getElementById('strength-1'),
                document.getElementById('strength-2'),
                document.getElementById('strength-3'),
                document.getElementById('strength-4')
            ];
            
            const requirements = {
                length: password.length >= 8,
                lowercase: /[a-z]/.test(password),
                uppercase: /[A-Z]/.test(password),
                number: /[0-9]/.test(password)
            };
            
            // Update requirement indicators
            document.getElementById('length-requirement').querySelector('i').className = 
                `fas fa-circle text-xs mr-2 ${requirements.length ? 'text-green-500' : 'text-gray-300'}`;
            document.getElementById('lowercase-requirement').querySelector('i').className = 
                `fas fa-circle text-xs mr-2 ${requirements.lowercase ? 'text-green-500' : 'text-gray-300'}`;
            document.getElementById('uppercase-requirement').querySelector('i').className = 
                `fas fa-circle text-xs mr-2 ${requirements.uppercase ? 'text-green-500' : 'text-gray-300'}`;
            document.getElementById('number-requirement').querySelector('i').className = 
                `fas fa-circle text-xs mr-2 ${requirements.number ? 'text-green-500' : 'text-gray-300'}`;
            
            // Calculate strength score (0-4)
            let strengthScore = Object.values(requirements).filter(Boolean).length;
            
            // Adjust strength based on length
            if (password.length >= 12) strengthScore = Math.min(4, strengthScore + 1);
            if (password.length >= 16) strengthScore = Math.min(4, strengthScore + 1);
            
            // Update strength bars
            strengthBars.forEach((bar, index) => {
                if (index < strengthScore) {
                    let color;
                    if (strengthScore <= 1) color = 'bg-red-500';
                    else if (strengthScore <= 2) color = 'bg-yellow-500';
                    else if (strengthScore <= 3) color = 'bg-blue-500';
                    else color = 'bg-green-500';
                    
                    bar.className = `password-strength flex-1 ${color} rounded-full`;
                } else {
                    bar.className = 'password-strength flex-1 bg-gray-200 rounded-full';
                }
            });
        });
        
        // Form submission
        document.getElementById('registerForm').addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Validate password match
            const password = document.getElementById('password').value;
            const confirmPassword = document.getElementById('confirmPassword').value;
            
            if (password !== confirmPassword) {
                alert('As senhas não coincidem. Por favor, verifique novamente.');
                return;
            }
            
            // Validate terms checkbox
            if (!document.getElementById('terms').checked) {
                alert('Você precisa concordar com os Termos de Uso e Política de Privacidade.');
                return;
            }
            
            // Simulate form submission
            alert('Cadastro realizado com sucesso! Redirecionando...');
            // In a real application, you would submit the form data to the server here
        });
        
        // CPF mask
        document.getElementById('cpf').addEventListener('input', function(e) {
            let value = e.target.value.replace(/\D/g, '');
            
            if (value.length > 3) {
                value = value.substring(0, 3) + '.' + value.substring(3);
            }
            if (value.length > 7) {
                value = value.substring(0, 7) + '.' + value.substring(7);
            }
            if (value.length > 11) {
                value = value.substring(0, 11) + '-' + value.substring(11);
            }
            
            e.target.value = value.substring(0, 14);
        });
        
        // Phone mask
        function applyPhoneMask(element) {
            let value = element.value.replace(/\D/g, '');
            
            if (value.length > 0) {
                value = '(' + value.substring(0, 2) + ') ' + value.substring(2);
            }
            if (value.length > 10) {
                value = value.substring(0, 10) + '-' + value.substring(10);
            }
            
            element.value = value.substring(0, 15);
        }
        
        document.getElementById('phone').addEventListener('input', function(e) {
            applyPhoneMask(e.target);
        });
        
        document.getElementById('secondaryPhone').addEventListener('input', function(e) {
            applyPhoneMask(e.target);
        });