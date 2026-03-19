.. _theming-improvement:

Improved Theming Documentation
==============================

This document contains the proposed improvements to the theming documentation
for Converse.js, addressing issue #2919.

Quick Start: Creating a Custom Theme
------------------------------------

This guide will walk you through creating a custom theme for Converse.js in a
new project without modifying the original source files.

Prerequisites
~~~~~~~~~~~~~

- Node.js 14+ and npm
- Basic knowledge of JavaScript, CSS, and webpack

Step 1: Create a New Project
~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Create a new directory for your custom themed Converse.js project:

.. code-block:: bash

    mkdir my-converse-theme
    cd my-converse-theme
    npm init -y

Step 2: Install Dependencies
~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Install Converse.js and the necessary build tools:

.. code-block:: bash

    npm install converse.js
    npm install --save-dev webpack webpack-cli webpack-dev-server html-webpack-plugin css-loader style-loader sass sass-loader

Step 3: Create the Project Structure
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Create the following directory structure:

.. code-block:: text

    my-converse-theme/
    ├── src/
    │   ├── index.js
    │   ├── index.html
    │   └── styles/
    │       └── custom-theme.scss
    ├── package.json
    └── webpack.config.js

Step 4: Configure Webpack
~~~~~~~~~~~~~~~~~~~~~~~~~

Create ``webpack.config.js``:

.. code-block:: javascript

    const path = require('path');
    const HtmlWebpackPlugin = require('html-webpack-plugin');

    module.exports = {
        entry: './src/index.js',
        output: {
            filename: 'bundle.js',
            path: path.resolve(__dirname, 'dist'),
            clean: true,
        },
        plugins: [
            new HtmlWebpackPlugin({
                template: './src/index.html',
            }),
        ],
        module: {
            rules: [
                {
                    test: /\.scss$/,
                    use: ['style-loader', 'css-loader', 'sass-loader'],
                },
            ],
        },
    };

Step 5: Create Your Custom Theme
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Create ``src/styles/custom-theme.scss``:

.. code-block:: scss

    .conversejs.theme-my-custom {
        --primary-color: #e91e63;
        --background-color: #fff0f5;
        --text-color: #4a4a4a;
        --border-color: #f8bbd0;
        // ... add more CSS variables
    }

Step 6: Create the Entry Point
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Create ``src/index.js``:

.. code-block:: javascript

    import 'converse.js';
    import './styles/custom-theme.scss';

    converse.initialize({
        theme: 'my-custom',
        bosh_service_url: 'https://your-xmpp-server/http-bind',
        view_mode: 'embedded',
    });

Step 7: Create the HTML Template
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Create ``src/index.html``:

.. code-block:: html

    <!DOCTYPE html>
    <html>
    <head>
        <meta charset="UTF-8">
        <title>My Custom Converse Theme</title>
    </head>
    <body>
        <div id="conversejs-chat"></div>
    </body>
    </html>

Step 8: Build and Run
~~~~~~~~~~~~~~~~~~~~~

Add scripts to your ``package.json``:

.. code-block:: json

    {
        "scripts": {
            "build": "webpack --mode production",
            "dev": "webpack serve --mode development"
        }
    }

Then run:

.. code-block:: bash

    npm run dev

Your custom themed Converse.js should now be running at http://localhost:9000!

Customizing Templates with Webpack Aliases
------------------------------------------

To customize templates without modifying the original files, use webpack aliases:

1. Create your custom template in ``src/templates/custom-message.js``

2. Add an alias in ``webpack.config.js``:

   .. code-block:: javascript

       resolve: {
           alias: {
               './templates/message.js': path.resolve(__dirname, 'src/templates/custom-message.js'),
           },
       },

3. Now when Converse.js imports ``./templates/message.js``, it will use your custom version!

Complete Example Project
------------------------

For a complete working example, see the `converse-custom-theme-example`_ repository.

This example includes:

- Complete webpack configuration
- Custom SCSS theme with CSS variables
- Custom template overrides
- Development and production build scripts
- Detailed documentation

.. _converse-custom-theme-example: https://github.com/yourusername/converse-custom-theme-example

Available CSS Variables
-----------------------

Here is a reference of CSS variables you can customize in your theme:

Primary Colors
~~~~~~~~~~~~~~

- ``--primary-color`` - Main brand color
- ``--primary-color-light`` - Lighter variant for hover states
- ``--primary-color-dark`` - Darker variant for active states

Background Colors
~~~~~~~~~~~~~~~~~

- ``--background-color`` - Main background
- ``--background-color-light`` - Lighter background areas
- ``--background-color-dark`` - Darker background areas

Text Colors
~~~~~~~~~~~

- ``--text-color`` - Main text color
- ``--text-color-light`` - Secondary text
- ``--text-color-dark`` - Emphasized text
- ``--inverse-text-color`` - Text on dark backgrounds

UI Element Colors
~~~~~~~~~~~~~~~~~

- ``--button-background`` - Primary button background
- ``--button-text-color`` - Primary button text
- ``--input-background`` - Input field background
- ``--input-border`` - Input field border
- ``--border-color`` - General borders

For a complete list, see the `Converse.js source code`_ or the example theme file.

.. _Converse.js source code: https://github.com/conversejs/converse.js/tree/master/src/shared/styles/themes

Troubleshooting
---------------

Theme Not Applied
~~~~~~~~~~~~~~~~~

1. Ensure the theme name in your JavaScript config matches the CSS class name
2. Check that your SCSS file is imported in your entry point
3. Verify there are no CSS syntax errors

Templates Not Overriding
~~~~~~~~~~~~~~~~~~~~~~~~

1. Double-check the webpack alias path matches the import path exactly
2. Ensure your template exports a default function
3. Check webpack's resolve errors in the console

Build Errors
~~~~~~~~~~~~

If you encounter build errors:

.. code-block:: bash

    # Clear dependencies and reinstall
    rm -rf node_modules package-lock.json
    npm install

    # Try building again
    npm run build

