import { useState, useEffect } from 'react';

const Home = ({ darkMode }) => {
  const [text, setText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [loopNum, setLoopNum] = useState(0);
  const [typingSpeed, setTypingSpeed] = useState(150);
  
  
  
  const roles = ['Full Stack Developer', 'React.js Developer', 'UI/UX Enthusiast', 'Problem Solver'];
  
 
  useEffect(() => {
    const handleTyping = () => {
      const i = loopNum % roles.length;
      const fullText = roles[i];

      setText(isDeleting 
        ? fullText.substring(0, text.length - 1)
        : fullText.substring(0, text.length + 1)
      );

      setTypingSpeed(isDeleting ? 75 : 150);

      if (!isDeleting && text === fullText) {
        setTimeout(() => setIsDeleting(true), 1000);
      } else if (isDeleting && text === '') {
        setIsDeleting(false);
        setLoopNum(loopNum + 1);
      }
    };

    const timer = setTimeout(handleTyping, typingSpeed);
    return () => clearTimeout(timer);
  }, [text, isDeleting, loopNum, roles]);

  return (
    <section id="home" className={`min-h-screen flex items-center justify-center relative overflow-hidden ${darkMode ? 'bg-gray-900' : 'bg-white'}`}>
      {/* Grid Background */}
      <div className={`absolute inset-0 opacity-10 ${darkMode ? 'bg-grid-white' : 'bg-grid-black'}`}></div>
      
      {/* Animated Background Elements */}
      <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-blue-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob"></div>
      <div className="absolute top-1/3 right-1/4 w-72 h-72 bg-yellow-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-2000"></div>
      <div className="absolute bottom-1/4 left-1/2 w-72 h-72 bg-pink-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-4000"></div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center">
          {/* Profile Image */}
          <div className="mb-8 flex justify-center">
            <div className={`relative w-48 h-48 rounded-full border-4 ${darkMode ? 'border-gray-600' : 'border-gray-300'} p-2`}>
              <div className={`w-full h-full rounded-full ${darkMode ? 'bg-gray-700' : 'bg-gray-200'} flex items-center justify-center`}>
                <span className={`text-4xl font-bold ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                  MB
                </span>
              </div>
              {/* You can replace the above with an actual image:
              <img 
                src="/path-to-your-image.jpg" 
                alt="Muhammad Bilal" 
                className="w-full h-full rounded-full object-cover"
              />
              */}
            </div>
          </div>

          {/* Main Heading */}
          <h1 className={`text-5xl md:text-7xl font-bold mb-6 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
            Hi, I'm <span className="text-blue-600">Muhammad Bilal</span>
          </h1>

          {/* Typing Animation */}
          <div className="h-16 mb-6">
            <h2 className={`text-2xl md:text-4xl font-semibold ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
              I'm a <span className="text-blue-500">{text}</span>
              <span className="animate-pulse">|</span>
            </h2>
          </div>

          {/* Description */}
          <p className={`text-xl md:text-2xl max-w-3xl mx-auto mb-8 leading-relaxed ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
            I create beautiful, responsive web applications using modern technologies like 
            <span className="text-blue-500 font-semibold"> React.js</span>, 
            <span className="text-blue-500 font-semibold"> Tailwind CSS</span>, and 
            <span className="text-blue-500 font-semibold"> JavaScript</span>.
          </p>

          {/* Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
            <a
              href="#projects"
              className={`px-8 py-4 text-lg font-semibold rounded-lg transition-all duration-300 transform hover:scale-105 ${
                darkMode 
                  ? 'bg-blue-600 text-white hover:bg-blue-700' 
                  : 'bg-blue-600 text-white hover:bg-blue-700'
              }`}
            >
              View My Work
            </a>
            <a
              href="#contact"
              className={`px-8 py-4 text-lg font-semibold rounded-lg border-2 transition-all duration-300 transform hover:scale-105 ${
                darkMode 
                  ? 'border-blue-600 text-blue-400 hover:bg-blue-600 hover:text-white' 
                  : 'border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white'
              }`}
            >
              Get In Touch
            </a>
          </div>

          {/* Social Links */}
          <div className="flex justify-center space-x-6 mb-12">
            {[
              { name: 'GitHub', icon: '🐱', url: 'https://github.com' },
              { name: 'LinkedIn', icon: '💼', url: 'https://linkedin.com' },
              { name: 'Twitter', icon: '🐦', url: 'https://twitter.com' },
              { name: 'Email', icon: '✉️', url: 'mailto:your.email@example.com' },
            ].map((social) => (
              <a
                key={social.name}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                className={`text-2xl p-3 rounded-full transition-all duration-300 transform hover:scale-110 ${
                  darkMode 
                    ? 'bg-gray-800 text-gray-300 hover:bg-blue-600 hover:text-white' 
                    : 'bg-gray-100 text-gray-600 hover:bg-blue-600 hover:text-white'
                }`}
                aria-label={social.name}
              >
                {social.icon}
              </a>
            ))}
          </div>

          {/* Scroll Indicator */}
          <div className="animate-bounce">
            <div className={`w-6 h-10 border-2 rounded-full flex justify-center ${
              darkMode ? 'border-gray-400' : 'border-gray-600'
            }`}>
              <div className={`w-1 h-3 rounded-full mt-2 ${
                darkMode ? 'bg-gray-400' : 'bg-gray-600'
              }`}></div>
            </div>
          </div>
        </div>
      </div>

              

      
    </section>
  );
};

export default Home;