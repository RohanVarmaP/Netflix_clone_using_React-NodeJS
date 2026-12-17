import React from "react";
import Navbar from "./components/Navbar";
import HomePage from "./Pages/HomePage";
import MoviePage from "./Pages/MoviePage";
import {Routes, Route} from 'react-router'

const App = () => {
  return (
    <div>
      <Navbar/>
      <Routes>
        <Route path={"/"} element={<HomePage/>}/>
        <Route path={`/movies/:id`} element={<MoviePage/>}/>
      </Routes>
    </div>
  );
};

export default App;