import { ArrowUpRight } from '@phosphor-icons/react/dist/ssr';
import styles from './Disclosures.module.css';
import { disclosures } from '@/data/portfolio';

const Disclosures = () => {
    return (
        <section id="disclosures" className={`section ${styles.section}`}>
            <div className="container">
                <h2 className="tape section-tape">Disclosures</h2>

                <ol className={styles.list}>
                    {disclosures.map((d) => (
                        <li key={d.cve} id={d.cve.toLowerCase()} className={styles.record}>
                            <div className={styles.id}>
                                <p className={styles.cve}>{d.cve}</p>
                                <p className={styles.ghsa}>{d.ghsa}</p>
                            </div>

                            <div className={styles.body}>
                                <ul className={styles.tags} aria-label="Classification">
                                    <li className="tape">{d.severity} · {d.cvss}</li>
                                    <li className="tape tape--white">{d.cwe}</li>
                                    <li className="tape tape--white">Fixed in {d.fixedIn}</li>
                                </ul>
                                <h3 className={styles.title}>
                                    {d.product}: {d.title}
                                </h3>
                                <p className={styles.summary}>{d.summary}</p>

                                <dl className={styles.facts}>
                                    <div>
                                        <dt>Role</dt>
                                        <dd>Reporter, credited</dd>
                                    </div>
                                    <div>
                                        <dt>Published</dt>
                                        <dd>{d.published}</dd>
                                    </div>
                                    <div>
                                        <dt>Vector</dt>
                                        <dd className={styles.vector}>{d.vector}</dd>
                                    </div>
                                </dl>

                                <ul className={styles.links}>
                                    {d.links.map((l) => (
                                        <li key={l.href}>
                                            <a href={l.href} target="_blank" rel="noopener noreferrer" className={styles.link}>
                                                {l.label}
                                                <ArrowUpRight size={14} weight="bold" aria-hidden="true" />
                                            </a>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </li>
                    ))}
                </ol>
            </div>
        </section>
    );
};

export default Disclosures;
