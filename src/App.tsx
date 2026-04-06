import { Routes, Route } from 'react-router-dom';
import MainLayout from './components/templates/MainLayout/MainLayout.tsx';
import Home from './pages/Home/Home.tsx';
import Feed from './pages/Feed/NewsFeed.tsx';
import Login from "./pages/Login/Login.tsx";
import Profile from "./pages/Profile/Profile";
import PostPage from './pages/PostPage/PostPage';
import ProfileOverview from './pages/Profile/ProfileOverview';
import ProfileSettings from './pages/Profile/ProfileSettings';
import NotFound from './pages/NotFound/NotFound.tsx';
import ProtectedRoute from './components/hoc/ProtectedRoute.tsx';

function App() {
  return (
    <Routes>
      <Route path="/" element={<MainLayout />}>
        <Route index element={<Home />} />
        <Route path="login" element={<Login />} />
        <Route path="feed" element={<Feed />} />
        <Route path="feed/:postId" element={<PostPage />} />

        {/* Защищённый профиль */}
        <Route element={<ProtectedRoute />}>
          <Route path="profile" element={<Profile />}>
            <Route index element={<ProfileOverview />} />
            <Route path="settings" element={<ProfileSettings />} />
          </Route>
        </Route>

        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}

export default App;