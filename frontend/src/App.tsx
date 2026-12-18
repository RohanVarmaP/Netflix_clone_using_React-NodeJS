import { useEffect } from "react";
import Navbar from "./components/Navbar";
import HomePage from "./Pages/HomePage";
import MoviePage from "./Pages/MoviePage";
import SignInPage from "./Pages/SignInPage";
import SignUpPage from "./Pages/SignUpPage";
import AIRecommendations from "./Pages/AIRecommendations";
import { Routes, Route } from "react-router";
import { Toaster } from "react-hot-toast";
import { useAuthStore } from "./store/authStore";

const App = () => {
  const { fetchUser, isFetchingUser } = useAuthStore();
  useEffect(() => {
    fetchUser();
  }, [fetchUser]);
  if (isFetchingUser) {
    return <p>...Loading</p>;
  }
  return (
    <div>
      <Toaster />
      <Navbar />
      <Routes>
        <Route path={"/"} element={<HomePage />} />
        <Route path={`/movies/:id`} element={<MoviePage />} />
        <Route path={`/signin`} element={<SignInPage />} />
        <Route path={`/signup`} element={<SignUpPage />} />
        <Route path={"/ai-recommendations"} element={<AIRecommendations />} />
      </Routes>
    </div>
  );
};

export default App;
