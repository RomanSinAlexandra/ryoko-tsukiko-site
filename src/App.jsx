import { Routes, Route } from 'react-router-dom';
import MainLayout from './components/templates/MainLayout/MainLayout.jsx';
import Home from './pages/Home/Home';
import Feed from './pages/Feed/Feed.jsx';
import Login from "./pages/Login/Login";
import Profile from "./pages/Profile/Profile";
import PostPage from './pages/PostPage/PostPage.jsx';
import ProfileOverview from './pages/Profile/ProfileOverview.jsx';
import ProfileSettings from './pages/Profile/ProfileSettings.jsx';
import ProfilePage from './pages/ProfilePage.jsx';
import ProductPage from './pages/ProductPage.jsx';
import NotFound from './pages/NotFound/NotFound.jsx';
import ProtectedRoute from './components/hoc/ProtectedRoute';

function App() {
  return (
    <Routes>
      <Route path="/" element={<MainLayout />}>
        <Route index element={<Home />} />
        <Route path="login" element={<Login />} />
        <Route path="profilePage" element={<ProfilePage />} />
        <Route path="productPage" element={<ProductPage />} />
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