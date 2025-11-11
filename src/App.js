import './App.css';
import { useDispatch,useSelector } from 'react-redux';
import { fetchTodos } from './redux/slices/todo';

function App() {
  const dispatch = useDispatch();
  const state = useSelector((state)=>state);
  console.log("state",state);

  if(state.todo.isLoading){
    return <h1>Loading...</h1>;
  }

  return (
    <div className="App">
    <button onClick={(e)=>dispatch(fetchTodos())}>fetch Todos </button>
    {state.todo.data && state.todo.data.map((e)=>(
      <div>
        <li>{e.id}</li>
        <li>{e.title}</li>
        
      </div>
      
    ))}
    </div>
  );
}

export default App;
