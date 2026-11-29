
export default function ResumenKPIs({ alumnos }) {
  const total = alumnos.length;

  const media = total > 0
    ? alumnos.reduce((suma, alumno) => suma + alumno.nota, 0) / total
    : 0;

  const aprobados = alumnos.filter((alumno) => alumno.nota >= 5).length;

  const porcentajeAprobados = total > 0
    ? (aprobados / total) * 100
    : 0;

  return (
    <div className="grid-2" style={{ marginBottom: '1rem' }}>
      <article className="box">
        <h3>Total de alumnos</h3>
        <p>{total}</p>
      </article>

      <article className="box">
        <h3>Nota media</h3>
        <p>{media.toFixed(2)}</p>
      </article>

      <article className="box">
        <h3>Porcentaje de aprobados</h3>
        <p>{porcentajeAprobados.toFixed(2)}%</p>
      </article>
    </div>
  );
}
