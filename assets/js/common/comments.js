/* Shared script: comments (used by several pages) */

(function() {
    const pageKey = 'viralson_comments_' + window.location.pathname.replace(/\/$/, '');
    const defaultComments = [
        {
            id: 'c1',
            author: 'Dr. Arthur Pendelton',
            avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=100&q=80',
            date: 'Yesterday at 3:42 PM',
            text: 'This is one of the most thorough and balanced write-ups I have read on this subject recently. The historical context provided makes the conclusions much more compelling.',
            likes: 14,
            userLiked: false
        },
        {
            id: 'c2',
            author: 'Maya Lin',
            avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=100&q=80',
            date: 'Today at 10:15 AM',
            text: 'Completely agree with the points raised here. Would love to see a follow-up piece delving into how regional policymakers are approaching these shifts.',
            likes: 8,
            userLiked: false
        }
    ];

    function getComments() {
        try {
            const stored = localStorage.getItem(pageKey);
            if (stored) {
                return JSON.parse(stored);
            }
        } catch (e) {
            console.warn('LocalStorage error:', e);
        }
        return defaultComments;
    }

    function saveComments(comments) {
        try {
            localStorage.setItem(pageKey, JSON.stringify(comments));
        } catch (e) {
            console.warn('LocalStorage save error:', e);
        }
        renderComments();
    }

    function updateCounts(count) {
        const totalEl = document.getElementById('commentsTotalCount');
        const headerCount = document.getElementById('headerCommentCount');
        if (totalEl) totalEl.textContent = count;
        if (headerCount) headerCount.textContent = count;
    }

    function escapeHTML(str) {
        const p = document.createElement('p');
        p.textContent = str;
        return p.innerHTML;
    }

    function renderComments() {
        const container = document.getElementById('commentsContainer');
        if (!container) return;

        const comments = getComments();
        updateCounts(comments.length);

        if (comments.length === 0) {
            container.innerHTML = `
                <div style="text-align: center; padding: 2rem; color: var(--text-light);">
                    <i class="far fa-comment-dots" style="font-size: 2.2rem; margin-bottom: 0.5rem; opacity: 0.5;"></i>
                    <p>No comments yet. Be the first to share your thoughts!</p>
                </div>
            `;
            return;
        }

        container.innerHTML = comments.map(c => `
            <div class="comment-card ${c.reported ? 'comment-flagged' : ''}" id="comment-${c.id}">
                <div class="comment-avatar-wrapper">
                    <img src="${c.avatar}" alt="${escapeHTML(c.author)}" class="comment-avatar">
                </div>
                <div class="comment-content-body">
                    <div class="comment-meta-row">
                        <span class="comment-author-name">${escapeHTML(c.author)}</span>
                        <span class="comment-timestamp">${c.date}</span>
                    </div>
                    <p class="comment-text-paragraph">${escapeHTML(c.text)}</p>
                    ${c.reported ? `
                        <div class="comment-reported-tag" style="display: inline-flex; align-items: center; gap: 6px; font-size: 0.78rem; color: var(--red); background: rgba(231, 76, 60, 0.1); padding: 3px 8px; border-radius: 4px; margin-bottom: 0.6rem; border: 1px solid rgba(231, 76, 60, 0.25);">
                            <i class="fas fa-shield-alt"></i> Flagged for moderator review (${escapeHTML(c.reportedReason || 'Policy check')})
                        </div>
                    ` : ''}
                    <div class="comment-actions-bar">
                        <button type="button" class="comment-action-btn like-btn ${c.userLiked ? 'liked' : ''}" onclick="toggleLike('${c.id}')" aria-label="Like comment">
                            <i class="${c.userLiked ? 'fas' : 'far'} fa-heart"></i>
                            <span>${c.likes}</span>
                        </button>
                        <button type="button" class="comment-action-btn reply-btn" onclick="startReply('${escapeHTML(c.author)}')" aria-label="Reply to comment">
                            <i class="fas fa-reply"></i> Reply
                        </button>
                        <button type="button" class="comment-action-btn report-btn ${c.reported ? 'reported' : ''}" onclick="openReportDialog('${c.id}')" ${c.reported ? 'disabled title="Comment is already reported"' : 'title="Report this comment for moderator review"'} aria-label="Report comment">
                            <i class="${c.reported ? 'fas fa-shield-alt' : 'far fa-flag'}"></i>
                            <span>${c.reported ? 'Reported' : 'Report'}</span>
                        </button>
                    </div>
                </div>
            </div>
        `).join('');
    }

    window.toggleLike = function(id) {
        const comments = getComments();
        const comment = comments.find(c => c.id === id);
        if (comment) {
            if (comment.userLiked) {
                comment.likes = Math.max(0, comment.likes - 1);
                comment.userLiked = false;
            } else {
                comment.likes = comment.likes + 1;
                comment.userLiked = true;
            }
            saveComments(comments);
        }
    };

    window.startReply = function(authorName) {
        const textarea = document.getElementById('commentText');
        if (textarea) {
            textarea.value = `@${authorName} `;
            textarea.focus();
            textarea.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
    };

    // --- Comment Report Confirmation Flow ---
    window.openReportDialog = function(commentId) {
        const modal = document.getElementById('commentReportModal');
        const targetInput = document.getElementById('reportTargetCommentId');
        if (modal && targetInput) {
            targetInput.value = commentId;
            modal.style.display = 'flex';
            document.body.style.overflow = 'hidden';
        }
    };

    window.closeReportDialog = function() {
        const modal = document.getElementById('commentReportModal');
        if (modal) {
            modal.style.display = 'none';
            document.body.style.overflow = '';
        }
    };

    window.handleConfirmReport = function(e) {
        e.preventDefault();
        const commentId = document.getElementById('reportTargetCommentId')?.value;
        const reason = document.getElementById('reportReasonSelect')?.value || 'Community guideline check';
        const email = (document.getElementById('reportEmail')?.value || '').trim();
        const details = (document.getElementById('reportDetails')?.value || '').trim();
        const statusEl = document.getElementById('reportStatus');
        if (!commentId) return;

        function setStatus(html, kind) { if (statusEl) { statusEl.innerHTML = html; statusEl.className = 'mc-status ' + (kind || ''); } }

        function finishReport(message) {
            const comments = getComments();
            const targetComment = comments.find(c => c.id === commentId);
            if (targetComment) {
                targetComment.reported = true;
                targetComment.reportedReason = reason;
                targetComment.reportedAt = new Date().toISOString();
                saveComments(comments);
            }
            closeReportDialog();
            setStatus('');
            const reportForm = document.getElementById('commentReportForm');
            if (reportForm) reportForm.reset();
            const statusMsg = document.getElementById('commentStatusMessage');
            if (statusMsg) {
                statusMsg.innerHTML = '<i class="fas fa-shield-alt" style="color: var(--green);"></i> ' + escapeHTML(message);
                statusMsg.style.display = 'inline';
                setTimeout(() => { statusMsg.style.display = 'none'; }, 6000);
            }
        }

        if (!window.viralsonSendReport) { finishReport('Comment reported to moderation team. Thank you!'); return; }

        const submitBtn = e.target && e.target.querySelector ? e.target.querySelector('button[type="submit"]') : null;
        if (submitBtn) submitBtn.disabled = true;
        setStatus('Sending your report…');
        // the complaint goes to Mailchimp (see assets/js/common/mailchimp.js)
        window.viralsonSendReport({ email: email, reason: reason, details: details, commentId: commentId }, function(ok, msg) {
            if (submitBtn) submitBtn.disabled = false;
            if (ok) { finishReport(msg); return; }
            const root = document.documentElement.getAttribute('data-root') || '';
            const to = (window.VIRALSON_MAILCHIMP && window.VIRALSON_MAILCHIMP.reportFallbackEmail) || 'support@viralson.com';
            const link = root + 'mail/index.html?to=' + encodeURIComponent(to) + '&subject=' + encodeURIComponent('Comment report: ' + reason) +
                '&body=' + encodeURIComponent('Page: ' + location.href + '\nComment ID: ' + commentId + '\nReason: ' + reason + '\n\n' + details);
            setStatus(escapeHTML(msg) + ' <a href="' + link + '">Send this report by email instead</a>', 'err');
        });
    };

    // Form Submit Handler
    const form = document.getElementById('commentForm');
    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            const authorInput = document.getElementById('commentAuthor');
            const emailInput = document.getElementById('commentEmail');
            const textInput = document.getElementById('commentText');
            const statusMsg = document.getElementById('commentStatusMessage');

            const author = authorInput.value.trim();
            const email = emailInput.value.trim();
            const text = textInput.value.trim();

            if (!author || !email || !text) return;

            const avatarIndex = (author.charCodeAt(0) % 5) + 1;
            const avatarOptions = [
                'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&q=80',
                'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=100&q=80',
                'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=100&q=80',
                'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=100&q=80',
                'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=100&q=80'
            ];

            const newComment = {
                id: 'c_' + Date.now(),
                author: author,
                avatar: avatarOptions[avatarIndex - 1],
                date: 'Just now',
                text: text,
                likes: 0,
                userLiked: false
            };

            const comments = getComments();
            comments.unshift(newComment);
            saveComments(comments);

            textInput.value = '';
            if (statusMsg) {
                statusMsg.textContent = '✓ Comment posted successfully!';
                statusMsg.style.display = 'inline';
                setTimeout(() => { statusMsg.style.display = 'none'; }, 4000);
            }

            // Scroll to newly added comment
            const newEl = document.getElementById('comment-' + newComment.id);
            if (newEl) {
                newEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }
        });
    }

    // Initial render
    renderComments();
})();

// Automatic Reading Time Calculator Script
(function() {
    function calculateAndPrependReadingTime() {
        const postBody = document.querySelector('.post-body');
        const metaBar = document.querySelector('.post-meta-bar');
        if (!postBody || !metaBar) return;

        // Extract text from the article content
        const articleText = (postBody.innerText || postBody.textContent || '').trim();
        // Count words accurately
        const words = articleText ? articleText.split(/\s+/).filter(w => w.length > 0) : [];
        const wordCount = words.length;

        // Average adult reading speed: ~200 words per minute
        const wordsPerMinute = 200;
        const readingMinutes = Math.max(1, Math.ceil(wordCount / wordsPerMinute));
        const readingTimeText = `${readingMinutes} min read`;

        // Check if already prepended
        let readingTimeItem = metaBar.querySelector('.post-reading-time');
        if (!readingTimeItem) {
            readingTimeItem = document.createElement('span');
            readingTimeItem.className = 'post-reading-time';
            // Prepend as the first child of the post meta bar
            metaBar.prepend(readingTimeItem);
        }

        readingTimeItem.innerHTML = `<i class="far fa-clock"></i> <span class="reading-time-value">${readingTimeText}</span>`;
        readingTimeItem.setAttribute('title', `Auto-calculated: ${wordCount.toLocaleString()} words (~200 words/min)`);
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', calculateAndPrependReadingTime);
    } else {
        calculateAndPrependReadingTime();
    }
})();
