import React, { Suspense, lazy } from 'react';
import Navbar from './components/Navbar';
import './App.css';

// Performance Optimization: Lazy loading components
const About = lazy(() => import('./components/About'));
const Projects = lazy(() => import('./components/Projects'));
const Skills = lazy(() => import('./components/Skills'));
const Resume = lazy(() => import('./components/Resume'));
const Contact = lazy(() => import('./components/Contact'));

// Loading fallback component
const Loader = () => <div className="loader">Loading portfolio...</div>;

function App() {
  return (
    <div className="App">
      <Navbar />
      <main>
        <Suspense fallback={<Loader />}>
          <About />
          <Projects />
          <Skills />
          <Resume />
          <Contact />
        </Suspense>
      </main>
      <footer>
        <p>&copy; {new Date().getFullYear()} Professional Portfolio. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default App;