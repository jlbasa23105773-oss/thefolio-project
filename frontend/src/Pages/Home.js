import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import API from '../api/axios';

const Home = () => {
    const [posts, setPosts] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Fetch posts from your backend
        API.get('/posts')
            .then(res => setPosts(res.data))
            .catch(err => console.error("Error fetching posts:", err))
            .finally(() => setLoading(false));
    }, []);

    return (
        <div className="home-page">
            <section className="masthead">
                <div className="masthead-copy">
                    <div className="title-wrap">
                    <div className="strings" aria-hidden="true">
                        <i style={{ top: '16.6%', left: '58%' }}>5</i>
                        <i style={{ top: '33.3%', left: '70%' }}>7</i>
                        <i style={{ top: '50%', left: '82%' }}>7</i>
                        <i style={{ top: '66.6%', left: '64%' }}>5</i>
                    </div>
                        <h1>
                        <span>Strumming</span><br />
                        <span>through life</span>
                    </h1>
                    </div>
                    <p className="subtitle">
                        A self-taught guitarist's notes, tabs and lessons. From first open chords
                        to rock anthems on stage.
                    </p>
                    <div className="masthead-actions">
                        <a className="btn" href="#lessons">Read the lessons</a>
                        <Link className="btn btn-ghost" to="/about">My story</Link>
                    </div>
                </div>
                <figure className="masthead-photo">
                    <img src="/assets/img.jpeg" alt="Electric guitar on a stand" />
                    <figcaption>The practice-room guitar</figcaption>
                </figure>
            </section>

            <section className="band">
                <div className="section-title">
                    <h3>Where the playing has been</h3>
                    <p>Four stretches of the road so far.</p>
                </div>
                <div className="milestones">
                    <div className="milestone">
                        <h4>Church worship</h4>
                        <p>Active guitar player for the local worship band, bringing spirit through sound.</p>
                    </div>
                    <div className="milestone">
                        <h4>Competitions</h4>
                        <p>Tested skills and stage presence through various local guitar competitions.</p>
                    </div>
                    <div className="milestone">
                        <h4>Technical mastery</h4>
                        <p>Full mastery of Major scales; currently exploring Minor Pentatonic and Blues.</p>
                    </div>
                    <div className="milestone">
                        <h4>TV performance</h4>
                        <p>Showcased acoustic guitar skills in an angklung band on national television.</p>
                    </div>
                </div>
            </section>

            <div className="band" id="lessons">
                <div className="section-title">
                    <h3>Latest lessons and tabs</h3>
                    <p>Shared from the practice room.</p>
                </div>

                {loading ? (
                    <p className="empty-note">Tuning the strings. Loading lessons.</p>
                ) : posts.length === 0 ? (
                    <p className="empty-note">No lessons posted yet.</p>
                ) : (
                    <div className="lesson-grid">
                        {posts.map(post => (
                            <article key={post._id} className="lesson">
                                {post.image && (
                                    <img
                                        src={`${process.env.REACT_APP_BACKEND_URL}/uploads/${post.image}`}
                                        alt={post.title}
                                    />
                                )}
                                <h4>{post.title}</h4>
                                <p>{post.body.substring(0, 80)}...</p>
                                <Link className="read" to={`/posts/${post._id}`}>Read the lesson</Link>
                            </article>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default Home;
