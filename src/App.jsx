import { Routes, Route } from 'react-router-dom';
import MainLayout from './components/templates/MainLayout/MainLayout.jsx';
import Home from './pages/Home/Home';
import NewFeed from './pages/Feed/NewsFeed.jsx';
import Feed from './components/Feed.jsx';
import Login from "./pages/Login/Login";
import Profile from "./pages/Profile/Profile";
import PostPage from './pages/PostPage/PostPage.jsx';
import ProfileOverview from './pages/Profile/ProfileOverview.jsx';
import ProfileSettings from './pages/Profile/ProfileSettings.jsx';
import NotFound from './pages/NotFound/NotFound.jsx';
import ProtectedRoute from './components/hoc/ProtectedRoute';

function App() {
  return (
    <Routes>
      <Route path="/" element={<MainLayout />}>
        <Route index element={<Home />} />
        <Route path="login" element={<Login />} />
        <Route path="newfeed" element={<NewFeed />} />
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