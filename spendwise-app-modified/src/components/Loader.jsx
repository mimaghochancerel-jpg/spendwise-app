import '../styles/Loader.css';

export default function Loader({ size = 'md', label }) {
  return (
    <div className={`loader-wrap loader-${size}`}>
      <div className="ring ring-1" />
      <div className="ring ring-2" />
      <div className="ring ring-3" />
      <div className="ring ring-4" />
      <div className="dot" />
      {label && <p className="loader-label">{label}</p>}
    </div>
  );
}
