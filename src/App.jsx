import './App.css'

function App() {
  return (
    <main className="welcome-page">
      <div className="glow glow-left" aria-hidden="true" />
      <div className="glow glow-right" aria-hidden="true" />

      <section className="welcome-card" aria-labelledby="welcome-title">
        <div className="topline">
          <span className="ready-indicator" />
          <span>READY TO BUILD</span>
          <span className="topline-version">01 / 01</span>
        </div>

        <div className="intro">
          <p className="eyebrow">YOUR FIRST REACT SCREEN</p>
          <h1 id="welcome-title">
            Hello,
            <br />
            <span>world!</span>
          </h1>
          <p className="description">첫 화면이 잘 렌더링됐어요. 이제 멋진 프로젝트를 시작해 보세요.</p>
        </div>

        <div className="tech-stack" aria-label="사용 기술">
          <span>VITE</span>
          <span className="stack-separator" aria-hidden="true">×</span>
          <span>REACT</span>
        </div>
      </section>

      <p className="page-note">작은 시작, 멋진 가능성.</p>
    </main>
  )
}

export default App
