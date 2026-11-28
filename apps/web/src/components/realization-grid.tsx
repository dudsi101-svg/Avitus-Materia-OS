import Link from 'next/link';
import { realizationNote, realizations } from '../lib/realizations';
import styles from './realization-grid.module.css';

export function RealizationGrid({ limit }: { limit?: number }) {
  const items = typeof limit === 'number' ? realizations.slice(0, limit) : realizations;
  return (
    <div className="v04RealizationGrid">
      {items.map((item) => (
        <article className="v04RealizationCard" key={item.code}>
          <div className={`v04RealizationImage ${styles.media}`}>
            {/* Plain <img>: pre-built derivatives, so the Next image optimizer is not involved. */}
            <img
              className={styles.photo}
              src={`${item.image}-960.webp`}
              srcSet={`${item.image}-480.webp 480w, ${item.image}-960.webp 960w`}
              sizes="(max-width: 700px) 100vw, (max-width: 1050px) 50vw, 33vw"
              width={item.width}
              height={item.height}
              alt={item.alt}
              loading="lazy"
              decoding="async"
            />
            <span>{item.category}</span>
          </div>
          <div className="v04RealizationCopy">
            <small>{item.code}</small>
            <h3>{item.title}</h3>
            <p>{realizationNote}</p>
            <Link href={`/kontakt?inspiracja=${item.code}`}>Zainspiruj się tą realizacją →</Link>
          </div>
        </article>
      ))}
    </div>
  );
}
