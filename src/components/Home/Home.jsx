import { useEffect } from "react";
import "./Home.css";
import * as THREE from "three";
// import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import moonImage from "../../Images/moon.jpg";
import venusImage from "../../Images/venus.jpg";
import spaceImage from "../../Images/space.jpg";
import { Link } from "react-router-dom";
import { Typography } from "@mui/material";
import TimeLine from "../TimeLine/TimeLine.jsx";
import PhotosCard from "../PhotosCard/PhotosCard.jsx";

import {
    SiCplusplus,
    SiReact,
    SiJavascript,
    SiMongodb,
    SiNodedotjs,
    SiExpress,
    SiCss3,
    SiHtml5,
    SiThreedotjs,
} from "react-icons/si";
import { MouseOutlined } from "@mui/icons-material";

const Home = ({ timelines, travels, skills }) => {
    useEffect(() => {
        const textureLoader = new THREE.TextureLoader();
        const moonTexture = textureLoader.load(moonImage);
        const venusTexture = textureLoader.load(venusImage);
        const spaceTexture = textureLoader.load(spaceImage);
        // Scene
        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(
            50,
            window.innerWidth / window.innerHeight,
            0.1,
            1000
        );
        camera.position.set(4, 2, 10);

        // Renderer
        const canvas = document.querySelector(".homeCanvas");
        const renderer = new THREE.WebGLRenderer({ canvas });
        renderer.setSize(window.innerWidth, window.innerHeight);

        // Moon Geometry & Material
        const moonGeometry = new THREE.SphereGeometry(2, 64, 64);
        const moonMaterial = new THREE.MeshStandardMaterial({
            map: moonTexture,
        });
        const moon = new THREE.Mesh(moonGeometry, moonMaterial);
        scene.add(moon);
        moon.position.set(0, 0, -10);

        // Venus Geometry & Material
        const venusGeometry = new THREE.SphereGeometry(3, 64, 64);
        const venusMaterial = new THREE.MeshBasicMaterial({
            map: venusTexture,
        });
        const venus = new THREE.Mesh(venusGeometry, venusMaterial);
        scene.add(venus);

        venus.position.set(8, 3, 3);

        // Point Light
        const pointLight = new THREE.PointLight(0xffffff, 80);
        const pointLight2 = new THREE.PointLight(0xffffff, 40);
        pointLight.position.set(3, 3, -5);
        pointLight2.position.set(-3, -3, 5);
        // const lightHelper = new THREE.PointLightHelper(pointLight);
        scene.add(pointLight);
        scene.add(pointLight2);
        scene.background = spaceTexture;
        // scene.add(lightHelper);

        const constSpeed = 0.01;
        window.addEventListener("mousemove", (e) => {
            if (e.clientX <= window.innerWidth / 2) {
                moon.rotation.x -= constSpeed;
                moon.rotation.y += constSpeed;
                venus.rotation.x -= constSpeed;
                venus.rotation.y += constSpeed;
            }

            if (e.clientX > window.innerWidth / 2) {
                moon.rotation.x -= constSpeed;
                moon.rotation.y -= constSpeed;
                venus.rotation.x -= constSpeed;
                venus.rotation.y -= constSpeed;
            }

            if (e.clientY > window.innerHeight / 2) {
                moon.rotation.x -= constSpeed;
                moon.rotation.y += constSpeed;
                venus.rotation.x -= constSpeed;
                venus.rotation.y += constSpeed;
            }

            if (e.clientY <= window.innerHeight / 2) {
                moon.rotation.x -= constSpeed;
                moon.rotation.y -= constSpeed;
                venus.rotation.x -= constSpeed;
                venus.rotation.y -= constSpeed;
            }
        });

        // Orbit Controls
        // const controls = new OrbitControls(camera, renderer.domElement);

        // Animation Loop
        const animate = () => {
            requestAnimationFrame(animate);
            moon.rotation.y += 0.001;
            venus.rotation.y += 0.001;
            // controls.update();
            renderer.render(scene, camera);
        };
        animate();

        return window.addEventListener("scroll", (e) => {
            camera.rotation.z = window.scrollY * 0.001;
            camera.rotation.y = window.scrollY * 0.003;

            const skillsBox = document.getElementById("homeSkillsBox");

            if (window.scrollY > 1400) {
                skillsBox.style.animationName = "homeSkillsBoxAnimationOn";
            } else {
                skillsBox.style.animationName = "homeSkillsBoxAnimationOff";
            }
        });

        // Handle Resize
        const handleResize = () => {
            camera.aspect = window.innerWidth / window.innerHeight;
            camera.updateProjectionMatrix();
            renderer.setSize(window.innerWidth, window.innerHeight);
        };
        window.addEventListener("resize", handleResize);

        // Cleanup
        return () => {
            window.removeEventListener("resize", handleResize);
            renderer.dispose();
        };
    }, []);

    return (
        <div className="home">
            <canvas className="homeCanvas"></canvas>

            <div className="homeCanvasContainer">
                <Typography className="sahil" variant="h1">
                    <p>S</p>
                    <p>A</p>
                    <p>H</p>
                    <p>I</p>
                    <p>L</p>
                </Typography>

                <div className="homeCanvasBox">
                    <Typography variant="h2">DESIGNER</Typography>
                    <Typography variant="h2">BACKEND DEVELOPER</Typography>
                    <Typography variant="h2">MERN STACK DEVELOPER</Typography>
                </div>

                <Link to="/projects">VIEW WORK</Link>
            </div>

            <div className="homeContainer">
                <Typography variant="h3">TIMELINE</Typography>
                <TimeLine timelines={timelines} />
            </div>

            <div className="homeSkills">
                <Typography variant="h3">SKILLS</Typography>

                <div className="homeCubeSkills">
                    <div className="homeCubeSkillsFaces homeCubeSkillsFace1">
                        <img src={skills.image1.url} alt="Face1" />
                    </div>
                    <div className="homeCubeSkillsFaces homeCubeSkillsFace2">
                        <img src={skills.image2.url} alt="Face2" />
                    </div>
                    <div className="homeCubeSkillsFaces homeCubeSkillsFace3">
                        <img src={skills.image3.url} alt="Face3" />
                    </div>
                    <div className="homeCubeSkillsFaces homeCubeSkillsFace4">
                        <img src={skills.image4.url} alt="Face4" />
                    </div>
                    <div className="homeCubeSkillsFaces homeCubeSkillsFace5">
                        <img src={skills.image5.url} alt="Face5" />
                    </div>
                    <div className="homeCubeSkillsFaces homeCubeSkillsFace6">
                        <img src={skills.image6.url} alt="Face6" />
                    </div>
                </div>
                <div className="cubeShadow"></div>
                <div className="homeSkillsBox" id="homeSkillsBox">
                    <SiCplusplus />
                    <SiReact />
                    <SiJavascript />
                    <SiMongodb />
                    <SiNodedotjs />
                    <SiExpress />
                    <SiCss3 />
                    <SiHtml5 />
                    <SiThreedotjs />
                </div>
            </div>
            <div className="homePhotography">
                <Typography variant="h3">PHOTOGRAPHY & TRAVEL</Typography>
                <div className="homePhotosWrapper">
                    {travels.map((item) => (
                        <PhotosCard
                            image={item.image.url}
                            title={item.title}
                            id={item._id}
                            key={item._id}
                        />
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Home;
