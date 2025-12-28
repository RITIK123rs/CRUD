
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import './App.css'
import 'bootstrap/dist/css/bootstrap.min.css';
import Homepage from './homePage';
import AddPage from './addPage';
import EditPage from './EditPage';

function App() {

  return (
    <>
    <BrowserRouter>
    <Routes>
        <Route path='/'  element={<Homepage></Homepage>} ></Route>
        <Route path='/addForm' element={<AddPage></AddPage>} ></Route>
        <Route path='/editForm/:id' element={<EditPage></EditPage>} ></Route>
    </Routes>
    </BrowserRouter>
    
    </>
  )
}

export default App
