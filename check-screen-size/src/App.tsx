
import styles from './app.module.css'
import {useWindowSize} from "./hooks/useWindowSize.tsx";

export default function App() {
    const header = useWindowSize("Header");
    const sidebar = useWindowSize("Sidebar");
    const footer = useWindowSize("Footer");

    const isMobile = header.width < 768;

    return (
        <div className={styles.app}>
            <div className={styles.mainWrapper}>
                <h1>Window Size Hook Demo</h1>

                <div className={styles.blocks}>
                    <strong>Header:</strong> {header.width}×{header.height}
                    <br />
                    <strong>Sidebar:</strong> {sidebar.width}×{sidebar.height}
                    <br />
                    <strong>Footer:</strong> {footer.width}×{footer.height}
                </div>

                <div
                    className={styles.wrapper}
                >
                    {isMobile ? (
                        <>
                            <h2>Mobile view</h2>
                            <p>Screen width is less than 768px.</p>
                            <div className={styles.head}>
                                Compact layout
                            </div>
                        </>
                    ) : (
                        <>
                            <h2>Desktop view</h2>
                            <p>Screen width is 768px or more.</p>
                            <div className={styles.elements}>
                                <div className={styles.element1}>
                                    Main content
                                </div>
                                <div className={styles.element2}>
                                    Sidebar
                                </div>
                            </div>
                        </>
                    )}
                </div>

                <p className={styles.bottom}>
                    Open React DevTools → Components → select App → Hooks.
                    You should see three debug labels: Header/Sidebar/Footer.
                </p>
            </div>
        </div>
    );
}

