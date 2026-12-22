/* 熱門貼文分析頁：滾動疊加圖卡阻尼平滑滾動 */
document.addEventListener('DOMContentLoaded', () => {
    const periodsSection = document.querySelector('.periods-section');
    if (!periodsSection) return;

    let targetY = window.scrollY;
    let currentY = window.scrollY;
    let isAnimating = false;

    const DAMPING = 0.56;
    const LERP = 0.14;

    function animate() {
        const diff = targetY - currentY;
        if (Math.abs(diff) > 0.5) {
            currentY += diff * LERP;
            window.scrollTo(0, currentY);
            requestAnimationFrame(animate);
        } else {
            currentY = targetY;
            window.scrollTo(0, currentY);
            isAnimating = false;
        }
    }

    window.addEventListener(
        'wheel',
        (e) => {
            if (e.ctrlKey || Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;

            const rect = periodsSection.getBoundingClientRect();
            const inPeriods = rect.top < window.innerHeight * 0.85 && rect.bottom > window.innerHeight * 0.15;
            if (!inPeriods) return;

            e.preventDefault();
            if (!isAnimating) {
                currentY = window.scrollY;
                targetY = currentY;
            }

            const maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
            targetY = Math.max(0, Math.min(maxScroll, targetY + e.deltaY * DAMPING));

            if (!isAnimating) {
                isAnimating = true;
                requestAnimationFrame(animate);
            }
        },
        { passive: false }
    );

    window.addEventListener('scroll', () => {
        if (!isAnimating) {
            currentY = window.scrollY;
            targetY = currentY;
        }
    });

    /* Threads 引言圖卡翻頁控制 */
    const pages = document.querySelectorAll('.tquote-page');
    const dots = document.querySelectorAll('.tquote-dot');
    const prevBtn = document.getElementById('tquote-prev');
    const nextBtn = document.getElementById('tquote-next');
    const counter = document.getElementById('tquote-counter');

    if (pages.length > 0 && prevBtn && nextBtn) {
        let currentPage = 0;
        const totalPages = pages.length;

        function goToPage(index) {
            currentPage = (index + totalPages) % totalPages;
            pages.forEach((page, i) => {
                page.classList.toggle('is-active', i === currentPage);
            });
            dots.forEach((dot, i) => {
                const active = i === currentPage;
                dot.classList.toggle('is-active', active);
                dot.setAttribute('aria-selected', active ? 'true' : 'false');
            });
            if (counter) {
                counter.textContent = `${currentPage + 1} / ${totalPages}`;
            }
        }

        prevBtn.addEventListener('click', () => goToPage(currentPage - 1));
        nextBtn.addEventListener('click', () => goToPage(currentPage + 1));
        dots.forEach((dot, i) => {
            dot.addEventListener('click', () => goToPage(i));
        });
    }
});
