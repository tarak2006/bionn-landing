const fs = require('fs');
const path = require('path');
const HtmlWebpackPlugin = require('html-webpack-plugin');

class CopyPublicPlugin {
  apply(compiler) {
    compiler.hooks.afterEmit.tap('CopyPublicPlugin', () => {
      const publicDir = path.resolve(__dirname, 'public');
      const distDir = path.resolve(__dirname, 'dist');
      if (fs.existsSync(publicDir)) {
        fs.cpSync(publicDir, distDir, { recursive: true });
      }
    });
  }
}

module.exports = (env, argv) => {
  const isProd = argv.mode === 'production';
  return {
    entry: './src/main.jsx',
    output: {
      path: path.resolve(__dirname, 'dist'),
      filename: isProd ? 'assets/bundle.[contenthash].js' : 'assets/bundle.js',
      publicPath: '/',
      clean: true,
    },
    resolve: {
      extensions: ['.js', '.jsx'],
    },
    module: {
      rules: [
        {
          test: /\.(js|jsx)$/,
          exclude: /node_modules/,
          use: {
            loader: '@sucrase/webpack-loader',
            options: {
              transforms: ['jsx'],
              jsxRuntime: 'automatic',
              production: isProd,
            },
          },
        },
        {
          test: /\.css$/,
          use: ['style-loader', 'css-loader'],
        },
      ],
    },
    plugins: [
      new HtmlWebpackPlugin({
        template: './index.html',
      }),
      new CopyPublicPlugin(),
    ],
    devServer: {
      historyApiFallback: true,
      hot: true,
      port: 5174,
      headers: {
        'Cache-Control': 'no-store',
      },
      static: {
        directory: path.resolve(__dirname, 'public'),
      },
    },
  };
};
