import './App.css';
import Hello from './hello';
import MyInfo from './myInfo';
function App() {
  return (
      <div>
        <h1>Мій перший React-застосунок</h1>
        <p>Вітаю! Це мій перший проєкт на React.</p>
          <Hello/>
          <p>Мене звати Дмитро</p>
          <MyInfo hobby='спортзал' film='Seven' city='Люблін'/>
      </div>
  );
}
export default App;
