import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  LoadingContainer,
  LoadingSpinner,
  LoadingText,
  ErrorContainer,
  NotFoundContainer,
  BackLink,
  DetailsCard,
  HeaderSection,
  RepoTitle,
  RepoDescription,
  GitHubButton,
  StatsGrid,
  StatCard,
  StatValue,
  StatLabel,
  LanguagesSection,
  LanguagesTitle,
  LanguagesList,
  LanguageTag
} from './styles/RepoDetailsStyles';

function RepoDetails() {
  const { name } = useParams();
  const [repo, setRepo] = useState(null);
  const [languages, setLanguages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchRepo() {
      try {
        const repoRes = await fetch(`https://api.github.com/repos/godaddy/${name}`);
        if (!repoRes.ok) {
          throw new Error(`Failed to fetch repository: ${repoRes.status}`);
        }
        const repoData = await repoRes.json();
        
        const langRes = await fetch(`https://api.github.com/repos/godaddy/${name}/languages`);
        if (!langRes.ok) {
          throw new Error(`Failed to fetch languages: ${langRes.status}`);
        }
        const langData = await langRes.json();
        
        setRepo(repoData);
        setLanguages(Object.keys(langData));
        setLoading(false);
      } catch (err) {
        setError('Failed to fetch repository details');
        setLoading(false);
      }
    }
    fetchRepo();
  }, [name]);

  if (loading) return (
    <LoadingContainer>
      <LoadingSpinner data-testid="loading-spinner" />
      <LoadingText>Loading repository details...</LoadingText>
    </LoadingContainer>
  );
  
  if (error) return (
    <ErrorContainer>
      <h3>Error</h3>
      <p>{error}</p>
      <Link to="/">← Back to repositories</Link>
    </ErrorContainer>
  );
  
  if (!repo) return (
    <NotFoundContainer>
      <h3>Repository not found</h3>
      <Link to="/">← Back to repositories</Link>
    </NotFoundContainer>
  );

  return (
    <div>
      <Link to="/" style={{ textDecoration: 'none' }}>
        <BackLink>← Back to repositories</BackLink>
      </Link>

      <DetailsCard>
        <HeaderSection>
          <RepoTitle>{repo.name}</RepoTitle>
          {repo.description && (
            <RepoDescription>{repo.description}</RepoDescription>
          )}
          
          <GitHubButton 
            href={repo.html_url} 
            target="_blank" 
            rel="noopener noreferrer"
          >
            <span>📖</span>
            View on GitHub
          </GitHubButton>
        </HeaderSection>

        <StatsGrid>
          <StatCard>
            <StatValue>⭐ {repo.stargazers_count}</StatValue>
            <StatLabel>Stars</StatLabel>
          </StatCard>
          
          <StatCard>
            <StatValue>🍴 {repo.forks_count}</StatValue>
            <StatLabel>Forks</StatLabel>
          </StatCard>
          
          <StatCard>
            <StatValue>🐛 {repo.open_issues_count}</StatValue>
            <StatLabel>Open Issues</StatLabel>
          </StatCard>
          
          <StatCard>
            <StatValue>👀 {repo.watchers_count}</StatValue>
            <StatLabel>Watchers</StatLabel>
          </StatCard>
        </StatsGrid>

        {languages.length > 0 && (
          <LanguagesSection>
            <LanguagesTitle>Languages Used</LanguagesTitle>
            <LanguagesList>
              {languages.map(lang => (
                <LanguageTag key={lang}>{lang}</LanguageTag>
              ))}
            </LanguagesList>
          </LanguagesSection>
        )}
      </DetailsCard>
    </div>
  );
}

export default RepoDetails;
