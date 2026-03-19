// =============================================================================
// Converse.js Custom Theme Example - Main Entry Point
// =============================================================================
// This file shows how to import and initialize Converse.js with a custom theme
// in your own project.
// =============================================================================

// Import Converse.js
import 'converse.js';

// Import our custom theme styles
import './styles/custom-theme.scss';

// Import any additional custom CSS
import './styles/custom-overrides.css';

// Wait for DOM to be ready
document.addEventListener('DOMContentLoaded', () => {
    
    // Initialize Converse.js with custom configuration
    converse.initialize({
        // =================================================================
        // THEME CONFIGURATION
        // =================================================================
        // Set our custom theme name (must match the CSS class defined in our theme file)
        theme: 'custom-pink',
        
        // Optional: Set a different theme for dark mode
        // dark_theme: 'custom-pink-dark',
        
        // =================================================================
        // BASIC CONFIGURATION
        // =================================================================
        // Replace with your XMPP server details
        bosh_service_url: 'https://conversejs.org/http-bind',
        
        // View mode - 'fullscreen' or 'embedded'
        view_mode: 'embedded',
        
        // Auto-login (set to false for production)
        auto_login: false,
        
        // Allow user to specify their own XMPP server
        allow_user_defined_connection: true,
        
        // =================================================================
        // CUSTOMIZATION OPTIONS
        // =================================================================
        // Show/hide various UI elements
        show_controlbox_by_default: true,
        allow_logout: true,
        allow_muc_invitations: true,
        
        // =================================================================
        // DEBUGGING (disable in production)
        // =================================================================
        debug: true,
    });
    
    console.log('✅ Converse.js initialized with custom-pink theme!');
    console.log('📁 Custom templates are loaded via webpack aliases');
    console.log('🎨 Custom styles are imported from src/styles/');
});
