import React from 'react';
import contactData from '@/data/contact.json';
import type { Dict } from '@/lib/i18n';
import styles from './FloatingCallButton.module.css';

interface FloatingCallButtonProps {
  dict: Dict;
}

/**
 * Green call button fixed in the bottom-right corner of every page.
 * It is a plain tel: link to Alexandra (the first number in contact.json, the same one the
 * navbar shows) and always pulses: no "closed" state and no reception indicator.
 */
export default function FloatingCallButton({ dict }: FloatingCallButtonProps) {
  const [alexandra] = contactData.phones;

  return (
    <a
      href={`tel:${alexandra.number}`}
      className={styles.button}
      aria-label={dict.callButton.ariaLabel}
    >
      <span className={styles.icon} aria-hidden="true">
        <svg viewBox="0 0 24 24" className={styles.svg} focusable="false">
          <path d="M6.62 10.79a15.46 15.46 0 006.59 6.59l2.2-2.2a1 1 0 01.98-.24c1.08.3 2.22.46 3.41.46a1 1 0 011 1V20a1 1 0 01-1 1C10.3 21 3 13.7 3 4a1 1 0 011-1h3.4a1 1 0 011 1c0 1.19.16 2.33.46 3.41a1 1 0 01-.24.98l-2 2.4z" />
        </svg>
      </span>
    </a>
  );
}
