
import '../Row.css';

export default function Row({ title }) {
  return (


    <div className="row" >
      <h2 className="row-title">{title}</h2>
      <button className="start-button">Påbörjad</button>
      <button className="pause-button">Paus</button>
      <button className="complete-button">Klar</button>
    </div>

  );
}





