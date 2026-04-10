import {BrowserRouter,Routes,Route,Link} from "react-router-dom";
import TaskList from "./TaskList";
import AddTask from"./AddTask";
import './App.css';

function App() {
  return (
    <BrowserRouter>
      <nav>
        <Link to = "/">Tasks</Link> |
        <Link to = "./add-task">Add Task</Link>
      </nav>
      <Routes>
        <Route path = "/" element = {<TaskList/>}/>
        <Route path = "/add-task" element = {<AddTask/>}/>
      </Routes>
      </BrowserRouter>
  );
}

export default App;
