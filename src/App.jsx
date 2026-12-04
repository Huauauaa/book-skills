import { useCallback, useEffect, useRef, useState } from "react";
import PortalBookshelf from "./components/PortalBookshelf.jsx";
import { BOOKS, repoName } from "./data/books.js";

export default function App() {
  const [opened, setOpened] = useState("");
  const toastTimer = useRef(0);

  const openRepository = useCallback((book) => {
    window.open(book.repo, "_blank", "noopener,noreferrer");
    setOpened(book.title);
    window.clearTimeout(toastTimer.current);
    toastTimer.current = window.setTimeout(() => setOpened(""), 3200);
  }, []);

  useEffect(() => () => window.clearTimeout(toastTimer.current), []);

  return (
    <div className="portal">
      <header className="portal__header">
        <div className="brand">
          <span className="brand__mark" aria-hidden="true">
            <span />
            <span />
            <span />
          </span>
          <span className="brand__name">BOOK PORTAL</span>
          <span className="brand__divider" />
          <span className="brand__sub">典籍书架</span>
        </div>
        <div className="portal__meta">
          <span>COLLECTION 05</span>
          <span className="portal__meta-dot" />
          <span>THREE.JS · R165</span>
        </div>
      </header>

      <main className="portal__main">
        <section className="intro">
          <p className="intro__eyebrow">CURATED SHELF / 01</p>
          <h1 className="intro__title">
            五部典籍，<em>一架空书架</em>
          </h1>
          <p className="intro__lede">
            基于 ThreeUI Bookshelf 构建的交互式 Portal。点击书封或右侧书目，
            即可进入对应作品的 GitHub 仓库。
          </p>
        </section>

        <div className="portal__grid">
          <section className="stage" aria-label="三维书架">
            <div className="stage__topline">
              <span className="stage__indicator" />
              <span>INTERACTIVE SHELF</span>
              <span className="stage__counter">01 — 05</span>
            </div>
            <div className="stage__canvas">
              <PortalBookshelf onBookClick={openRepository} />
              <div className="stage__vignette" aria-hidden="true" />
              <div className="stage__badge" aria-hidden="true">
                <span>点击书本</span>
                <strong>OPEN REPO ↗</strong>
              </div>
            </div>
            <div className="stage__footer">
              <span>拖拽旋转视角</span>
              <span className="stage__footer-rule" />
              <span>点击书封打开仓库</span>
              <span className="stage__footer-rule" />
              <span>滚轮切换书目</span>
            </div>
          </section>

          <aside className="catalog" aria-label="书目列表">
            <div className="catalog__head">
              <h2>书目</h2>
              <span>05 VOLUMES</span>
            </div>
            <ol className="catalog__list">
              {BOOKS.map((book, index) => (
                <li key={book.id}>
                  <a
                    className="catalog__item"
                    href={book.repo}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(event) => {
                      event.preventDefault();
                      openRepository(book);
                    }}
                  >
                    <span className="catalog__index">{String(index + 1).padStart(2, "0")}</span>
                    <span className="catalog__body">
                      <strong className="catalog__title">{book.title}</strong>
                      <span className="catalog__repo">{repoName(book.repo)}</span>
                      <span className="catalog__note">{book.note}</span>
                    </span>
                    <span className="catalog__arrow" aria-hidden="true">↗</span>
                  </a>
                </li>
              ))}
            </ol>
            <div className="catalog__foot">
              <span className="catalog__foot-dot" />
              <span>所有链接均指向 GitHub 公开仓库</span>
            </div>
          </aside>
        </div>
      </main>

      <footer className="portal__footer">
        <span>THREEUI BOOKSHELF · PORTAL EDITION</span>
        <span>Built with React + Three.js</span>
      </footer>

      <div className={`toast${opened ? " is-visible" : ""}`} role="status" aria-live="polite">
        正在打开「{opened}」的 GitHub 仓库
      </div>
    </div>
  );
}
