const menuData = {
    'cold-drinks': [
        { name: 'آيس تي سدرة', price: '15' },
        { name: 'آيس تي خوخ', price: '16' },
        { name: 'آيس تي بلوبيري', price: '16' },
        { name: 'موهيتو خوخ', price: '16' },
        { name: 'موهيتو فراولة', price: '16' },
        { name: 'موهيتو لاباشن', price: '16' },
        { name: 'موهيتو بلوبيري', price: '16' },
        { name: 'صن شين', price: '16' },
        { name: 'آيس كركديه', price: '15' },
        { name: 'ماتشا', price: '16' },
        { name: 'بوكس آيس كركديه', price: '43' },
        { name: 'بوكس آيس تي', price: '44' }
    ],
    'hot-drinks': [
        { name: 'الشاي القزاز', price: '8' },
        { name: 'نعناع قزاز', price: '8' },
        { name: 'زنجبيل قزاز', price: '8' },
        { name: 'شاي إبريق كبير', price: '20' },
        { name: 'شاي إبريق صغير', price: '17' },
        { name: 'بوكس شاي', price: '25' },
        { name: 'دلة قهوة', price: '13' },
        { name: 'نعناع عادي', price: '6' },
        { name: 'زنجبيل عادي', price: '6' },
        { name: 'شاي عادي', price: '6' }
    ],
    'pastries': [
        { name: 'فطيرة لحمة', price: '16' },
        { name: 'فطيرة دجاج', price: '16' },
        { name: 'فطيرة بيبروني', price: '16' },
        { name: 'فطيرة سلامي', price: '16' },
        { name: 'فطيرة مكس سلامي وبيبروني', price: '18' },
        { name: 'فطيرة خضار', price: '14' },
        { name: 'مارجريتا', price: '14' },
        { name: 'سبانخ', price: '13' },
        { name: 'فطيرة زعتر', price: '12' },
        { name: 'فطيرة زعتر وجبنة', price: '14' },
        { name: 'فطيرة ريحان', price: '14' },
        { name: 'عش البلبل', price: '14' },
        { name: 'فطيرة مسرات نوتيلا', price: '18' },
        { name: 'مكس جبنة', price: '15' }
    ],
    'food': [
        { name: 'ورق عنب', price: '15' },
        { name: 'مسخن', price: '15' },
        { name: 'سمبوسة دجاج', price: '15' },
        { name: 'سمبوسة جبن', price: '15' },
        { name: 'كيك تشوكليت', price: '6' },
        { name: 'كيك فانيلا', price: '6' },
        { name: 'كوكيز', price: '6' }
    ],
    'nuts': [
        { name: 'مسرات يابانية', price: '5' },
        { name: 'مسرات انكش', price: '7' },
        { name: 'دوار الشمس', price: '5' }
    ]
};

// ═══════════════════════════════════════════════════════════════════
//  FALLING LEAVES  — runs immediately, never stops
// ═══════════════════════════════════════════════════════════════════
(function startLeaves() {
    const canvas = document.getElementById('leaf-canvas');
    if (!canvas) { setTimeout(startLeaves, 50); return; }

    const ctx = canvas.getContext('2d');
    const COLOURS = ['#7a8c52', '#5a6e38', '#8f7a3a', '#6b5e2f', '#9e8c4a', '#4a5e2a', '#c5a059', '#8B7355', '#a08840', '#6d7c45'];

    function resize() {
        canvas.width  = window.innerWidth;
        canvas.height = window.innerHeight;
    }
    resize();
    window.addEventListener('resize', resize);

    function drawLeaf(ctx, w, h, colour) {
        ctx.save();
        ctx.beginPath();
        ctx.scale(1, 1.9);
        ctx.arc(0, 0, w / 2, 0, Math.PI * 2);
        ctx.restore();
        ctx.fillStyle = colour;
        ctx.globalAlpha = 0.80;
        ctx.fill();
        ctx.beginPath();
        ctx.moveTo(0, -h / 2);
        ctx.lineTo(0,  h / 2);
        ctx.strokeStyle = 'rgba(255,255,255,0.30)';
        ctx.lineWidth   = 0.9;
        ctx.stroke();
        ctx.globalAlpha = 1;
    }

    function Leaf() { this.reset(true); }
    Leaf.prototype.reset = function(initial) {
        this.x      = Math.random() * canvas.width;
        this.y      = initial ? Math.random() * -canvas.height : -35;
        this.w      = 9 + Math.random() * 16;
        this.h      = this.w * 1.9;
        this.speed  = 0.55 + Math.random() * 1.5;
        this.angle  = Math.random() * Math.PI * 2;
        this.spin   = (Math.random() - 0.5) * 0.045;
        this.swayF  = 0.003 + Math.random() * 0.007;
        this.swayA  = 0.6 + Math.random() * 0.9;
        this.swayO  = Math.random() * Math.PI * 2;
        this.t      = 0;
        this.colour = COLOURS[Math.floor(Math.random() * COLOURS.length)];
    };
    Leaf.prototype.update = function() {
        this.t += 1;
        this.y += this.speed;
        this.x += Math.sin(this.t * this.swayF + this.swayO) * this.swayA;
        this.angle += this.spin;
        if (this.y > canvas.height + 50) this.reset(false);
    };
    Leaf.prototype.draw = function() {
        ctx.save();
        ctx.translate(this.x, this.y);
        ctx.rotate(this.angle);
        drawLeaf(ctx, this.w, this.h, this.colour);
        ctx.restore();
    };

    let rafId = null;
    let isRunning = false; // Start stopped

    function loop() {
        if (!isRunning) return;
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        leaves.forEach(l => { l.update(); l.draw(); });
        rafId = requestAnimationFrame(loop);
    }

    // Expose start function
    window.startSidrLeaves = () => {
        if (isRunning) return;
        isRunning = true;
        canvas.style.display = 'block';
        canvas.style.opacity = '1';
        loop();
    };

    // Keep it hidden initially
    canvas.style.display = 'none';
    canvas.style.opacity = '0';
    canvas.style.transition = 'opacity 2s ease';

    document.addEventListener('visibilitychange', () => {
        if (!document.hidden && isRunning) {
            if (rafId) cancelAnimationFrame(rafId);
            loop();
        }
    });
})();



// ═══════════════════════════════════════════════════════════════════
//  UI LOGIC
// ═══════════════════════════════════════════════════════════════════
document.addEventListener('DOMContentLoaded', () => {
    const introScene = document.getElementById('intro-scene');
    const mainContent = document.getElementById('main-content');
    const cardStage = document.getElementById('card-stage');
    const stackContainer = document.querySelector('.stack-container');
    const navWrapper = document.querySelector('.nav-scroll-wrapper');
    const navItems = document.querySelectorAll('.nav-item');
    const indicator = document.createElement('div');
    indicator.className = 'nav-indicator';
    navWrapper.appendChild(indicator);

    let currentCategory = 'cold-drinks';
    let currentIndex = 0;
    let isTransitioning = false;

    const categoryIcons = {
        'cold-drinks': 'images/1.png',
        'hot-drinks': 'images/2.png',
        'pastries': 'images/3.png',
        'food': 'images/4.png',
        'nuts': 'images/5.png'
    };

    (function preloadCategoryImages() {
        Object.values(categoryIcons).forEach((src) => {
            const img = new Image();
            img.src = src;
        });
    })();

    function updateIndicator(activeItem) {
        if (!activeItem) return;
        indicator.style.width = `${activeItem.offsetWidth}px`;
        indicator.style.left = `${activeItem.offsetLeft}px`;
    }

    function createCardElement(item, state) {
        const div = document.createElement('div');
        div.className = `product-card ${state}`;
        div.innerHTML = `
            <div class="card-image-area">
                <div class="category-placeholder-img">
                    <img src="${categoryIcons[currentCategory]}" alt="" width="180" height="180" decoding="sync" loading="eager" fetchpriority="${state === 'back' ? 'low' : 'high'}">
                </div>
            </div>
            <div class="card-footer">
                <div class="product-name">
                    <h3 class="aref-font">${item.name}</h3>
                </div>
                <div class="product-price aref-font">
                    <span class="price-value">${item.price}</span>
                    <div class="currency-icon"></div>
                </div>
            </div>
        `;
        return div;
    }

    function renderStack() {
        const items = menuData[currentCategory];
        cardStage.innerHTML = '';
        if (!items || items.length === 0) return;
        cardStage.appendChild(createCardElement(items[currentIndex], 'front'));
        const nextIdx = (currentIndex + 1) % items.length;
        cardStage.appendChild(createCardElement(items[nextIdx], 'back'));
    }

    function moveNext() {
        if (isTransitioning) return;
        isTransitioning = true;
        const items = menuData[currentCategory];
        const frontCard = cardStage.querySelector('.product-card.front');
        const backCard = cardStage.querySelector('.product-card.back');
        if (!frontCard || !backCard) { isTransitioning = false; return; }

        let finished = false;
        const clearExit = () => {
            if (finished) return;
            finished = true;
            frontCard.removeEventListener('transitionend', onExitEnd);
            if (frontCard.parentNode) frontCard.remove();
            isTransitioning = false;
        };
        const onExitEnd = (e) => {
            if (e.target !== frontCard || e.propertyName !== 'transform') return;
            clearExit();
        };
        frontCard.addEventListener('transitionend', onExitEnd);
        window.setTimeout(clearExit, 900);

        frontCard.classList.remove('front');
        frontCard.classList.add('exit-forward');
        backCard.classList.remove('back');
        backCard.classList.add('front');
        
        currentIndex = (currentIndex + 1) % items.length;
        const nextBackCard = createCardElement(items[(currentIndex + 1) % items.length], 'back');
        cardStage.appendChild(nextBackCard);
    }

    function movePrev() {
        if (isTransitioning) return;
        isTransitioning = true;
        const items = menuData[currentCategory];
        const frontCard = cardStage.querySelector('.product-card.front');
        const backCard = cardStage.querySelector('.product-card.back');
        if (!frontCard || !backCard) { isTransitioning = false; return; }

        let removed = false;
        const removeBack = () => {
            if (removed) return;
            removed = true;
            backCard.removeEventListener('transitionend', onBackFade);
            if (backCard.parentNode) backCard.remove();
        };
        const onBackFade = (e) => {
            if (e.target !== backCard || e.propertyName !== 'opacity') return;
            removeBack();
        };
        backCard.addEventListener('transitionend', onBackFade);
        window.setTimeout(removeBack, 800);

        frontCard.classList.remove('front');
        frontCard.classList.add('back');
        requestAnimationFrame(() => {
            backCard.style.opacity = '0';
        });
        
        currentIndex = (currentIndex - 1 + items.length) % items.length;
        const prevCard = createCardElement(items[currentIndex], 'enter-reverse');
        cardStage.appendChild(prevCard);

        requestAnimationFrame(() => {
            requestAnimationFrame(() => {
                prevCard.classList.remove('enter-reverse');
                prevCard.classList.add('front');
            });
        });

        let settled = false;
        const finishPrev = () => {
            if (settled) return;
            settled = true;
            prevCard.removeEventListener('transitionend', onPrevSettle);
            isTransitioning = false;
        };
        const onPrevSettle = (e) => {
            if (e.target !== prevCard || e.propertyName !== 'transform') return;
            finishPrev();
        };
        prevCard.addEventListener('transitionend', onPrevSettle);
        window.setTimeout(finishPrev, 950);
    }

    if (stackContainer) {
        let touchY0 = 0;
        let touchX0 = 0;
        let touchT0 = 0;

        stackContainer.addEventListener('touchstart', (e) => {
            if (e.touches.length !== 1) return;
            touchY0 = e.touches[0].clientY;
            touchX0 = e.touches[0].clientX;
            touchT0 = performance.now();
        }, { passive: true });

        stackContainer.addEventListener('touchend', (e) => {
            if (isTransitioning) return;
            const t = e.changedTouches[0];
            const dy = touchY0 - t.clientY;
            const dx = t.clientX - touchX0;
            const dt = Math.max(performance.now() - touchT0, 1);
            const vy = Math.abs(dy) / dt;

            const verticalDominant = Math.abs(dy) >= Math.abs(dx) * 1.12;
            const distanceOk = Math.abs(dy) > 28;
            const flickOk = Math.abs(dy) > 12 && vy > 0.4;

            if (!verticalDominant) return;
            if (!distanceOk && !flickOk) return;

            if (dy > 0) moveNext();
            else movePrev();
        }, { passive: true });

        let lastWheelT = 0;
        stackContainer.addEventListener('wheel', (e) => {
            if (isTransitioning) return;
            const now = performance.now();
            if (now - lastWheelT < 540) return;
            if (Math.abs(e.deltaY) < 5) return;
            lastWheelT = now;
            if (e.deltaY > 0) moveNext();
            else movePrev();
        }, { passive: true });
    }

    // Nav Click
    navItems.forEach(btn => {
        btn.addEventListener('click', () => {
            const cat = btn.getAttribute('data-category');
            if (cat === currentCategory) return;
            currentCategory = cat;
            currentIndex = 0;
            navItems.forEach(i => i.classList.remove('active'));
            btn.classList.add('active');
            updateIndicator(btn);
            btn.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
            cardStage.style.opacity = '0';
            setTimeout(() => { renderStack(); cardStage.style.opacity = '1'; }, 300);
        });
    });

    // Intro Sequence (Manual Swipe Entry)
    introScene.style.display = 'flex';
    mainContent.style.opacity = '0';

    function exitIntro() {
        if (introScene.classList.contains('intro-slide-up')) return;
        if (window.startSidrLeaves) window.startSidrLeaves(); // Start leaves ONLY now
        introScene.classList.add('intro-slide-up');
        mainContent.style.opacity = '1';
        renderStack();


        setTimeout(() => {
            const activeItem = document.querySelector('.nav-item.active');
            if (activeItem) updateIndicator(activeItem);
        }, 100);
        setTimeout(() => { introScene.style.display = 'none'; }, 1500);
    }

    // Detect swipe up anywhere on intro (capture: true so GIF/images never eat the gesture)
    let introStartY = 0;
    let introStartX = 0;
    let introStartT = 0;
    let introTouchId = null;

    function onIntroTouchStart(e) {
        if (introScene.classList.contains('intro-slide-up')) return;
        if (e.targetTouches.length !== 1) return;
        const t = e.targetTouches[0];
        introTouchId = t.identifier;
        introStartY = t.clientY;
        introStartX = t.clientX;
        introStartT = performance.now();
    }

    function onIntroTouchEnd(e) {
        if (introScene.classList.contains('intro-slide-up')) return;
        const t = Array.from(e.changedTouches).find((c) => c.identifier === introTouchId);
        if (!t) return;
        introTouchId = null;
        const dy = introStartY - t.clientY;
        const dx = t.clientX - introStartX;
        const dt = Math.max(performance.now() - introStartT, 1);
        const vy = Math.abs(dy) / dt;
        const verticalOk = Math.abs(dy) >= Math.abs(dx) * 1.05;
        const distanceOk = Math.abs(dy) > 30;
        const flickOk = Math.abs(dy) > 14 && vy > 0.32;
        if (!verticalOk) return;
        if (!distanceOk && !flickOk) return;
        if (dy > 0) exitIntro();
    }

    introScene.addEventListener('touchstart', onIntroTouchStart, { passive: true, capture: true });
    introScene.addEventListener('touchend', onIntroTouchEnd, { passive: true, capture: true });
    introScene.addEventListener('touchcancel', () => { introTouchId = null; }, { passive: true, capture: true });

    // Also exit on click for desktop users
    introScene.addEventListener('click', exitIntro);

    window.addEventListener('resize', () => {

        const activeItem = document.querySelector('.nav-item.active');
        if (activeItem) updateIndicator(activeItem);
    });
});
