
import './App.css';
import {useState} from "react";

function App() {
  const [photoId, setPhotoId] = useState("");
  const [photo, setPhoto] = useState(null);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    if(photoId.trim() === "") {
      setError("Введіть ID фото!");
      setPhoto(null);
      return;
    }
    try {
      const res = await fetch(
          `https://jsonplaceholder.typicode.com/photos/${photoId}`
      );
      if (!res.ok) {
        throw new Error("Фото не знайдено");
      }
      const data = await res.json();
      setPhoto(data);
      setError("");
    } catch(err){
      setError("Помилка: " + err.message);
      setPhoto(null);
    }
  };
  return (
    <div style={{padding: "20px"}}>
      <h1>Пошук Фото</h1>
      <form onSubmit={handleSubmit}>
        <input
            type="number"
            placeholder="Введіть ID фото"
            value={photoId}
            onChange={(e) => setPhotoId(e.target.value)}
        />
        <button type='submit'>Знайти</button>
      </form>
      {error && <p style={{color:"red"}}>{error}</p>}

      {photo && (
          <div style={{marginTop:"20px"}}>
              <h3>{photo.title}</h3>
            <img
                src={photo.thumbnailUrl}
                alt={photo.title}
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.src = "https://picsum.photos/200";
                }}
            />
          </div>
      )}
    </div>
  );
}

export default App;
