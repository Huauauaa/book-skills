import { useEffect, useRef, useState } from "react";
import { createBookshelfRenderer } from "threeui-bookshelf-renderer";
import { BOOKS } from "../data/books.js";

/**
 * ThreeUI BookshelfScene 的 Portal 版本。
 * 结构与其官方组件保持一致，额外接入 onSelectionChange，
 * 使用户点击书封后可直接打开对应 GitHub 仓库。
 */
export default function PortalBookshelf({ onBookClick }) {
  const hostRef = useRef(null);
  const canvasRef = useRef(null);
  const clickRef = useRef({ armed: false, x: 0, y: 0 });
  const onBookClickRef = useRef(onBookClick);
  const [state, setState] = useState("loading");
  const [error, setError] = useState("");

  useEffect(() => {
    onBookClickRef.current = onBookClick;
  }, [onBookClick]);

  useEffect(() => {
    const host = hostRef.current;
    const canvas = canvasRef.current;
    if (!host || !canvas) return undefined;

    let disposed = false;
    let renderer;

    try {
      renderer = createBookshelfRenderer(host, canvas, {
        onReady: () => {
          if (!disposed) setState("ready");
        },
        onError: (message) => {
          if (!disposed) {
            setError(typeof message === "string" ? message : "渲染器初始化失败");
            setState("unavailable");
          }
        },
        onSelectionChange: ({ index }) => {
          if (!clickRef.current.armed) return;
          clickRef.current.armed = false;
          const book = BOOKS[index];
          if (book) onBookClickRef.current?.(book);
        },
      });
      renderer.ready.catch((cause) => {
        if (disposed) return;
        setError(cause instanceof Error ? cause.message : "未知渲染错误");
        setState("unavailable");
      });
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "未知渲染错误");
      setState("unavailable");
      return undefined;
    }

    const observer = new ResizeObserver(() => renderer.resize());
    observer.observe(host);

    return () => {
      disposed = true;
      observer.disconnect();
      renderer.dispose();
    };
  }, []);

  const armClick = (event) => {
    clickRef.current = { armed: true, x: event.clientX, y: event.clientY };
  };

  const resolveClick = (event) => {
    const click = clickRef.current;
    if (!click.armed) return;
    const distance = Math.hypot(event.clientX - click.x, event.clientY - click.y);
    if (distance > 8) {
      clickRef.current.armed = false;
      return;
    }
    // 点击选择事件同步发生在 click 阶段；若用户未点中书本，及时解除待触发状态。
    window.setTimeout(() => {
      clickRef.current.armed = false;
    }, 300);
  };

  return (
    <div
      ref={hostRef}
      className={`bookshelf bookshelf--portal${state === "ready" ? " is-ready" : ""}`}
      data-state={state}
      tabIndex={0}
      onPointerDown={armClick}
      onPointerUp={resolveClick}
      onPointerCancel={() => {
        clickRef.current.armed = false;
      }}
    >
      <canvas
        ref={canvasRef}
        className={`bookshelf__canvas${state === "ready" ? " is-ready" : ""}`}
        aria-label="可交互书架：点击书本打开对应 GitHub 仓库"
      />
      <div className="bookshelf__source-controls" aria-hidden="true">
        <div id="loading" hidden />
        <p id="fallback-status" />
        <section id="browse-ui" />
        <aside id="detail-panel">
          <div className="detail-controls">
            <p className="microcopy" />
          </div>
        </aside>
        <span id="selection-title" />
        <span id="selection-note" />
        <span id="counter" />
        <span id="palette-label" />
        <div id="markers" />
        <button id="previous" type="button" />
        <button id="next" type="button" />
        <button id="inspect" type="button" />
        <button id="close-detail" type="button" />
        <button id="reset-view" type="button" />
        <button id="toggle-book" type="button" />
        <button id="previous-page" type="button" />
        <button id="next-page" type="button" />
        <span id="page-label" />
        <span id="page-counter" />
        <span id="detail-eyebrow" />
        <span id="detail-title" />
        <span id="detail-deck" />
        <span id="detail-binding" />
        <span id="detail-format" />
        <span id="detail-theme" />
        <span id="detail-motif" />
        <span id="live-region" />
        <span id="pointer-label">
          <span id="pointer-label-index" />
          <span id="pointer-label-title" />
        </span>
      </div>
      {state === "unavailable" ? (
        <p className="bookshelf__unavailable" role="status">
          WebGL 不可用：{error || "浏览器不支持"}。请使用下方书目列表访问仓库。
        </p>
      ) : null}
      {state === "loading" ? (
        <div className="bookshelf__loading" role="status">
          <span className="bookshelf__loading-mark" />
          <span>正在布置书架…</span>
        </div>
      ) : null}
    </div>
  );
}
