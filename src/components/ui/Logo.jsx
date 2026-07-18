export default function Logo({ onClick }) {
  return (
    <a href="#top" className="logo" onClick={onClick} aria-label="GlobalDex — início">
      <img
        src="/logo.svg"
        alt="GlobalDex"
        className="logo-img"
        width="148"
        height="56"
        loading="eager"
        decoding="async"
      />
    </a>
  )
}
