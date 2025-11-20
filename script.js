// 平滑滚动
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// 滚动动画
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animation = 'fadeInUp 0.6s ease forwards';
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// 观察所有文章卡片和联系方式项
document.addEventListener('DOMContentLoaded', () => {
    const articleCards = document.querySelectorAll('.article-card');
    const contactItems = document.querySelectorAll('.contact-item');

    articleCards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.animationDelay = `${index * 0.1}s`;
        observer.observe(card);
    });

    contactItems.forEach((item, index) => {
        item.style.opacity = '0';
        item.style.animationDelay = `${index * 0.15}s`;
        observer.observe(item);
    });
});

// 导航栏滚动效果
let lastScrollTop = 0;
const header = document.querySelector('.header');

window.addEventListener('scroll', () => {
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;

    if (scrollTop > lastScrollTop && scrollTop > 100) {
        header.style.transform = 'translateY(-100%)';
    } else {
        header.style.transform = 'translateY(0)';
    }

    lastScrollTop = scrollTop;
});

// 为导航栏添加过渡效果
header.style.transition = 'transform 0.3s ease';

// 图片轮播功能
document.addEventListener('DOMContentLoaded', () => {
    const carouselContainer = document.querySelector('.carousel-container');
    const prevBtn = document.querySelector('.carousel-nav.prev');
    const nextBtn = document.querySelector('.carousel-nav.next');
    const images = document.querySelectorAll('.carousel-image');

    if (!carouselContainer || !prevBtn || !nextBtn) return;

    let currentIndex = 0;
    const totalImages = images.length;
    const isMobile = window.innerWidth <= 768;
    const visibleImages = isMobile ? 1 : 3;
    const maxIndex = totalImages - visibleImages;

    function updateCarousel() {
        const imageWidth = images[0].offsetWidth;
        const gap = 32; // 2rem = 32px
        const offset = currentIndex * (imageWidth + gap);
        carouselContainer.style.transform = `translateX(-${offset}px)`;
    }

    nextBtn.addEventListener('click', () => {
        if (currentIndex < maxIndex) {
            currentIndex++;
            updateCarousel();
        }
    });

    prevBtn.addEventListener('click', () => {
        if (currentIndex > 0) {
            currentIndex--;
            updateCarousel();
        }
    });

    // 自动轮播
    let autoPlayInterval = setInterval(() => {
        if (currentIndex < maxIndex) {
            currentIndex++;
        } else {
            currentIndex = 0;
        }
        updateCarousel();
    }, 4000);

    // 鼠标悬停时停止自动轮播
    const heroCarousel = document.querySelector('.hero-carousel');
    if (heroCarousel) {
        heroCarousel.addEventListener('mouseenter', () => {
            clearInterval(autoPlayInterval);
        });

        heroCarousel.addEventListener('mouseleave', () => {
            autoPlayInterval = setInterval(() => {
                if (currentIndex < maxIndex) {
                    currentIndex++;
                } else {
                    currentIndex = 0;
                }
                updateCarousel();
            }, 4000);
        });
    }

    // 响应式处理
    window.addEventListener('resize', () => {
        const newIsMobile = window.innerWidth <= 768;
        if (newIsMobile !== isMobile) {
            location.reload();
        }
    });
});

// 鼠标跟随光效
document.addEventListener('DOMContentLoaded', () => {
    const cursor = document.createElement('div');
    cursor.className = 'cursor-glow';
    document.body.appendChild(cursor);

    let mouseX = 0;
    let mouseY = 0;
    let cursorX = 0;
    let cursorY = 0;

    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
    });

    function animateCursor() {
        const diffX = mouseX - cursorX;
        const diffY = mouseY - cursorY;

        cursorX += diffX * 0.1;
        cursorY += diffY * 0.1;

        cursor.style.left = cursorX + 'px';
        cursor.style.top = cursorY + 'px';

        requestAnimationFrame(animateCursor);
    }

    animateCursor();
});

// 滚动视差效果
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const parallaxElements = document.querySelectorAll('.hero-content');

    parallaxElements.forEach(el => {
        const speed = 0.5;
        el.style.transform = `translateY(${scrolled * speed}px)`;
    });
});

// 语言切换功能
document.addEventListener('DOMContentLoaded', () => {
    const langSwitch = document.getElementById('langSwitch');
    const currentLangSpan = document.getElementById('currentLang');
    let currentLang = localStorage.getItem('language') || 'zh';

    // 初始化语言
    setLanguage(currentLang);

    langSwitch.addEventListener('click', () => {
        currentLang = currentLang === 'zh' ? 'en' : 'zh';
        setLanguage(currentLang);
        localStorage.setItem('language', currentLang);

        // 添加切换动画
        langSwitch.style.transform = 'scale(0.9)';
        setTimeout(() => {
            langSwitch.style.transform = 'scale(1)';
        }, 100);
    });

    function setLanguage(lang) {
        // 更新按钮文字
        currentLangSpan.textContent = lang === 'zh' ? '中文' : 'EN';

        // 更新所有带data-zh和data-en属性的元素
        const elements = document.querySelectorAll('[data-zh][data-en]');
        elements.forEach(el => {
            const text = lang === 'zh' ? el.getAttribute('data-zh') : el.getAttribute('data-en');
            if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
                el.placeholder = text;
            } else {
                el.innerHTML = text;
            }
        });

        // 更新文章标题和摘要（如果需要）
        updateArticles(lang);
    }

    function updateArticles(lang) {
        const articles = {
            zh: [
                { title: 'AI大模型时代：如何抓住机遇', excerpt: 'ChatGPT、Claude等大语言模型的出现标志着AI进入新纪元。本文深度解析AI行业趋势，探讨个人和企业如何在这场技术革命中找到自己的位置...' },
                { title: '机器学习入门：从零到实战', excerpt: '想要进入AI领域但不知从何开始？本文为你梳理机器学习的核心概念，包括监督学习、深度学习、神经网络等，并提供实用的学习路径...' },
                { title: 'AI提示工程：让AI更懂你', excerpt: '掌握Prompt Engineering技巧，能让AI输出质量提升10倍。分享如何编写高效提示词，包括角色设定、上下文构建、思维链等进阶技巧...' },
                { title: '计算机视觉的最新突破', excerpt: '从图像识别到视频生成，计算机视觉技术正在改变世界。深入了解YOLO、Stable Diffusion等前沿模型，以及它们在实际场景中的应用...' },
                { title: 'AI Agent开发实战指南', excerpt: 'AI Agent是下一个风口。本文教你如何构建能自主思考、执行任务的智能代理，涵盖工具调用、记忆系统、多Agent协作等核心技术...' }
            ],
            en: [
                { title: 'AI LLM Era: Seizing Opportunities', excerpt: 'The emergence of large language models like ChatGPT and Claude marks a new era for AI. This article analyzes AI industry trends and explores how individuals and enterprises can find their position in this technological revolution...' },
                { title: 'Machine Learning Beginner Guide', excerpt: 'Want to enter the AI field but don\'t know where to start? This article outlines core machine learning concepts including supervised learning, deep learning, neural networks, and provides practical learning paths...' },
                { title: 'AI Prompt Engineering Mastery', excerpt: 'Mastering Prompt Engineering techniques can improve AI output quality by 10x. Learn how to write effective prompts, including role setting, context building, chain of thought and advanced techniques...' },
                { title: 'Latest Breakthroughs in Computer Vision', excerpt: 'From image recognition to video generation, computer vision technology is changing the world. Deep dive into cutting-edge models like YOLO and Stable Diffusion, and their real-world applications...' },
                { title: 'AI Agent Development Guide', excerpt: 'AI Agents are the next frontier. Learn how to build intelligent agents that can think autonomously and execute tasks, covering tool calling, memory systems, multi-agent collaboration...' }
            ]
        };

        const articleCards = document.querySelectorAll('.article-card');
        articleCards.forEach((card, index) => {
            if (articles[lang][index]) {
                const titleEl = card.querySelector('.article-title');
                const excerptEl = card.querySelector('.article-excerpt');
                const readMoreEl = card.querySelector('.read-more');

                if (titleEl) titleEl.textContent = articles[lang][index].title;
                if (excerptEl) excerptEl.textContent = articles[lang][index].excerpt;
                if (readMoreEl) readMoreEl.textContent = lang === 'zh' ? '阅读更多 →' : 'Read More →';
            }
        });
    }
});
