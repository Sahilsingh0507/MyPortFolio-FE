import React from "react";
import { Typography } from "@mui/material";
import { Link } from "react-router-dom";
import { BsGithub, BsInstagram, BsLinkedin, BsTwitter } from "react-icons/bs";
import "./Footer.css";

const Footer = () => {
    return (
        <div className="footer">
            <div className="">
                <Typography variant="h5">About Me</Typography>
                <Typography>
                    Hey, my name is <b>Sahil Singh</b>. I am a passionate{" "}
                    <b>Full Stack Developer</b> skilled in building scalable web
                    applications. I work with modern technologies like Three.js,
                    React.js, Node.js, Express, and MongoDB to deliver
                    end-to-end solutions. I love solving problems, learning new
                    tools, and creating seamless user experiences.
                </Typography>

                <Link to="/contact" className="footerContactBtn">
                    <Typography>Contact Me</Typography>
                </Link>
            </div>
            <div className="">
                <Typography variant="h6">Social Media</Typography>
                <a href="https://github.com/Sahilsingh0507" target="blank">
                    <BsGithub />
                </a>
                <a
                    href="https://www.linkedin.com/in/sahil-singh-497094213/"
                    target="blank"
                >
                    <BsLinkedin />
                </a>
                <a
                    href="https://www.instagram.com/sahil.singh__0507/"
                    target="blank"
                >
                    <BsInstagram />
                </a>
                <a href="https://x.com/Sahilsingh0507" target="blank">
                    <BsTwitter />
                </a>
            </div>
        </div>
    );
};

export default Footer;
