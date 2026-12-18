import React, { Suspense, lazy, useState } from "react";
import { Routes, Route } from "react-router-dom";
import ModalAviso from "./components/mapa/ModalAviso";
import BannerAnuncios from "./components/mapa/BannerAnuncios";

const Mapa = lazy(() => import("./components/mapa/Mapa"));
const GestorGastos = lazy(() => import("./pages/GestorGastos"));

function lerTemaInicial() {
  try {
    const config = JSON.parse(localStorage.getItem("gestao_config_v1") || "{}");

    return config.theme === "dark" || config.theme === "oled";
  } catch {
    return false;
  }
}

function AppSkeleton() {
  const temaEscuro = lerTemaInicial();

  return (
    <div
      className={`app-skeleton ${temaEscuro ? "dark" : "light"}`}
      aria-label="Carregando aplicativo"
      role="status"
    >
      <div className="skeleton-topbar">
        <span />
        <span />
        <span />
      </div>

      <div className="skeleton-map">
        <div className="skeleton-map-pin" />
      </div>

      <div className="skeleton-bottom">
        <span className="skeleton-line skeleton-line-short" />
        <span className="skeleton-line" />
        <span className="skeleton-line skeleton-line-medium" />
      </div>
    </div>
  );
}

function GestorSkeleton() {
  const temaEscuro = lerTemaInicial();

  return (
    <div
      className={`gestor-skeleton ${temaEscuro ? "dark" : "light"}`}
      aria-label="Carregando Gestor de Gastos"
      role="status"
    >
      <header className="gestor-skeleton-header">
        <div className="gestor-skeleton-brand">
          <span className="gestor-skeleton-logo" />
          <div>
            <span className="gestor-skeleton-title" />
            <span className="gestor-skeleton-subtitle" />
          </div>
        </div>
        <span className="gestor-skeleton-menu" />
      </header>

      <main className="gestor-skeleton-content">
        <section className="gestor-skeleton-welcome">
          <span className="gestor-skeleton-line gestor-skeleton-heading" />
          <span className="gestor-skeleton-line gestor-skeleton-description" />
        </section>

        <section className="gestor-skeleton-summary">
          <div className="gestor-skeleton-card gestor-skeleton-main-card">
            <span className="gestor-skeleton-line gestor-skeleton-small" />
            <span className="gestor-skeleton-line gestor-skeleton-value" />
            <span className="gestor-skeleton-line gestor-skeleton-medium" />
          </div>

          <div className="gestor-skeleton-card">
            <span className="gestor-skeleton-line gestor-skeleton-small" />
            <span className="gestor-skeleton-line gestor-skeleton-value-small" />
          </div>

          <div className="gestor-skeleton-card">
            <span className="gestor-skeleton-line gestor-skeleton-small" />
            <span className="gestor-skeleton-line gestor-skeleton-value-small" />
          </div>
        </section>

        <section className="gestor-skeleton-panel">
          <div className="gestor-skeleton-panel-header">
            <span className="gestor-skeleton-line gestor-skeleton-panel-title" />
            <span className="gestor-skeleton-button" />
          </div>

          {[1, 2, 3, 4].map((item) => (
            <div className="gestor-skeleton-row" key={item}>
              <span className="gestor-skeleton-circle" />
              <div className="gestor-skeleton-row-info">
                <span className="gestor-skeleton-line gestor-skeleton-row-title" />
                <span className="gestor-skeleton-line gestor-skeleton-row-subtitle" />
              </div>
              <span className="gestor-skeleton-line gestor-skeleton-row-value" />
            </div>
          ))}
        </section>
      </main>

      <div className="gestor-skeleton-loading">
        <span className="gestor-skeleton-spinner" />
        <span>Preparando seu gestor financeiro...</span>
      </div>
    </div>
  );
}

function PaginaMapa() {
  const [temCardAberto, setTemCardAberto] = useState(false);

  return (
    <div
      className="app-container"
      style={{ width: "100%", height: "100%", position: "relative" }}
    >
      <Mapa
        onMudancaSelecao={(selecionado) =>
          setTemCardAberto(Boolean(selecionado))
        }
      />
      <ModalAviso />
      <BannerAnuncios ocultar={temCardAberto} />
    </div>
  );
}

export default function App() {
  return (
    <div
      style={{
        width: "100vw",
        height: "100dvh",
        position: "relative",
        overflow: "hidden",
      }}
    >
      <Routes>
        <Route
          path="/"
          element={
            <Suspense fallback={<AppSkeleton />}>
              <PaginaMapa />
            </Suspense>
          }
        />

        <Route
          path="/gastos"
          element={
            <Suspense fallback={<GestorSkeleton />}>
              <GestorGastos />
            </Suspense>
          }
        />
      </Routes>
    </div>
  );
}
