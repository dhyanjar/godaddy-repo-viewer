import styled from 'styled-components';
import { colors, media } from './commonStyles';

export const AppContainer = styled.div`
  min-height: 100vh;
  background-color: ${colors.background};
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
`;

export const MainContent = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 40px 20px;

  ${media.mobile} {
    padding: 20px 10px;
  }
`;

export const Header = styled.header`
  text-align: center;
  margin-bottom: 40px;
  padding: 30px 0;

  ${media.mobile} {
    padding: 20px 0;
    margin-bottom: 30px;
  }
`;

export const Title = styled.h1`
  margin: 0;
  color: ${colors.text};
  font-size: 48px;
  font-weight: 700;
  margin-bottom: 8px;

  ${media.mobile} {
    font-size: 32px;
  }
`;

export const Subtitle = styled.p`
  margin: 0;
  color: ${colors.textSecondary};
  font-size: 18px;
  font-weight: 400;

  ${media.mobile} {
    font-size: 16px;
  }
`;
