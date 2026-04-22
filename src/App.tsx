import { Routes, Route } from 'react-router-dom';
import MainLayout from './layouts/MainLayout';
import Home from './pages/Home';
import Types from './pages/Types';
import Overview from './pages/Overview';
import OsDetail from './pages/OsDetail';
import Comparison from './pages/Comparison';
import History from './pages/History';

function App() {
    return (
        <Routes>
            <Route element={<MainLayout />}>
                <Route path="/" element={<Home />} />
                <Route path="/types" element={<Types />} />
                <Route path="/overview" element={<Overview />} />
                <Route path="/overview/:id" element={<OsDetail />} />
                <Route path="/comparison" element={<Comparison />} />
                <Route path="/history" element={<History />} />
            </Route>
        </Routes>
    );
}

export default App;
