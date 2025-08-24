import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import RepoList from './RepoList';
import RepoDetails from './RepoDetails';
import {
  AppContainer,
  MainContent,
  Header,
  Title,
  Subtitle
} from './styles/AppStyles';
import './App.css';

function App() {
  return (
    <Router>
      <AppContainer>
        <MainContent>
          <Header>
            <Title>GoDaddy GitHub Repositories</Title>
            <Subtitle>Explore GoDaddy's open source projects</Subtitle>
          </Header>
          <Routes>
            <Route path="/" element={<RepoList />} />
            <Route path="/repo/:name" element={<RepoDetails />} />
          </Routes>
        </MainContent>
      </AppContainer>
    </Router>
  );
}

export default App;
