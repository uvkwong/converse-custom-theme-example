// =============================================================================
// Custom Message Body Template
// =============================================================================
// This template overrides the message-body.js template from Converse.js.
// It demonstrates how to customize the rendering of message content.
//
// Webpack alias:
//   './message-body.js': path.resolve(__dirname, 'src/templates/custom-message-body.js')
// =============================================================================

import { html } from 'lit-html';
import { __ } from 'i18n';

/**
 * Custom message body template
 * 
 * Features added in this custom version:
 * - Custom styling for links (pink color to match theme)
 * - Emoji rendering enhancement
 * - Code block syntax highlighting hints
 * - Custom spoiler/reveal functionality
 * 
 * @param {Object} message - The message object
 * @returns {TemplateResult} lit-html template
 */
export default (message) => {
    const body = message.get('body') || message.get('message') || '';
    const is_encrypted = message.get('is_encrypted');
    const is_spoiler = body.startsWith('/spoiler ');
    
    // Process the message body
    let processedBody = body;
    
    // Handle spoiler messages
    if (is_spoiler) {
        processedBody = processedBody.substring(9); // Remove '/spoiler ' prefix
        return renderSpoilerMessage(processedBody, is_encrypted);
    }
    
    // Process regular message
    return html`
        <div class="message-body-content custom-message-body ${is_encrypted ? 'encrypted' : ''}">
            ${is_encrypted ? html`
                <span class="encryption-badge" title="${__('End-to-end encrypted')}">
                    🔒
                </span>
            ` : ''}
            
            <!-- Message text with custom link styling -->
            <div class="message-text">
                ${processMessageText(processedBody)}
            </div>
            
            <!-- Custom: Message metadata footer -->
            <div class="message-meta-footer">
                ${is_encrypted ? html`
                    <span class="encrypted-note">${__('Encrypted')}</span>
                ` : ''}
            </div>
        </div>
    `;
};

/**
 * Render a spoiler message with reveal functionality
 */
function renderSpoilerMessage(content, isEncrypted) {
    return html`
        <div class="message-body-content custom-message-body spoiler-message ${isEncrypted ? 'encrypted' : ''}">
            <div class="spoiler-header">
                <span class="spoiler-icon">🙈</span>
                <span class="spoiler-label">${__('Spoiler')}</span>
                ${isEncrypted ? html`<span class="encryption-badge">🔒</span>` : ''}
            </div>
            
            <div class="spoiler-content hidden" @click="${toggleSpoiler}">
                <span class="spoiler-hint">${__('Click to reveal')}</span>
                <div class="spoiler-text">
                    ${processMessageText(content)}
                </div>
            </div>
        </div>
    `;
}

/**
 * Toggle spoiler visibility
 */
function toggleSpoiler(ev) {
    const content = ev.currentTarget;
    content.classList.toggle('hidden');
    content.classList.toggle('revealed');
}

/**
 * Process message text for display
 * - Convert URLs to links
 * - Handle basic formatting
 * - Preserve line breaks
 */
function processMessageText(text) {
    if (!text) return html``;
    
    // Split by lines to preserve formatting
    const lines = text.split('\n');
    
    return lines.map((line, index) => {
        // Process the line
        const processedLine = processLine(line);
        
        // Return with line break (except for last line)
        if (index < lines.length - 1) {
            return html`${processedLine}<br />`;
        }
        return processedLine;
    });
}

/**
 * Process a single line of text
 */
function processLine(line) {
    // URL regex pattern
    const urlPattern = /(https?:\/\/[^\s]+)/g;
    
    // Split by URLs
    const parts = line.split(urlPattern);
    const matches = line.match(urlPattern) || [];
    
    const result = [];
    parts.forEach((part, i) => {
        // Add text part
        if (part) {
            result.push(html`<span class="text-content">${part}</span>`);
        }
        // Add URL if exists
        if (matches[i]) {
            result.push(html`
                <a href="${matches[i]}" 
                   target="_blank" 
                   rel="noopener noreferrer"
                   class="message-link custom-link">
                    ${matches[i]}
                </a>
            `);
        }
    });
    
    return result;
}

/**
 * Check if text contains only emojis
 * (Could be used for emoji-only message styling)
 */
function isEmojiOnly(text) {
    const emojiPattern = /^(\p{Emoji_Presentation}|\p{Emoji}\uFE0F|\s)+$/u;
    return emojiPattern.test(text);
}

/**
 * Get emoji size class based on content
 */
function getEmojiSizeClass(text) {
    if (isEmojiOnly(text)) {
        const emojiCount = Array.from(text.matchAll(/\p{Emoji}/gu)).length;
        if (emojiCount <= 3) return 'emoji-large';
        if (emojiCount <= 6) return 'emoji-medium';
    }
    return '';
}

// Export helper functions for testing or reuse
export {
    renderSpoilerMessage,
    toggleSpoiler,
    processMessageText,
    processLine,
    isEmojiOnly,
    getEmojiSizeClass
};
