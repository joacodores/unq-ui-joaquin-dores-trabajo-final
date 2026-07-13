import WordChip from './WordChip'
import './WordChain.css'

function WordChain({ words }) {
  return (
    <div className="word-chain">
      {words.map((word, i) => (
        <span key={word} className="word-chain__item">
          <WordChip word={word} />
          {i < words.length - 1 && <span className="word-chain__arrow">→</span>}
        </span>
      ))}
    </div>
  )
}

export default WordChain
