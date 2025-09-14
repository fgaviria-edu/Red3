import React from 'react';
import Navbar from './components/Navbar';
import LeftColumn from './components/LeftColumn';
import MiddleColumn from './components/MiddleColumn';
import RightColumn from './components/RightColumn';
import Footer from './components/Footer';


function App() {
  return (
    <div className="w3-theme-l5">
      <Navbar />

      {/* Page Container */}
      <div className="w3-container w3-content" style={{maxWidth:'1400px', marginTop:'80px'}}>
        {/* The Grid */}
        <div className="w3-row">
          <LeftColumn />
          <MiddleColumn />
          <RightColumn />
        </div>
      </div>
      <br />
      <Footer />
    </div>
  );
}

export default App;