const projects = [
    {
        title: '电商平台重设计',
        category: 'UI设计',
        description: '为知名电商品牌打造全新的用户界面，采用现代化设计语言，优化用户购物流程。通过A/B测试和用户研究，成功提升转化率30%，用户满意度提升25%。',
        image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=modern%20web%20design%20interface%20with%20gradient%20colors&image_size=landscape_16_9'
    },
    {
        title: '健康管理APP',
        category: 'APP设计',
        description: '结合AI技术的智能健康管理应用，提供个性化健康建议、运动追踪、饮食记录等功能。月活用户突破100万，获得App Store精选推荐。',
        image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=mobile%20app%20design%20screens%20dark%20theme&image_size=landscape_16_9'
    },
    {
        title: '企业数据看板',
        category: '数据可视化',
        description: '实时数据监控与分析平台，支持多维度数据分析和可视化展示。助力企业决策智能化，数据处理效率提升40%。',
        image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=data%20visualization%20dashboard%20modern%20style&image_size=landscape_16_9'
    },
    {
        title: '科技初创品牌VI',
        category: '品牌设计',
        description: '从Logo设计到整套品牌视觉系统，包括名片、宣传册、网站设计等。打造专业科技形象，帮助初创企业快速建立品牌认知度。',
        image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=brand%20identity%20design%20logo%20stationery&image_size=landscape_16_9'
    },
    {
        title: '品牌3D视觉',
        category: '3D设计',
        description: '运用3D技术创造沉浸式品牌视觉体验，包括产品展示、品牌动画、交互场景等。提升品牌形象的现代感和科技感。',
        image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=3d%20illustration%20abstract%20shapes%20colors&image_size=landscape_16_9'
    },
    {
        title: 'SaaS产品落地页',
        category: '网页设计',
        description: '高转化率的产品落地页设计，通过精心设计的用户旅程和CTA布局，结合A/B测试优化，最终实现转化率提升50%。',
        image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=landing%20page%20design%20modern%20minimal&image_size=landscape_16_9'
    }
];

document.addEventListener('DOMContentLoaded', () => {
    lucide.createIcons();
    initNavbar();
    initScrollAnimations();
    initContactForm();
});

function initNavbar() {
    const navbar = document.getElementById('navbar');
    const hamburger = document.getElementById('hamburger');
    const navLinks = document.querySelector('.nav-links');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navLinks.classList.toggle('active');
    });

    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navLinks.classList.remove('active');
        });
    });
}

function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        section.scrollIntoView({ behavior: 'smooth' });
    }
}

function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    document.querySelectorAll('.portfolio-card, .skill-tag, .progress-item, .contact-item').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
}

function openModal(index) {
    const project = projects[index];
    const modal = document.getElementById('modal');
    const modalImg = document.getElementById('modalImg');
    const modalTitle = document.getElementById('modalTitle');
    const modalCategory = document.getElementById('modalCategory');
    const modalDesc = document.getElementById('modalDesc');

    modalImg.src = project.image;
    modalTitle.textContent = project.title;
    modalCategory.textContent = project.category;
    modalDesc.textContent = project.description;

    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeModal() {
    const modal = document.getElementById('modal');
    modal.classList.remove('active');
    document.body.style.overflow = '';
}

document.getElementById('modal').addEventListener('click', (e) => {
    if (e.target === document.getElementById('modal')) {
        closeModal();
    }
});

function initContactForm() {
    const form = document.getElementById('contactForm');
    
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        const message = document.getElementById('message').value;
        
        console.log('Form submitted:', { name, email, message });
        
        form.reset();
        
        const submitButton = form.querySelector('button[type="submit"]');
        const originalText = submitButton.textContent;
        submitButton.textContent = '发送成功!';
        submitButton.style.background = 'linear-gradient(90deg, #4ade80, #22c55e)';
        
        setTimeout(() => {
            submitButton.textContent = originalText;
            submitButton.style.background = '';
        }, 2000);
    });
}

window.addEventListener('load', () => {
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.5s ease';
    
    setTimeout(() => {
        document.body.style.opacity = '1';
    }, 100);
});
