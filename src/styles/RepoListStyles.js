import styled, { keyframes } from 'styled-components';
import { colors, media } from './commonStyles';

const spin = keyframes`
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
`;

export const LoadingContainer = styled.div`
  text-align: center;
  padding: 40px;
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

export const RepoGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
  gap: 20px;
  padding: 20px 0;

  ${media.mobile} {
    grid-template-columns: 1fr;
    gap: 15px;
    padding: 15px 0;
  }
`;

export const RepoCard = styled.div`
  background-color: ${colors.white};
  border: 1px solid ${colors.border};
  border-radius: 12px;
  padding: 20px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.1);
  transition: all 0.3s ease;
  cursor: pointer;
  height: 120px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  text-decoration: none;

  &:hover {
    transform: translateY(-4px);
    box-shadow: 0 8px 25px rgba(0,0,0,0.15);
  }

  ${media.mobile} {
    padding: 15px;
    height: auto;
    min-height: 100px;
  }
`;

export const RepoTitle = styled.h3`
  margin: 0 0 8px 0;
  color: ${colors.text};
  font-size: 18px;
  font-weight: 600;

  ${media.mobile} {
    font-size: 16px;
  }
`;

export const RepoDescription = styled.p`
  margin: 0;
  color: ${colors.textSecondary};
  font-size: 14px;
  line-height: 1.4;
  overflow: hidden;
  text-overflow: ellipsis;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;

  ${media.mobile} {
    font-size: 13px;
    -webkit-line-clamp: 3;
  }
`;

export const RepoStats = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 12px;
  color: ${colors.textSecondary};
  flex-wrap: wrap;
  gap: 5px;

  ${media.mobile} {
    font-size: 11px;
  }
`;

export const LanguageTag = styled.span`
  background-color: ${colors.languageBg};
  color: ${colors.primary};
  padding: 2px 6px;
  border-radius: 12px;
  font-size: 11px;
  white-space: nowrap;

  ${media.mobile} {
    font-size: 10px;
    padding: 1px 4px;
  }
`;
