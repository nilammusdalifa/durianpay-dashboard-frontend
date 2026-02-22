import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import StatusBadge from '../components/StatusBadge';
import StatusFilter from '../components/StatusFilter';

// Mock CSS modules
vi.mock('../components/StatusBadge.module.css', () => ({ default: {} }));
vi.mock('../components/StatusFilter.module.css', () => ({ default: {} }));

describe('StatusBadge', () => {
  it('renders completed status', () => {
    render(<StatusBadge status="completed" />);
    expect(screen.getByText('completed')).toBeInTheDocument();
  });

  it('renders processing status', () => {
    render(<StatusBadge status="processing" />);
    expect(screen.getByText('processing')).toBeInTheDocument();
  });

  it('renders failed status', () => {
    render(<StatusBadge status="failed" />);
    expect(screen.getByText('failed')).toBeInTheDocument();
  });
});

describe('StatusFilter', () => {
  const onChange = vi.fn();

  beforeEach(() => {
    onChange.mockClear();
  });

  it('renders all filter options', () => {
    render(<StatusFilter value="" onChange={onChange} />);
    expect(screen.getByText('All')).toBeInTheDocument();
    expect(screen.getByText('Completed')).toBeInTheDocument();
    expect(screen.getByText('Processing')).toBeInTheDocument();
    expect(screen.getByText('Failed')).toBeInTheDocument();
  });

  it('calls onChange with correct value when filter clicked', () => {
    render(<StatusFilter value="" onChange={onChange} />);
    fireEvent.click(screen.getByText('Completed'));
    expect(onChange).toHaveBeenCalledWith('completed');
  });

  it('calls onChange with empty string when All clicked', () => {
    render(<StatusFilter value="completed" onChange={onChange} />);
    fireEvent.click(screen.getByText('All'));
    expect(onChange).toHaveBeenCalledWith('');
  });
});
