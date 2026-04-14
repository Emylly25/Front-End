import logo from './logo.svg';
import './App.css';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Dashboard from './pages/Dashboard';
import Relatorios from './pages/Relatorios';
import Configuracoes from './pages/Configuracoes';
import Suporte from './pages/Suporte';

function App() {
  return (
    <Router>
      <div className="App">
        <nav>
          <ul>
            <li><Link to="/">Dashboard</Link></li>
            <li><Link to="/relatorios">Relatórios</Link></li>
            <li><Link to="/configuracoes">Configurações</Link></li>
            <li><Link to="/suporte">Suporte</Link></li>
          </ul>
        </nav>
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/relatorios" element={<Relatorios />} />
            <Route path="/configuracoes" element={<Configuracoes />} />
            <Route path="/suporte" element={<Suporte />} />
          </Routes>
      </div>
    </Router>  
  );
}

export default App;

//<header className="App-header">
//<img src={logo} className="App-logo" alt="logo" />
//<p>
//Edit <code>src/App.js</code> and save to reload.
//</p>
//<a className="App-link" href="https://reactjs.org" target="_blank" rel="noopener noreferrer"
//>Learn React</a>
//</header>