import React from "react";
import "./PhotosCard.css";
import { Button, Typography } from "@mui/material";
import { FaTrash } from "react-icons/fa";
import { deletePhoto, getUser } from "../../actions/user.jsx";
import { useDispatch } from "react-redux";

const PhotosCard = ({ title = "Title Here", image, isAdmin = false, id }) => {
    const dispatch = useDispatch();

    const deleteHandler = async (id) => {
        await dispatch(deletePhoto(id));
        dispatch(getUser());
    };

    return (
        <div className="photosCard">
            <a
                href="/TravelExperience"
                target="blank"
                rel="noopener noreferrer"
            >
                <img src={image} alt={title} />
                <Typography>{title}</Typography>
            </a>
            {isAdmin && (
                <Button
                    style={{
                        margin: "auto",
                        display: "block",
                        color: "rgba(40,40,40,0.7)",
                    }}
                    onClick={() => deleteHandler(id)}
                >
                    <FaTrash />
                </Button>
            )}
        </div>
    );
};

export default PhotosCard;
