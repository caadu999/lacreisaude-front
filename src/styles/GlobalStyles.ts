'use client';

import { createGlobalStyle } from 'styled-components';
import { colors } from './colors';

export const GlobalStyles = createGlobalStyle`
  * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
  }

  body {
    font-family: Arial, sans-serif;
    background-color: ${colors.background};
    color: ${colors.text};
    line-height: 1.5;
  }

  button, input, select, textarea {
    font: inherit;
  }

  button {
    cursor: pointer;
  }

  :focus-visible {
    outline: 3px solid ${colors.primary};
    outline-offset: 4px;
  }

  img {
    max-width: 100%;
    height: auto;
  }
`;
