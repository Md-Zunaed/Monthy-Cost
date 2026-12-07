// offline CSS build for Monthly Cost. Run once:  npm install  &&  npm run build:css
module.exports = {
  darkMode: 'class',
  content: ['./pharmasia_hisab_app.html', './index.html'],
  theme: {
    extend: {
      fontFamily: { sans: ['Inter', 'system-ui', 'sans-serif'] },
      colors: { slate: { 850: '#151e32', 900: '#0f172a', 950: '#090d16' } }
    }
  }
};
