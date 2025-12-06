import logo from './logo.svg';
import './App.css';
import Preloader from './Preloader';
import  Navbar  from '../src/Navbar';
import Mainbanner from './Home/Mainbanner';
import About from './Home/About';
import Services from './Home/Services';
import Portofolio from './Home/Portfolio';
import Footer from './Home/Footer';

function App() {
  return (
    <div className="App">
      
      <Navbar/>
      <Mainbanner/>
      <About/>
      <Services/>
      <Portofolio/>
      <Footer/>
    </div>
  );
}

export default App;
