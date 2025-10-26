// Get article ID from URL
const urlParams = new URLSearchParams(window.location.search);
const articleId = parseInt(urlParams.get('id'));

// Load article on page load
document.addEventListener('DOMContentLoaded', function() {
    loadArticle();
    setupMobileMenu();
});

function loadArticle() {
    const article = articlesData.find(a => a.id === articleId);
    
    if (!article) {
        document.querySelector('.article-full').innerHTML = `
            <div style="padding: 60px; text-align: center;">
                <h2>Article not found</h2>
                <p>Sorry, we couldn't find the article you're looking for.</p>
                <a href="index.html" class="read-more" style="margin-top: 20px;">
                    <i class="fas fa-arrow-left"></i> Back to Home
                </a>
            </div>
        `;
        return;
    }

    // Update page title
    document.title = `${article.title} - SipSavorly`;

    // Update breadcrumb
    document.getElementById('breadcrumbCategory').textContent = getCategoryName(article.category);

    // Update article content
    document.getElementById('articleCategory').textContent = getCategoryName(article.category);
    document.getElementById('articleTitle').textContent = article.title;
    document.getElementById('articleAuthor').textContent = article.author;
    document.getElementById('articleDate').textContent = article.date;
    document.getElementById('articleMainImage').src = article.image;
    document.getElementById('articleMainImage').alt = article.title;
    document.getElementById('articleContent').innerHTML = article.content;

    // Load related articles
    loadRelatedArticles(article.category, article.id);
}

function loadRelatedArticles(category, currentId) {
    const relatedArticles = articlesData
        .filter(a => a.category === category && a.id !== currentId)
        .slice(0, 3);

    const relatedGrid = document.getElementById('relatedArticles');
    
    if (relatedArticles.length === 0) {
        relatedGrid.innerHTML = `
            <p style="text-align: center; color: var(--text-secondary);">
                No related articles found.
            </p>
        `;
        return;
    }

    relatedGrid.innerHTML = relatedArticles.map(article => `
        <div class="article-card" onclick="window.location.href='article.html?id=${article.id}'">
            <img src="${article.image}" alt="${article.title}" class="article-image" loading="lazy">
            <div class="article-content">
                <div class="article-meta">
                    <span class="article-category">${getCategoryName(article.category)}</span>
                    <span class="article-date">${article.date}</span>
                </div>
                <h3 class="article-title">${article.title}</h3>
                <p class="article-excerpt">${article.excerpt}</p>
                <a href="article.html?id=${article.id}" class="read-more">
                    Read More <i class="fas fa-arrow-right"></i>
                </a>
            </div>
        </div>
    `).join('');
}

function getCategoryName(category) {
    const categories = {
        'fashion': 'Fashion & Accessories',
        'beauty': 'Health & Beauty',
        'home': 'Home & Garden',
        'travel': 'Travel & Accommodation',
        'finance': 'Finance & Insurance',
        'food': 'Food & Beverage'
    };
    return categories[category] || category;
}

function setupMobileMenu() {
    const mobileToggle = document.querySelector('.mobile-menu-toggle');
    const nav = document.querySelector('.nav');
    
    if (mobileToggle) {
        mobileToggle.addEventListener('click', () => {
            nav.classList.toggle('active');
        });
    }
}

// Share functions
function shareOnFacebook(event) {
    event.preventDefault();
    const url = encodeURIComponent(window.location.href);
    window.open(`https://www.facebook.com/sharer/sharer.php?u=${url}`, '_blank', 'width=600,height=400');
}

function shareOnTwitter(event) {
    event.preventDefault();
    const article = articlesData.find(a => a.id === articleId);
    const text = encodeURIComponent(article.title);
    const url = encodeURIComponent(window.location.href);
    window.open(`https://twitter.com/intent/tweet?text=${text}&url=${url}`, '_blank', 'width=600,height=400');
}

function shareOnPinterest(event) {
    event.preventDefault();
    const article = articlesData.find(a => a.id === articleId);
    const url = encodeURIComponent(window.location.href);
    const media = encodeURIComponent(article.image);
    const description = encodeURIComponent(article.title);
    window.open(`https://pinterest.com/pin/create/button/?url=${url}&media=${media}&description=${description}`, '_blank', 'width=600,height=400');
}

function copyLink(event) {
    event.preventDefault();
    const url = window.location.href;
    
    if (navigator.clipboard) {
        navigator.clipboard.writeText(url).then(() => {
            showCopyNotification();
        });
    } else {
        // Fallback for older browsers
        const textarea = document.createElement('textarea');
        textarea.value = url;
        textarea.style.position = 'fixed';
        textarea.style.opacity = '0';
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
        showCopyNotification();
    }
}

function showCopyNotification() {
    const notification = document.createElement('div');
    notification.textContent = 'Link copied to clipboard!';
    notification.style.cssText = `
        position: fixed;
        bottom: 30px;
        right: 30px;
        background: var(--primary-color);
        color: white;
        padding: 15px 25px;
        border-radius: 25px;
        box-shadow: 0 5px 15px var(--shadow);
        z-index: 10000;
        animation: slideInUp 0.3s ease;
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOutDown 0.3s ease';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 2000);
}

// Add CSS animations for notification
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInUp {
        from {
            transform: translateY(100px);
            opacity: 0;
        }
        to {
            transform: translateY(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOutDown {
        from {
            transform: translateY(0);
            opacity: 1;
        }
        to {
            transform: translateY(100px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

