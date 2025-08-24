import styled, { keyframes } from 'styled-components';
import { colors, media } from './commonStyles';

const spin = keyframes`
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
`;

export const LoadingContainer = styled.div`
  text-align: center;
  padding: 60px;

  ${media.mobile} {
    padding: 40px 20px;
  }
`;

export const LoadingSpinner = styled.div`
  display: inline-block;
  width: 40px;
  height: 40px;
  border: 4px solid #f3f3f3;
  border-top: 4px solid ${colors.primary};
  border-radius: 50%;
  animation: ${spin} 1s linear infinite;
`;

export const LoadingText = styled.p`
  margin-top: 20px;
  color: ${colors.textSecondary};
`;

export const ErrorContainer = styled.div`
  text-align: center;
  padding: 40px;
  color: ${colors.error};
  background-color: ${colors.errorBg};
  border: 1px solid ${colors.errorBorder};
  border-radius: 8px;
  margin: 20px 0;

  h3 {
    margin: 0 0 10px 0;
  }

  p {
    margin: 0 0 15px 0;
  }

  a {
    color: ${colors.primary};
    text-decoration: none;
    
    &:hover {
      color: ${colors.primaryHover};
    }
  }
`;

export const NotFoundContainer = styled.div`
  text-align: center;
  padding: 40px;

  h3 {
    margin: 0 0 15px 0;
    color: ${colors.text};
  }

  a {
    color: ${colors.primary};
    text-decoration: none;
    
    &:hover {
      color: ${colors.primaryHover};
    }
  }
`;

export const BackLink = styled.div`
  display: inline-flex;
  align-items: center;
  color: ${colors.primary};
  text-decoration: none;
  margin-bottom: 30px;
  font-size: 14px;
  font-weight: 500;

  &:hover {
    color: ${colors.primaryHover};
  }

  ${media.mobile} {
    margin-bottom: 20px;
    font-size: 13px;
  }
`;

export const DetailsCard = styled.div`
  background-color: ${colors.white};
  border-radius: 16px;
  padding: 40px;
  box-shadow: 0 4px 20px rgba(0,0,0,0.1);
  border: 1px solid ${colors.border};

  ${media.mobile} {
    padding: 20px;
    border-radius: 12px;
  }
`;

export const HeaderSection = styled.div`
  margin-bottom: 30px;

  ${media.mobile} {
    margin-bottom: 20px;
  }
`;

export const RepoTitle = styled.h1`
  margin: 0 0 12px 0;
  color: ${colors.text};
  font-size: 32px;
  font-weight: 700;

  ${media.mobile} {
    font-size: 24px;
    margin-bottom: 8px;
  }
`;

export const RepoDescription = styled.p`
  margin: 0 0 20px 0;
  color: ${colors.textSecondary};
  font-size: 18px;
  line-height: 1.5;

  ${media.mobile} {
    font-size: 16px;
    margin-bottom: 15px;
  }
`;

export const GitHubButton = styled.a`
  display: inline-flex;
  align-items: center;
  background-color: ${colors.success};
  color: ${colors.white};
  padding: 12px 20px;
  border-radius: 8px;
  text-decoration: none;
  font-weight: 600;
  font-size: 14px;
  transition: background-color 0.2s;

  &:hover {
    background-color: ${colors.successHover};
  }

  span {
    margin-right: 8px;
  }

  ${media.mobile} {
    padding: 10px 16px;
    font-size: 13px;
  }
`;

export const StatsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 20px;
  margin-bottom: 30px;

  ${media.mobile} {
    grid-template-columns: repeat(2, 1fr);
    gap: 15px;
    margin-bottom: 20px;
  }
`;

export const StatCard = styled.div`
  background-color: ${colors.cardBg};
  padding: 20px;
  border-radius: 12px;
  text-align: center;

  ${media.mobile} {
    padding: 15px;
  }
`;

export const StatValue = styled.div`
  font-size: 24px;
  font-weight: 700;
  color: ${colors.text};

  ${media.mobile} {
    font-size: 20px;
  }
`;

export const StatLabel = styled.div`
  font-size: 14px;
  color: ${colors.textSecondary};
  margin-top: 4px;

  ${media.mobile} {
    font-size: 12px;
  }
`;

export const LanguagesSection = styled.div`
  background-color: ${colors.background};
  padding: 20px;
  border-radius: 12px;
  border: 1px solid ${colors.border};

  ${media.mobile} {
    padding: 15px;
  }
`;

export const LanguagesTitle = styled.h3`
  margin: 0 0 12px 0;
  color: ${colors.text};
  font-size: 18px;
  font-weight: 600;

  ${media.mobile} {
    font-size: 16px;
    margin-bottom: 10px;
  }
`;

export const LanguagesList = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;

  ${media.mobile} {
    gap: 6px;
  }
`;

export const LanguageTag = styled.span`
  background-color: ${colors.primary};
  color: ${colors.white};
  padding: 6px 12px;
  border-radius: 16px;
  font-size: 12px;
  font-weight: 500;

  ${media.mobile} {
    padding: 4px 8px;
    font-size: 11px;
  }
`;
