import { Routes, Route } from 'react-router-dom';
import MainLayout from './components/templates/MainLayout/MainLayout.jsx';
import Home from './pages/Home/Home';
import Feed from './pages/Feed/Feed.jsx';
import Student from './pages/Student/Student.jsx';
import PostPage from './pages/PostPage/PostPage.jsx';
import Profile from './pages/Profile/Profile.jsx';
import ProfileOverview from './pages/Profile/ProfileOverview.jsx';
import ProfileSettings from './pages/Profile/ProfileSettings.jsx';
import NotFound from './pages/NotFound/NotFound.jsx';

function App() {
  return (
    <Routes>
      <Route path="/" element={<MainLayout />}>
        <Route index element={<Home />} />
        <Route path="feed" element={<Feed />} />
        <Route path="student" element={<Student />} />
        <Route path="feed/:postId" element={<PostPage />} />

        {/* Вложенные маршруты профиля */}
        <Route path="profile" element={<Profile />}>
          <Route index element={<ProfileOverview />} />
          <Route path="settings" element={<ProfileSettings />} />
        </Route>

        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}

export default App;