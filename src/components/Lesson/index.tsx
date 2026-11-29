import type {ReactNode} from 'react';
import styles from './styles.module.css';

type Props = {title: string; children: ReactNode};

/**
 * Collapsible lesson in a course curriculum: the title with a "+" toggle, expanding to the lesson details.
 * Uses native <details>, so the content is in the static HTML (indexed by search engines) and works without JavaScript.
 */
export default function Lesson({title, children}: Props): ReactNode {
  return (
    <details className={styles.lesson}>
      <summary className={styles.summary}>
        <span className={styles.title}>{title}</span>
        <span className={styles.icon} aria-hidden="true" />
      </summary>
      <div className={styles.content}>{children}</div>
    </details>
  );
}
