function Statistic({ results }) {
  const scores = results.map((student) => student.score);
  const average =
    scores.reduce((sum, value) => sum + value, 0) / scores.length;

  const min = Math.min(...scores);
  const max = Math.max(...scores);

  return (
    <div className="statistic">
      <div>
        <p>AVERAGE</p>
        <h3>{average.toFixed(0)}</h3>
      </div>

      <div>
        <p>MIN</p>
        <h3>{min}</h3>
      </div>

      <div>
        <p>MAX</p>
        <h3>{max}</h3>
      </div>
    </div>
  );
}

export default Statistic;