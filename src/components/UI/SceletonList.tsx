import { JSX } from 'react';
import styles from '../../styles/ui/SceletonList.module.css';

function SceletonList(): JSX.Element {
  return <div className={styles.sceleton}></div>;
}

export default SceletonList;
