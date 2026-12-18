import React, { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import ModalTermosUso from "../mapa/ModalTermosUso";

const REPORTAR_ERRO_URL =
  "https://docs.google.com/forms/d/e/1FAIpQLSeY6iMN4QfUqIBU2QOgqm5InyaXd1x2z0-J9Fn3gLqSJ01HLw/viewform";

export default function MenuLateral({
  isOpen,
  onClose,
  config,
  setConfig,
  isDark,
  onOpenConfig,
  setActiveTab,
  onOpenGuia,
  onReportarErro,
}) {
  const [termosAberto, setTermosAberto] = useState(false);
  const [closing, setClosing] = useState(false);
  const [dragX, setDragX] = useState(0);
  const [dragging, setDragging] = useState(false);

  const dragRef = useRef({
    active: false,
    startX: 0,
    currentX: 0,
    pointerId: null,
    moved: false,
  });

  useEffect(() => {
    if (isOpen) {
      setClosing(false);
      setDragX(0);
      setDragging(false);

      dragRef.current = {
        active: false,
        startX: 0,
        currentX: 0,
        pointerId: null,
        moved: false,
      };
    }
  }, [isOpen]);

  const iniciarFechamento = () => {
    if (!closing) setClosing(true);
  };

  const finalizarFechamento = (event) => {
    if (event.target !== event.currentTarget || !closing) return;

    setClosing(false);
    setDragX(0);
    onClose();
  };

  const iniciarArraste = (event) => {
    if (closing) return;
    if (event.pointerType === "mouse" && event.button !== 0) return;

    // Não iniciar arraste quando o toque começar sobre um controle.
    if (
      event.target.closest(
        "button, a, input, select, textarea, [role='button']",
      )
    ) {
      return;
    }

    dragRef.current = {
      active: true,
      startX: event.clientX,
      currentX: 0,
      pointerId: event.pointerId,
      moved: false,
    };

    setDragging(true);

    try {
      event.currentTarget.setPointerCapture(event.pointerId);
    } catch {}
  };

  const moverArraste = (event) => {
    if (!dragRef.current.active) return;

    const delta = Math.min(0, event.clientX - dragRef.current.startX);

    if (Math.abs(delta) > 5) {
      dragRef.current.moved = true;
    }

    dragRef.current.currentX = delta;
    setDragX(delta);
  };

  const terminarArraste = (event) => {
    if (!dragRef.current.active) return;

    const deveFechar = dragRef.current.currentX < -84;
    const pointerId = dragRef.current.pointerId;

    dragRef.current.active = false;
    dragRef.current.pointerId = null;

    setDragging(false);

    try {
      if (
        pointerId !== null &&
        event.currentTarget.hasPointerCapture?.(pointerId)
      ) {
        event.currentTarget.releasePointerCapture(pointerId);
      }
    } catch {}

    if (deveFechar) {
      iniciarFechamento();
    } else {
      setDragX(0);
    }
  };

  const handleReportarErro = () => {
    if (typeof onReportarErro === "function") {
      onReportarErro();
    } else {
      window.open(REPORTAR_ERRO_URL, "_blank", "noopener,noreferrer");
    }
  };

  const handleToggleDark = () => {
    setConfig({
      ...config,
      theme: isDark ? "light" : "dark",
    });
  };

  return (
    <>
      {(isOpen || closing) && (
        <div
          className={`menu-overlay ${closing ? "is-closing" : "is-open"}`}
          onClick={iniciarFechamento}
          onTransitionEnd={finalizarFechamento}
        >
          <div
            className={`menu-content ${closing ? "is-closing" : ""} ${
              dragging ? "is-dragging" : ""
            }`}
            onClick={(e) => e.stopPropagation()}
            onPointerDown={iniciarArraste}
            onPointerMove={moverArraste}
            onPointerUp={terminarArraste}
            onPointerCancel={terminarArraste}
            style={{
              transform: closing
                ? "translate3d(-100%, 0, 0)"
                : `translate3d(${dragX}px, 0, 0)`,
              touchAction: "pan-y",
            }}
          >
            <div className="menu-header">
              <div className="menu-brand-box">
                <svg
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <rect x="2" y="5" width="20" height="14" rx="2" ry="2" />
                  <line x1="2" y1="10" x2="22" y2="10" />
                </svg>

                <h2 className="menu-title">Gestor financeiro</h2>
              </div>

              <button
                type="button"
                onClick={iniciarFechamento}
                className="menu-close-btn"
              >
                ✕
              </button>
            </div>

            <div className="menu-items-list">
              <button
                type="button"
                onClick={handleToggleDark}
                className="menu-item-button menu-row-flex"
              >
                <div className="menu-item-left">
                  <span className="menu-item-icon-wrapper">
                    <svg
                      width="20"
                      height="20"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="#eab308"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <circle cx="12" cy="12" r="4" />
                      <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
                    </svg>
                  </span>

                  <span>Modo Noturno</span>
                </div>

                <div className={`switch-track ${isDark ? "ativo" : ""}`}>
                  <div className={`switch-thumb ${isDark ? "ativo" : ""}`} />
                </div>
              </button>

              <button
                type="button"
                onClick={() => {
                  iniciarFechamento();
                  onOpenConfig();
                }}
                className="menu-item-button"
              >
                <span className="menu-item-icon-wrapper">
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#64748b"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <circle cx="12" cy="12" r="3" />
                    <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l-.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z" />
                  </svg>
                </span>

                <span>Configuração</span>
              </button>

              <hr className="menu-separator" />

              <button
                type="button"
                onClick={() => {
                  setActiveTab("cadastro");
                  iniciarFechamento();
                }}
                className="menu-item-button"
              >
                <span className="menu-item-icon-wrapper">
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#3b82f6"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <line x1="12" y1="5" x2="12" y2="19" />
                    <line x1="5" y1="12" x2="19" y2="12" />
                  </svg>
                </span>

                <span>Novo Gasto</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setActiveTab("resumo");
                  iniciarFechamento();
                }}
                className="menu-item-button"
              >
                <span className="menu-item-icon-wrapper">
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#10b981"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <line x1="18" y1="20" x2="18" y2="10" />
                    <line x1="12" y1="20" x2="12" y2="4" />
                    <line x1="6" y1="20" x2="6" y2="14" />
                  </svg>
                </span>

                <span>Resumo</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setActiveTab("registros");
                  iniciarFechamento();
                }}
                className="menu-item-button"
              >
                <span className="menu-item-icon-wrapper">
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#8b5cf6"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                    <polyline points="14 2 14 8 20 8" />
                    <line x1="16" y1="13" x2="8" y2="13" />
                    <line x1="16" y1="17" x2="8" y2="17" />
                  </svg>
                </span>

                <span>Histórico de Contas</span>
              </button>

              <hr className="menu-separator" />

              <Link to="/" className="menu-item-button menu-link-fix">
                <span className="menu-item-icon-wrapper">
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#f43f5e"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                    <circle cx="12" cy="10" r="3" />
                  </svg>
                </span>

                <span>Voltar para o Mapa</span>
              </Link>

              <button
                type="button"
                onClick={() => {
                  iniciarFechamento();
                  setTermosAberto(true);
                }}
                className="menu-item-button"
              >
                <span className="menu-item-icon-wrapper">
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#64748b"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                    <polyline points="14 2 14 8 20 8" />
                    <line x1="16" y1="13" x2="8" y2="13" />
                    <line x1="16" y1="17" x2="8" y2="17" />
                  </svg>
                </span>

                <span>Termos de Uso</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  iniciarFechamento();
                  onOpenGuia?.();
                }}
                className="menu-item-button"
              >
                <span className="menu-item-icon-wrapper">
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#6366f1"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
                    <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
                  </svg>
                </span>

                <span>Guia de Uso</span>
              </button>
            </div>
          </div>
        </div>
      )}

      <ModalTermosUso
        isOpen={termosAberto}
        onClose={() => setTermosAberto(false)}
        isDark={Boolean(isDark)}
        onReportarErro={handleReportarErro}
      />
    </>
  );
}
