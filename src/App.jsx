import { useState, useEffect } from "react";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import "./App.css";
import Home from "./components/Home/home.jsx";
import About from "./components/About/About.jsx";
import Header from "./components/Header/Header.jsx";
import Footer from "./components/Footer/Footer.jsx";
import Projects from "./components/Projects/Projects.jsx";
import Contact from "./components/Contact/Contact.jsx";
import Login from "./components/Login/Login.jsx";
import { useDispatch, useSelector } from "react-redux";
import { getUser, loadUser } from "./actions/user.jsx";
import AdminPanel from "./components/Admin/AdminPanel.jsx";
import Timeline from "./components/Admin/Timeline.jsx";
import Photo from "./components/Admin/Photo.jsx";
import Project from "./components/Admin/Project.jsx";
import Loader from "./components/Loader/Loader.jsx";

function App() {
    const dispatch = useDispatch();

    const { isAuthenticated } = useSelector((state) => state.login);
    const { loading, user } = useSelector((state) => state.user);

    useEffect(() => {
        dispatch(getUser());
        dispatch(loadUser());
    }, [dispatch]);

    return (
        <>
            <Router>
                {loading ? (
                    <Loader />
                ) : (
                    <>
                        <Header />
                        <Routes>
                            <Route
                                path="/"
                                element={
                                    <Home
                                        timelines={user.timeline}
                                        travels={user.travel}
                                        skills={user.skills}
                                    />
                                }
                            />
                            <Route
                                path="/about"
                                element={<About about={user.about} />}
                            />
                            <Route
                                path="/projects"
                                element={<Projects projects={user.projects} />}
                            />
                            <Route path="/Contact" element={<Contact />} />
                            <Route
                                path="/account"
                                element={
                                    isAuthenticated ? <AdminPanel /> : <Login />
                                }
                            />
                            <Route
                                path="/admin/timeline"
                                element={
                                    isAuthenticated ? <Timeline /> : <Login />
                                }
                            />
                            <Route
                                path="/admin/photo"
                                element={
                                    isAuthenticated ? <Photo /> : <Login />
                                }
                            />
                            <Route
                                path="/admin/project"
                                element={
                                    isAuthenticated ? <Project /> : <Login />
                                }
                            />
                        </Routes>

                        <Footer />
                    </>
                )}
            </Router>
        </>
    );
}

export default App;
