const path = require('path');

module.exports = {
  entry: './src/index.js',        
  output: {
    filename: 'bundle.js',        
    path: path.resolve(__dirname, 'dist'),
    clean: true,                  
  },
  mode: 'development',            
  module: {
    rules: [
      {
        test: /\.js$/,            
        exclude: /node_modules/,
        use: 'babel-loader',
      },
      {
        test: /\.css$/,           
        use: ['style-loader', 'css-loader'],
      },
      {
        test: /\.(png|jpg|jpeg|gif|svg)$/, 
        type: 'asset/resource',
      },
    ],
  },
  devServer: {
    static: './dist',
    hot: true,
    port: 3000,
  },
};
