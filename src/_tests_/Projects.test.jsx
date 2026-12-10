import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import Projects, { getYouTubeThumbnail } from '../components/projects/Projects';

const mockReactPlayerProps = [];

jest.mock('react-player/youtube', () => {
  return function MockReactPlayer(props) {
    mockReactPlayerProps.push(props);
    return (
      <div
        data-testid="mock-react-player"
        data-url={props.url}
        data-light={String(props.light)}
      >
        {props.playIcon}
      </div>
    );
  };
});

describe('getYouTubeThumbnail', () => {
  test('extracts thumbnail URL from YouTube Shorts links', () => {
    expect(getYouTubeThumbnail('https://youtube.com/shorts/3WD9jV-MUio?si=RcphgrQGx9TfVdhz')).toBe(
      'https://i.ytimg.com/vi/3WD9jV-MUio/hqdefault.jpg'
    );
    expect(getYouTubeThumbnail('https://www.youtube.com/shorts/Yxv45L5Uzvg')).toBe(
      'https://i.ytimg.com/vi/Yxv45L5Uzvg/hqdefault.jpg'
    );
  });

  test('extracts thumbnail URL from youtu.be and standard watch links', () => {
    expect(getYouTubeThumbnail('https://youtu.be/Z4KSdXAn6l4?si=dSG0wDyPjLwkl7ji')).toBe(
      'https://i.ytimg.com/vi/Z4KSdXAn6l4/hqdefault.jpg'
    );
    expect(getYouTubeThumbnail('https://www.youtube.com/watch?v=ETu4Yqq7Hhc')).toBe(
      'https://i.ytimg.com/vi/ETu4Yqq7Hhc/hqdefault.jpg'
    );
    expect(getYouTubeThumbnail('https://www.youtube.com/watch?list=PL123&v=8Yj-As3lYIs')).toBe(
      'https://i.ytimg.com/vi/8Yj-As3lYIs/hqdefault.jpg'
    );
  });

  test('extracts thumbnail URL from embed, live, and nocookie links', () => {
    expect(getYouTubeThumbnail('https://www.youtube.com/embed/csEbkjdGNTg')).toBe(
      'https://i.ytimg.com/vi/csEbkjdGNTg/hqdefault.jpg'
    );
    expect(getYouTubeThumbnail('https://www.youtube-nocookie.com/embed/enY4VeoJqes')).toBe(
      'https://i.ytimg.com/vi/enY4VeoJqes/hqdefault.jpg'
    );
    expect(getYouTubeThumbnail('https://youtube.com/live/20Avi9tHgLg')).toBe(
      'https://i.ytimg.com/vi/20Avi9tHgLg/hqdefault.jpg'
    );
  });

  test('returns null for empty, null, undefined, or non-YouTube URLs', () => {
    expect(getYouTubeThumbnail('')).toBeNull();
    expect(getYouTubeThumbnail(null)).toBeNull();
    expect(getYouTubeThumbnail(undefined)).toBeNull();
    expect(getYouTubeThumbnail('https://example.com/video/123')).toBeNull();
  });
});

describe('Projects', () => {
  const shortFormData = [
    'https://youtube.com/shorts/3WD9jV-MUio?si=RcphgrQGx9TfVdhz',
    'https://www.youtube.com/shorts/Yxv45L5Uzvg',
  ];

  const longFormData = [
    'https://youtu.be/Z4KSdXAn6l4?si=dSG0wDyPjLwkl7ji',
    'https://www.youtube.com/watch?v=ETu4Yqq7Hhc',
    'https://youtu.be/8Yj-As3lYIs',
  ];

  beforeEach(() => {
    mockReactPlayerProps.length = 0;
  });

  test('renders section headings, filter tabs with counts, and all projects by default', () => {
    render(<Projects shortFormData={shortFormData} longFormData={longFormData} />);

    expect(screen.getByText(/My Recent Work/i)).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 2, name: /Portfolio & Projects/i })).toBeInTheDocument();

    const allTab = screen.getByRole('button', { name: /All Projects \(5\)/i });
    const shortsTab = screen.getByRole('button', { name: /Shorts & Reels \(2\)/i });
    const longTab = screen.getByRole('button', { name: /Long Form \(3\)/i });

    expect(allTab).toHaveClass('active');
    expect(shortsTab).not.toHaveClass('active');
    expect(longTab).not.toHaveClass('active');

    expect(screen.getAllByTestId('mock-react-player')).toHaveLength(5);
    expect(screen.getAllByText('Short-Form Reel')).toHaveLength(2);
    expect(screen.getAllByText('Long-Form Video')).toHaveLength(3);
  });

  test('filters projects when clicking Shorts & Reels, Long Form, and All Projects tabs', () => {
    render(<Projects shortFormData={shortFormData} longFormData={longFormData} />);

    const allTab = screen.getByRole('button', { name: /All Projects \(5\)/i });
    const shortsTab = screen.getByRole('button', { name: /Shorts & Reels \(2\)/i });
    const longTab = screen.getByRole('button', { name: /Long Form \(3\)/i });

    fireEvent.click(shortsTab);
    expect(shortsTab).toHaveClass('active');
    expect(allTab).not.toHaveClass('active');
    expect(screen.getAllByTestId('mock-react-player')).toHaveLength(2);
    expect(screen.getAllByText('Short-Form Reel')).toHaveLength(2);
    expect(screen.queryByText('Long-Form Video')).not.toBeInTheDocument();

    fireEvent.click(longTab);
    expect(longTab).toHaveClass('active');
    expect(shortsTab).not.toHaveClass('active');
    expect(screen.getAllByTestId('mock-react-player')).toHaveLength(3);
    expect(screen.getAllByText('Long-Form Video')).toHaveLength(3);
    expect(screen.queryByText('Short-Form Reel')).not.toBeInTheDocument();

    fireEvent.click(allTab);
    expect(allTab).toHaveClass('active');
    expect(screen.getAllByTestId('mock-react-player')).toHaveLength(5);
  });

  test('passes direct YouTube thumbnail to ReactPlayer light prop and falls back to true', () => {
    render(
      <Projects
        shortFormData={['https://youtube.com/shorts/3WD9jV-MUio']}
        longFormData={['https://invalid-url.example.com/vid']}
      />
    );

    const players = screen.getAllByTestId('mock-react-player');
    expect(players[0]).toHaveAttribute(
      'data-light',
      'https://i.ytimg.com/vi/3WD9jV-MUio/hqdefault.jpg'
    );
    expect(players[1]).toHaveAttribute('data-light', 'true');
    expect(screen.getAllByLabelText('Play video')).toHaveLength(2);
  });

  test('handles empty/default props gracefully', () => {
    render(<Projects />);

    expect(screen.getByRole('button', { name: /All Projects \(0\)/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Shorts & Reels \(0\)/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Long Form \(0\)/i })).toBeInTheDocument();
    expect(screen.queryAllByTestId('mock-react-player')).toHaveLength(0);
  });
});
