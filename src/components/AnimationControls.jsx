import './AnimationControls.css';

export default function AnimationControls({ isPlaying, onToggle }) {
  return (
    <div className="controls">
      <button
        className={`control-btn ${isPlaying ? 'playing' : 'paused'}`}
        onClick={onToggle}
        aria-label={isPlaying ? '애니메이션 정지' : '애니메이션 시작'}
        aria-pressed={isPlaying}
      >
        <span className="btn-icon" aria-hidden="true">
          {isPlaying ? '⏸' : '▶'}
        </span>
        <span className="btn-label">
          {isPlaying ? '정지' : '시작'}
        </span>
      </button>
      <p className="status-text" aria-live="polite">
        {isPlaying ? '🎵 고양이가 춤을 추고 있어요!' : '😴 고양이가 쉬고 있어요'}
      </p>
    </div>
  );
}
