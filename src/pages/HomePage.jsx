import diagnoses from "../data/diagnoses.json";
import DiagnosisList from "../components/DiagnosisList";

function HomePage() {
  return (
    <main className="app">
      <header className="app-header">
        <p className="brand">SHINDAN STUDIO</p>
        <h1>診断一覧</h1>
        <p className="lead">遊びたい診断を選んでください。</p>
      </header>

      <DiagnosisList diagnoses={diagnoses} />
    </main>
  );
}

export default HomePage;
