
import { useState, useEffect } from 'react';
import ResumenKPIs from './ResumenKPIs';

// ============================================================================
// [CLAVE EXPOSICIÓN 6] DEMO INTEGRADORA DE TODAS LAS CARACTERÍSTICAS DE JSX
// ----------------------------------------------------------------------------
// Este componente reúne en un caso real de aula:
// - Fragmentos (<>...</>) y atributos camelCase (className, onClick, onChange)
// - Expresiones JS { } y estilos en línea dinámicos style={{ }}
// - Renderizado condicional (ternario + && booleano seguro)
// - Listas con .map() y key única estable
// - Comunicación mediante props y composición de componentes
// ============================================================================

const EXPEDIENTES_INICIALES = [
  { id: 101, nombre: 'Lucía Serrano', nota: 8.7, modulos: ['DI', 'PSP', 'AD'] },
  { id: 102, nombre: 'Marcos Vega', nota: 4.3, modulos: ['DI', 'SGE'] },
  { id: 103, nombre: 'Sofía Navarro', nota: 9.5, modulos: ['DI', 'PSP', 'AD', 'PMDM'] }
];

const CLAVE_LOCAL = 'expedientes-dam2';

function TarjetaExpediente({ alumno, seleccionado, onSeleccionar }) {
  const aprobado = alumno.nota >= 5;

  return (
    <article
      className="box"
      style={{
        borderColor: seleccionado ? '#38bdf8' : '#334155',
        borderWidth: seleccionado ? '2px' : '1px'
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h3 style={{ margin: 0 }}>{alumno.nombre}</h3>
        <span className={`badge ${aprobado ? 'badge-ok' : 'badge-fail'}`}>
          {aprobado ? `Aprobado (${alumno.nota})` : `Pendiente (${alumno.nota})`}
        </span>
      </div>

      {alumno.modulos.length > 0 && (
        <div className="btn-row" style={{ marginTop: '0.6rem' }}>
          {alumno.modulos.map((mod) => (
            <span key={`${alumno.id}-${mod}`} className="code-inline">
              {mod}
            </span>
          ))}
        </div>
      )}

      <div className="btn-row">
        <button type="button" className="btn" onClick={() => onSeleccionar(alumno)}>
          {seleccionado ? 'Expediente seleccionado' : 'Seleccionar expediente'}
        </button>
      </div>
    </article>
  );
}

export default function DemoIntegradora() {
  // Cargamos los expedientes guardados o los iniciales
  const [expedientes, setExpedientes] = useState(() => {
    try {
      const guardados = localStorage.getItem(CLAVE_LOCAL);
      return guardados ? JSON.parse(guardados) : EXPEDIENTES_INICIALES;
    } catch {
      return EXPEDIENTES_INICIALES;
    }
  });

  const [soloAprobados, setSoloAprobados] = useState(false);
  const [seleccionado, setSeleccionado] = useState(null);
  const [busqueda, setBusqueda] = useState('');
  const [orden, setOrden] = useState('nota-desc');

  // Estados del formulario de alta de expedientes
  const [nombreNuevo, setNombreNuevo] = useState('');
  const [notaNueva, setNotaNueva] = useState('');
  const [modulosNuevos, setModulosNuevos] = useState('');

  // Guardamos automáticamente los expedientes cada vez que cambian
  useEffect(() => {
    localStorage.setItem(CLAVE_LOCAL, JSON.stringify(expedientes));
  }, [expedientes]);

  // Añadimos un nuevo expediente
  const handleSubmit = (e) => {
    e.preventDefault();

    const nuevoAlumno = {
      id: crypto.randomUUID(),
      nombre: nombreNuevo.trim(),
      nota: Number(notaNueva),
      modulos: modulosNuevos.split(',').map((mod) => mod.trim()).filter((mod) => mod !== '')
    };

    setExpedientes((prev) => [...prev, nuevoAlumno]);

    // Limpiamos el formulario
    setNombreNuevo('');
    setNotaNueva('');
    setModulosNuevos('');
  };

  // Restauramos los expedientes originales
  const restablecerDatos = () => {
    localStorage.removeItem(CLAVE_LOCAL);
    setExpedientes(EXPEDIENTES_INICIALES);
    setSeleccionado(null);
    setBusqueda('');
    setSoloAprobados(false);
    setOrden('nota-desc');
  };

  // Aplicamos el filtro de aprobados y la búsqueda por nombre
  const listaFiltrada = expedientes.filter((a) => {
    const cumpleAprobados = !soloAprobados || a.nota >= 5;
    const cumpleBusqueda = a.nombre.toLowerCase().includes(busqueda.toLowerCase());
    return cumpleAprobados && cumpleBusqueda;
  });

  // Ordenamos la lista filtrada según la opción seleccionada
  const listaOrdenada = [...listaFiltrada].sort((a, b) => {
    if (orden === 'nota-desc') return b.nota - a.nota;
    if (orden === 'nota-asc') return a.nota - b.nota;
    if (orden === 'nombre-asc') return a.nombre.localeCompare(b.nombre);
    return 0;
  });

  return (
    <>
      <section className="card">
        <h2>6. Ejemplo Integrador: Panel de Expedientes DAM2</h2>
        <p className="subtitle">
          Composición de componentes reutilizables aplicando todas las reglas de JSX.
        </p>

        <div className="btn-row" style={{ marginBottom: '1rem', alignItems: 'center' }}>
          <button
            type="button"
            className="btn btn-secondary"
            onClick={() => setSoloAprobados((prev) => !prev)}
          >
            {soloAprobados ? 'Mostrar todos los alumnos' : 'Filtrar solo aprobados (>= 5)'}
          </button>

          <button
            type="button"
            className="btn btn-secondary"
            onClick={restablecerDatos}
          >
            Restablecer datos iniciales
          </button>

          {seleccionado && (
            <span className="pill">
              Seleccionado: {seleccionado.nombre} (ID #{seleccionado.id})
            </span>
          )}
        </div>

        {/* Formulario para añadir nuevos expedientes */}
        <form onSubmit={handleSubmit} className="card" style={{ marginBottom: '1rem' }}>
          <h3>Alta de nuevo expediente</h3>

          <div className="grid-2">
            <div>
              <label htmlFor="nombre-nuevo">Nombre completo:</label>
              <input
                id="nombre-nuevo"
                type="text"
                className="input"
                value={nombreNuevo}
                onChange={(e) => setNombreNuevo(e.target.value)}
                required
              />
            </div>

            <div>
              <label htmlFor="nota-nueva">Nota (0-10):</label>
              <input
                id="nota-nueva"
                type="number"
                className="input"
                min="0"
                max="10"
                step="0.1"
                value={notaNueva}
                onChange={(e) => setNotaNueva(e.target.value)}
                required
              />
            </div>
          </div>

          <div>
            <label htmlFor="modulos-nuevos">Módulos (separados por comas):</label>
            <input
              id="modulos-nuevos"
              type="text"
              className="input"
              placeholder="DI, PSP, AD"
              value={modulosNuevos}
              onChange={(e) => setModulosNuevos(e.target.value)}
            />
          </div>

          <button type="submit" className="btn btn-primary">
            Añadir expediente
          </button>
        </form>

        {/* Resumen de indicadores calculados */}
        <ResumenKPIs alumnos={listaFiltrada} />

        <div className="grid-2" style={{ marginBottom: '1rem' }}>
          <div>
            <label htmlFor="buscar-expediente">Buscar alumno por nombre:</label>
            <input
              id="buscar-expediente"
              type="text"
              className="input"
              placeholder="Escribe un nombre..."
              value={busqueda}
              onChange={(e) => setBusqueda(e.target.value)}
            />
          </div>

          <div>
            <label htmlFor="orden-expedientes">Ordenar expedientes:</label>
            <select
              id="orden-expedientes"
              className="input"
              value={orden}
              onChange={(e) => setOrden(e.target.value)}
            >
              <option value="nota-desc">Nota (mayor a menor)</option>
              <option value="nota-asc">Nota (menor a mayor)</option>
              <option value="nombre-asc">Nombre (A-Z)</option>
            </select>
          </div>
        </div>

        {listaOrdenada.length > 0 ? (
          <div className="grid-2">
            {listaOrdenada.map((alumno) => (
              <TarjetaExpediente
                key={alumno.id}
                alumno={alumno}
                seleccionado={seleccionado?.id === alumno.id}
                onSeleccionar={setSeleccionado}
              />
            ))}
          </div>
        ) : (
          <p className="subtitle">
            No se encontraron expedientes con esos criterios.
          </p>
        )}

        <p className="file-hint">
          Archivo para mostrar en VS Code: <code className="code-inline">src/components/06_DemoIntegradora.jsx</code>
        </p>
      </section>
    </>
  );
}
