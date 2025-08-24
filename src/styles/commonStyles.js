import styled from 'styled-components';

// Common colors and variables
export const colors = {
  primary: '#0366d6',
  primaryHover: '#2980b9',
  success: '#238636',
  successHover: '#2ea043',
  error: '#e74c3c',
  errorBg: '#fdf2f2',
  errorBorder: '#f8d7da',
  text: '#24292e',
  textSecondary: '#586069',
  background: '#f6f8fa',
  white: '#ffffff',
  border: '#e1e5e9',
  cardBg: '#f8f9fa',
  languageBg: '#f1f8ff'
};

// Common link styles
export const StyledLink = styled.div`
  color: ${colors.primary};
  text-decoration: none;
  
  &:hover {
    color: ${colors.primaryHover};
  }
`;

// Responsive breakpoints
export const breakpoints = {
  mobile: '768px',
  tablet: '1024px',
  desktop: '1200px'
};

// Common media queries
export const media = {
  mobile: `@media (max-width: ${breakpoints.mobile})`,
  tablet: `@media (max-width: ${breakpoints.tablet})`,
  desktop: `@media (min-width: ${breakpoints.desktop})`
};

export default {
  colors,
  breakpoints,
  media
};
