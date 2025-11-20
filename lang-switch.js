// 通用语言切换脚本
document.addEventListener('DOMContentLoaded', () => {
    // 检查是否有语言切换按钮
    const langSwitch = document.getElementById('langSwitch');
    if (!langSwitch) return;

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
        if (currentLangSpan) {
            currentLangSpan.textContent = lang === 'zh' ? '中文' : 'EN';
        }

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

        // 更新HTML lang属性
        document.documentElement.lang = lang === 'zh' ? 'zh-CN' : 'en';
    }
});
