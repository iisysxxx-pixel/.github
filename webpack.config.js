const path = require('path');

module.exports = {
  entry: './components/index.jsx',
  output: {
    filename: 'bundle.js',
    path: path.resolve(__dirname, 'dist'),
    publicPath: '/dist/',
  },
  module: {
    rules: [
      {
        test: /\.jsx?$/,
        exclude: /node_modules/,
        use: {
          loader: 'babel-loader',
          options: {
            presets: ['@babel/preset-react']
          }
        }
      },
      {
        test: /\.css$/,
        use: ['style-loader', 'css-loader']
      }
    ]
  },
  devServer: {
    static: {
      directory: __dirname,
    },
    host: '0.0.0.0',
    hot: true,
    port: 8787
  },
  resolve: {
    extensions: ['.js', '.jsx']
  }
};
