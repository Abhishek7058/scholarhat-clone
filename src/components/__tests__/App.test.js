import React from 'react';
import { render, screen } from '@testing-library/react';
import App from '../../App';

describe('App Component', () => {
  test('renders ScholarHat header', () => {
    render(<App />);
    const headerElement = screen.getByText(/ScholarHat/i);
    expect(headerElement).toBeInTheDocument();
  });

  test('renders hero section with main headline', () => {
    render(<App />);
    const heroHeadline = screen.getByText(/Build a High-Paying AI-Ready Tech Career/i);
    expect(heroHeadline).toBeInTheDocument();
  });

  test('renders job oriented programs section', () => {
    render(<App />);
    const jobProgramsTitle = screen.getByText(/Job Oriented Programs/i);
    expect(jobProgramsTitle).toBeInTheDocument();
  });

  test('renders intensive live training section', () => {
    render(<App />);
    const liveTrainingTitle = screen.getByText(/Intensive Live Training/i);
    expect(liveTrainingTitle).toBeInTheDocument();
  });

  test('renders free interview books section', () => {
    render(<App />);
    const interviewBooksTitle = screen.getByText(/Free Interview Q&A Books/i);
    expect(interviewBooksTitle).toBeInTheDocument();
  });

  test('renders footer', () => {
    render(<App />);
    const footerElement = screen.getByText(/© 2024 ScholarHat by DotNetTricks/i);
    expect(footerElement).toBeInTheDocument();
  });
});
