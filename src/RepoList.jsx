import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  LoadingContainer,
  LoadingSpinner,
  LoadingText,
  ErrorContainer,
  RepoGrid,
  RepoCard,
  RepoTitle,
  RepoDescription,
  RepoStats,
  LanguageTag
} from './styles/RepoListStyles';

function RepoList() {
  const [repos, setRepos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch('https://api.github.com/orgs/godaddy/repos')
      .then(res => res.json())
      .then(data => {
        setRepos(data);
        setLoading(false);
      })
      .catch(err => {
        setError('Failed to fetch repositories');
        setLoading(false);
      });
  }, []);

  if (loading) return (
    <LoadingContainer>
      <LoadingSpinner data-testid="loading-spinner" />
      <LoadingText>Loading repositories...</LoadingText>
    </LoadingContainer>
  );
  
  if (error) return (
    <ErrorContainer>
      <h3>Error</h3>
      <p>{error}</p>
    </ErrorContainer>
  );

  return (
    <RepoGrid>
      {repos.map(repo => (
        <Link 
          key={repo.id} 
          to={`/repo/${repo.name}`} 
          style={{ textDecoration: 'none' }}
        >
          <RepoCard>
            <div>
              <RepoTitle>{repo.name}</RepoTitle>
              <RepoDescription>
                {repo.description || 'No description available'}
              </RepoDescription>
            </div>
            <RepoStats>
              <span>⭐ {repo.stargazers_count}</span>
              <span>🍴 {repo.forks_count}</span>
              {repo.language && (
                <LanguageTag>{repo.language}</LanguageTag>
              )}
            </RepoStats>
          </RepoCard>
        </Link>
      ))}
    </RepoGrid>
  );
}

export default RepoList;
