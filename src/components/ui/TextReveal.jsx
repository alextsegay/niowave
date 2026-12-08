export default function TextReveal({
  text,
  accent = false,
  delay = 0,
  className = '',
}) {
  const words = text.split(' ')

  return (
    <span className={`text-reveal ${className}`.trim()}>
      {words.map((word, index) => (
        <span key={`${word}-${index}`}>
          <span className="text-reveal__word">
            <span
              className={`text-reveal__inner${accent ? ' gradient-text' : ''}`}
              style={{
                '--word-index': index,
                '--reveal-delay': `${delay}ms`,
              }}
            >
              {word}
            </span>
          </span>
          {index < words.length - 1 ? ' ' : null}
        </span>
      ))}
    </span>
  )
}
