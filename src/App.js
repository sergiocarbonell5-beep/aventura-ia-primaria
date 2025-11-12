import React, { useState } from 'react';

// Simple, colorful adventure for primary students about AI helping teachers.
// Images use free image URLs so the sandbox loads them automatically.

const scenes = [
  {
    id: 0,
    title: 'Bienvenida',
    text: '¡Hola! Bienvenido/a a la Aventura: \nLa IA ayuda a los docentes a crear clases divertidas. ¿Quieres ser un/a SuperDocente y aprender cómo?',
    img: 'https://images.unsplash.com/photo-1581092795360-6c9b6b0b2f72?auto=format&fit=crop&w=800&q=60',
    choices: [
      { id: 'start', text: '¡Sí, vamos!' },
      { id: 'no', text: 'Quizá después' }
    ]
  },
  {
    id: 1,
    title: 'Primera misión: Crear una actividad',
    text: 'La IA puede ayudarte a adaptar actividades según los estudiantes. ¿Qué actividad eliges?',
    img: 'https://images.unsplash.com/photo-1596495577886-d920f0b0bdf7?auto=format&fit=crop&w=800&q=60',
    choices: [
      { id: 'juego', text: 'Un juego de preguntas' },
      { id: 'proyecto', text: 'Un proyecto con dibujos' }
    ]
  },
  {
    id: 2,
    title: 'Mini-quiz con IA',
    text: 'La IA generó una pregunta para tu actividad: \n¿Cuál de estas acciones ayuda a que la IA sea justa en clase?',
    img: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=800&q=60',
    choices: [
      { id: 'a', text: 'Usar ejemplos de diferentes estudiantes' , points: 10},
      { id: 'b', text: 'Usar siempre las mismas respuestas' , points: 0},
      { id: 'c', text: 'No revisar los resultados' , points: 0}
    ],
    explain: 'Correcto. Usar ejemplos diversos ayuda a que la IA no favorezca a un grupo.'
  },
  {
    id: 3,
    title: 'Proyecto de dibujo',
    text: 'La IA puede sugerir temas y materiales. ¿Qué prefieres?',
    img: 'https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=800&q=60',
    choices: [
      { id: 'paisaje', text: 'Dibujar un paisaje con IA' , points: 10},
      { id: 'robot', text: 'Dibujar un robot amigo' , points: 8}
    ],
    explain: '¡Genial! La IA sugiere ideas, pero los estudiantes crean con su imaginación.'
  },
  {
    id: 'end',
    title: '¡Felicidades!',
    text: 'Has completado la aventura. Escribe tu nombre para recibir tu certificado.',
    img: 'https://images.unsplash.com/photo-1502633527-0d8f2f1b6f7f?auto=format&fit=crop&w=800&q=60',
    choices: []
  }
];

export default function App() {
  const [sceneIndex, setSceneIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [name, setName] = useState('Estudiante');
  const [showCertificate, setShowCertificate] = useState(false);

  const scene = scenes[sceneIndex];

  function choose(choice) {
    // handle choices
    if(choice.id === 'no') {
      // exit gracefully
      setSceneIndex(4); // end
      return;
    }
    if(choice.id === 'start') {
      setSceneIndex(1);
      return;
    }
    if(scene.id === 1 && choice.id === 'juego') {
      setSceneIndex(2);
      return;
    }
    if(scene.id === 1 && choice.id === 'proyecto') {
      setSceneIndex(3);
      return;
    }
    // answers in quiz/proyecto
    if(choice.points) {
      setScore(s => s + choice.points);
      // move to next logical scene or end
      setTimeout(() => {
        setSceneIndex(4); // end
      }, 700);
    }
  }

  function downloadCertificate() {
    const text = `Certificado de participación\nNombre: ${name}\nPuntaje: ${score}\nGracias por aprender sobre IA y educación.`;
    const blob = new Blob([text], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${name.replace(/\s+/g,'_')}_certificado.txt`;
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div className="app">
      <header className="header">
        <h1>Aventura: IA en la Educación</h1>
        <p className="age">Edad recomendada: 8–11 años</p>
      </header>

      <main className="card">
        <h2>{scene.title}</h2>
        <div className="imgwrap">
          <img src={scene.img} alt="imagen" />
        </div>
        <p className="scene-text">{scene.text}</p>

        <div className="choices">
          {scene.choices && scene.choices.map(c => (
            <button key={c.id} className="choice" onClick={() => choose(c)}>{c.text}</button>
          ))}

          {scene.id === 'end' || sceneIndex === 4 ? (
            <div className="end">
              <p>Has ganado <strong>{score}</strong> puntos.</p>
              <label>Escribe tu nombre:</label>
              <input value={name} onChange={e => setName(e.target.value)} />
              <div className="row">
                <button onClick={() => { setShowCertificate(true); downloadCertificate(); }} className="primary">Descargar certificado</button>
                <button onClick={() => { setSceneIndex(0); setScore(0); setName('Estudiante'); }} className="secondary">Jugar otra vez</button>
              </div>
            </div>
          ) : null}
        </div>
      </main>

      {showCertificate && (
        <div className="modal">
          <div className="modal-card">
            <h3>Certificado</h3>
            <p>Nombre: <strong>{name}</strong></p>
            <p>Puntaje: <strong>{score}</strong></p>
            <p>¡Buen trabajo aprendiendo sobre IA en la educación!</p>
            <button onClick={() => setShowCertificate(false)}>Cerrar</button>
          </div>
        </div>
      )}

      <footer className="footer">Creado para estudiantes de primaria · Tema: IA que ayuda a docentes</footer>
    </div>
  );
}
