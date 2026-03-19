// =============================================================================
// Custom Message Template
// =============================================================================
// This file demonstrates how to override a Converse.js template using webpack
// aliases.
//
// The webpack.config.js has this alias:
//   './templates/message.js': path.resolve(__dirname, 'src/templates/custom-message.js')
//
// This means when Converse.js tries to import './templates/message.js', it will
// get this custom version instead of the original.
// =============================================================================

import { html } from 'lit-html';
import { __ } from 'i18n';

/**
 * Custom message template with additional styling and features
 * 
 * @param {Object} message - The message object
 * @param {Object} options - Rendering options
 * @returns {TemplateResult} lit-html template
 */
export default (message, options = {}) => {
    const { show_time = true, show_username = true } = options;
    
    // Get message properties
    const time = message.get('time');
    const username = message.get('username') || message.get('from');
    const body = message.get('body') || message.get('message');
    const is_me = message.get('sender') === 'me';
    
    // Custom CSS classes for our theme
    const messageClass = is_me ? 'message send' : 'message receive';
    const avatarClass = 'avatar';
    
    return html`
        <div class="${messageClass} custom-theme-message" data-msg-id="${message.get('msgid')}">
            <!-- Custom avatar with pink border -->
            <div class="${avatarClass} custom-avatar">
                ${getAvatarContent(message)}
            </div>
            
            <!-- Message content wrapper -->
            <div class="message-content-wrapper">
                <!-- Username and time header -->
                ${show_username ? html`
                    <div class="message-header">
                        <span class="username ${is_me ? 'me' : ''}">${username}</span>
                        ${show_time && time ? html`
                            <time class="message-time" datetime="${time}">
                                ${formatTime(time)}
                            </time>
                        ` : ''}
                    </div>
                ` : ''}
                
                <!-- Message body with custom styling -->
                <div class="message-box ${is_me ? 'send' : 'receive'}">
                    <div class="message-body">
                        ${body}
                    </div>
                    
                    <!-- Custom: Add a decorative element for our pink theme -->
                    <div class="message-accent"></div>
                </div>
                
                <!-- Custom: Message status indicators -->
                ${is_me ? html`
                    <div class="message-status">
                        ${getMessageStatus(message)}
                    </div>
                ` : ''}
            </div>
        </div>
    `;
};

/**
 * Get avatar content (initials or image)
 */
function getAvatarContent(message) {
    const username = message.get('username') || message.get('from') || '?';
    const avatar_url = message.get('avatar_url');
    
    if (avatar_url) {
        return html`<img src="${avatar_url}" alt="${username}" class="avatar-img" />`;
    }
    
    // Use initials as fallback
    const initials = username.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase();
    return html`<span class="avatar-initials">${initials}</span>`;
}

/**
 * Format time for display
 */
function formatTime(time) {
    const date = new Date(time);
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

/**
 * Get message status indicator
 */
function getMessageStatus(message) {
    const status = message.get('status');
    
    switch (status) {
        case 'sent':
            return html`<span class="status-sent" title="${__('Sent')}">✓</span>`;
        case 'delivered':
            return html`<span class="status-delivered" title="${__('Delivered')}">✓✓</span>`;
        case 'read':
            return html`<span class="status-read" title="${__('Read')}">✓✓</span>`;
        case 'error':
            return html`<span class="status-error" title="${__('Error')}">⚠</span>`;
        default:
            return html`<span class="status-pending" title="${__('Pending')}">○</span>`;
    }
}

// Export for potential direct usage
export { getAvatarContent, formatTime, getMessageStatus };
