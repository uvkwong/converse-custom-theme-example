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
      title: 'Converse.js Custom Theme Example',
    }),
  ],
  module: {
    rules: [
      {
        test: /\.scss$/,
        use: ['style-loader', 'css-loader', 'sass-loader'],
      },
      {
        test: /\.css$/,
        use: ['style-loader', 'css-loader'],
      },
    ],
  },
  resolve: {
    extensions: ['.js', '.scss', '.css'],
    // =========================================================================
    // WEBPACK ALIASES: This is the key to customizing Converse.js without
    // modifying the original source files.
    // =========================================================================
    alias: {
      // Example 1: Override a template file
      // When Converse.js imports './templates/message.js', it will get our custom version
      './templates/message.js': path.resolve(__dirname, 'src/templates/custom-message.js'),
      
      // Example 2: Override the message body template
      './message-body.js': path.resolve(__dirname, 'src/templates/custom-message-body.js'),
      
      // You can add more aliases here to override other templates
      // './templates/chatview.js': path.resolve(__dirname, 'src/templates/custom-chatview.js'),
    },
  },
  devServer: {
    static: {
      directory: path.join(__dirname, 'dist'),
    },
    compress: true,
    port: 9000,
    hot: true,
  },
};
