// Toggle curtida
function toggleLike(button) {
    const likeBtn = button.closest('.like-btn');
    const countSpan = likeBtn.querySelector('.count');
    let count = parseInt(countSpan.textContent);

    if (likeBtn.classList.contains('liked')) {
        likeBtn.classList.remove('liked');
        count--;
    } else {
        likeBtn.classList.add('liked');
        count++;
    }

    countSpan.textContent = count;
}

// Abrir/fechar comentários
function openComments(button) {
    const videoCard = button.closest('.video-card');
    const commentsSection = videoCard.querySelector('.comments-section');
    
    commentsSection.classList.toggle('hidden');
    
    // Scroll para a seção de comentários
    if (!commentsSection.classList.contains('hidden')) {
        setTimeout(() => {
            commentsSection.querySelector('.comment-input input').focus();
        }, 100);
    }

    // Incrementar contador de comentários quando abrir
    if (!commentsSection.classList.contains('hidden')) {
        const commentCount = button.querySelector('.count');
        let count = parseInt(commentCount.textContent);
        // Não incrementa automaticamente, apenas mostra os comentários existentes
    }
}

// Adicionar comentário
function addComment(button) {
    const commentInput = button.closest('.comment-input').querySelector('input');
    const commentText = commentInput.value.trim();

    if (commentText === '') {
        alert('Digite um comentário!');
        return;
    }

    // Criar novo comentário
    const commentsList = button.closest('.comments-section').querySelector('.comments-list');
    const newComment = document.createElement('div');
    newComment.className = 'comment';
    newComment.innerHTML = `<strong>@você:</strong> ${commentText}`;

    commentsList.appendChild(newComment);
    commentInput.value = '';

    // Incrementar contador
    const videoCard = button.closest('.video-card');
    const commentBtn = videoCard.querySelector('.comment-btn');
    const commentCount = commentBtn.querySelector('.count');
    let count = parseInt(commentCount.textContent);
    commentCount.textContent = count + 1;

    // Scroll para o novo comentário
    commentsList.scrollTop = commentsList.scrollHeight;
}

// Compartilhar vídeo
function shareVideo(button) {
    const videoCard = button.closest('.video-card');
    const userInfo = videoCard.querySelector('.user-details h4').textContent;
    const description = videoCard.querySelector('.user-details p').textContent;

    // Simular compartilhamento
    const shareText = `Confira este vídeo no TikTok: ${userInfo} - ${description}`;

    // Tentar usar a API nativa de compartilhamento se disponível
    if (navigator.share) {
        navigator.share({
            title: 'TikTok Video',
            text: shareText,
            url: window.location.href
        }).catch(err => {
            // Se o usuário cancelar, não fazer nada
        });
    } else {
        // Fallback: copiar para clipboard e mostrar notificação
        navigator.clipboard.writeText(shareText).then(() => {
            showNotification('Vídeo copiado para compartilhar!');
        }).catch(() => {
            showNotification('Vídeo compartilhado!');
        });
    }

    // Incrementar contador de compartilhamentos
    const shareCount = button.querySelector('.count');
    let count = parseInt(shareCount.textContent);
    shareCount.textContent = count + 1;
}

// Mostrar notificação
function showNotification(message) {
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.textContent = message;
    document.body.appendChild(notification);

    setTimeout(() => {
        notification.classList.add('hide');
        setTimeout(() => {
            notification.remove();
        }, 300);
    }, 2000);
}

// Auto-play de vídeos
const videoObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        const video = entry.target.querySelector('video');
        if (entry.isIntersecting) {
            video.play();
        } else {
            video.pause();
        }
    });
}, { threshold: 0.5 });

document.querySelectorAll('.video-card').forEach(card => {
    videoObserver.observe(card);
});

// Fechar comentários ao clicar fora
document.addEventListener('click', (e) => {
    // Se clicou em um comentário ou dentro da seção de comentários, não fazer nada
    if (e.target.closest('.comments-section') || e.target.closest('.comment-btn')) {
        return;
    }
    
    // Fechar todas as seções de comentários
    document.querySelectorAll('.comments-section').forEach(section => {
        if (!section.classList.contains('hidden')) {
            // Apenas fechar se não for a seção que foi clicada
            if (!section.contains(e.target)) {
                section.classList.add('hidden');
            }
        }
    });
});

// Adicionar suporte a teclado
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        document.querySelectorAll('.comments-section').forEach(section => {
            section.classList.add('hidden');
        });
    }
    
    // Navegação com setas
    const videosContainer = document.querySelector('.videos-container');
    const videoHeight = window.innerHeight;
    
    if (e.key === 'ArrowDown') {
        e.preventDefault();
        videosContainer.scrollBy({
            top: videoHeight,
            behavior: 'smooth'
        });
    } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        videosContainer.scrollBy({
            top: -videoHeight,
            behavior: 'smooth'
        });
    }
});

console.log('🎵 TikTok Clone carregado com sucesso!');
