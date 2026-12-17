import React from "react";
import Navbar from "./components/Navbar";
import HomePage from "./Pages/HomePage";
import MoviePage from "./Pages/MoviePage";
import SignInPage from "./Pages/SignInPage";
import SignUpPage from "./Pages/SignUpPage";
import {Routes, Route} from 'react-router'

const App = () => {
  return (
    <div>
      <Navbar/>
      <Routes>
        <Route path={"/"} element={<HomePage/>}/>
        <Route path={`/movies/:id`} element={<MoviePage/>}/>
        <Route path={`/signin`} element={<SignInPage/>}/>
        <Route path={`/signup`} element={<SignUpPage/>}/>
      </Routes>
    </div>
  );
};

export default App;