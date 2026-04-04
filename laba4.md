1. https://github.com/RomanSinAlexandra/ryoko-tsukiko-site/tree/laba4

3. import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App';
import './index.css';
ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </React.StrictMode>

);

import { Link, Outlet } from 'react-router-dom';
import styles from './Profile.module.css';

const Profile = () => {
  return (
    <div className={styles.profileLayout}>
      <aside className={styles.sidebar}>
        <h3>Мій акаунт</h3>

        <Link to="">Інформація</Link>
        <Link to="settings">Налаштування</Link>
      </aside>

      <div className={styles.content}>
        <Outlet />
      </div>
    </div>
  );
};

export default Profile;

import { useParams, useNavigate } from 'react-router-dom';
import { postsData } from '../Feed/data';
import styles from './PostPage.module.css';
const PostPage = () => {
const { postId } = useParams();
const navigate = useNavigate();
const post = postsData.find(p => p.id === Number(postId));
if (!post) {
return <div className={styles.error}>Пост із ID {postId} не
знайдено.</div>;
}
return (
<article className={styles.article}>
<button onClick={() => navigate(-1)}
className={styles.backButton}>
← Повернутися
</button>
<header>
<h1>{post.title}</h1>
<p>Автор: <strong>{post.author}</strong></p>
</header>
<div className={styles.body}>{post.content}</div>
</article>
);
};

export default PostPage;

