import catSvg from '../assets/images/cat.svg';
import '../styles/animations.css';
import './DancingCat.css';

const MUSIC_NOTES = ['♪', '♫', '♬', '♩'];

export default function DancingCat({ isPlaying }) {
  return (
    <div className="cat-stage">
      {isPlaying && (
        <div className="notes-container" aria-hidden="true">
          {MUSIC_NOTES.map((note, i) => (
            <span key={i} className={`music-note note-${i + 1}`}>{note}</span>
          ))}
        </div>
      )}

      <div className={`cat-wrapper ${isPlaying ? 'dancing' : ''}`}>
        <img
          src={catSvg}
          alt="춤추는 고양이"
          className="cat-image"
          draggable={false}
        />
      </div>

      <div className={`cat-shadow ${isPlaying ? 'shadow-dancing' : ''}`} aria-hidden="true" />
    </div>
  );
}
