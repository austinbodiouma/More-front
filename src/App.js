import React from 'react';
import './App.css';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import CategoryList from './components/CategoryList';
import AdGrid from './components/AdGrid';
import Footer from './components/Footer';

function App() {
    return (
        <div className="App" style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
            <Navbar />
            <Hero />
            <AdGrid />
            <CategoryList />
            <Footer />
        </div>
    );
}

export default App;
