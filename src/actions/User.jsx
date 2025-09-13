import axios from "axios";
import { toast } from "react-toastify";

export const getUser = () => async (dispatch) => {
    try {
        dispatch({ type: "GET_USER_REQUEST" });

        const { data } = await axios.get("/api/v1/user");

        dispatch({ type: "GET_USER_SUCCESS", payload: data.user });
    } catch (error) {
        const message = error?.response?.data?.message || "Failed to get user";
        dispatch({ type: "GET_USER_FAILURE", payload: message });
        toast.error(message);
    }
};

export const login = (email, password) => async (dispatch) => {
    try {
        dispatch({ type: "LOGIN_REQUEST" });

        const { data } = await axios.post(
            "/api/v1/login",
            { email, password },
            { headers: { "Content-Type": "application/json" } }
        );

        dispatch({ type: "LOGIN_SUCCESS", payload: data.message });
        toast.success(data.message);
    } catch (error) {
        const message = error?.response?.data?.message || "Login failed";
        dispatch({ type: "LOGIN_FAILURE", payload: message });
        toast.error(message);
    }
};

export const logout = () => async (dispatch) => {
    try {
        dispatch({ type: "LOGOUT_REQUEST" });

        const { data } = await axios.get("/api/v1/logout");

        dispatch({ type: "LOGOUT_SUCCESS", payload: data.message });
        toast.success(data.message);
    } catch (error) {
        const message = error?.response?.data?.message || "Logout failed";
        dispatch({ type: "LOGOUT_FAILURE", payload: message });
        toast.error(message);
    }
};

export const loadUser = () => async (dispatch) => {
    try {
        dispatch({ type: "LOAD_USER_REQUEST" });

        const { data } = await axios.get("/api/v1/me");

        dispatch({ type: "LOAD_USER_SUCCESS", payload: data.user });
    } catch (error) {
        const message = error?.response?.data?.message || "Failed to load user";
        dispatch({ type: "LOAD_USER_FAILURE", payload: message });
        toast.error(message);
    }
};

export const updateUser =
    (name, email, password, skills, about) => async (dispatch) => {
        try {
            dispatch({ type: "UPDATE_USER_REQUEST" });

            const { data } = await axios.put(
                "/api/v1/admin/update",
                { name, email, password, skills, about },
                { headers: { "Content-Type": "application/json" } }
            );

            dispatch({ type: "UPDATE_USER_SUCCESS", payload: data.message });
            toast.success(data.message);
        } catch (error) {
            const message = error?.response?.data?.message || "Update failed";
            dispatch({ type: "UPDATE_USER_FAILURE", payload: message });
            toast.error(message);
        }
    };

// Timeline Actions
export const addTimeline = (title, description, date) => async (dispatch) => {
    try {
        dispatch({ type: "ADD_TIMELINE_REQUEST" });

        const { data } = await axios.post(
            "/api/v1/admin/timeline/add",
            { title, description, date },
            { headers: { "Content-Type": "application/json" } }
        );

        dispatch({ type: "ADD_TIMELINE_SUCCESS", payload: data.message });
        toast.success(data.message);
    } catch (error) {
        const message =
            error?.response?.data?.message || "Failed to add timeline";
        dispatch({ type: "ADD_TIMELINE_FAILURE", payload: message });
        toast.error(message);
    }
};

export const deleteTimeline = (id) => async (dispatch) => {
    try {
        dispatch({ type: "DELETE_TIMELINE_REQUEST" });

        const { data } = await axios.delete(`/api/v1/admin/timeline/${id}`);

        dispatch({ type: "DELETE_TIMELINE_SUCCESS", payload: data.message });
        toast.success(data.message);
    } catch (error) {
        const message =
            error?.response?.data?.message || "Failed to delete timeline";
        dispatch({ type: "DELETE_TIMELINE_FAILURE", payload: message });
        toast.error(message);
    }
};

export const addPhoto = (title, image) => async (dispatch) => {
    try {
        dispatch({ type: "ADD_PHOTO_REQUEST" });

        const { data } = await axios.post(
            "/api/v1/admin/photo/add",
            { title, image },
            { headers: { "Content-Type": "application/json" } }
        );

        dispatch({ type: "ADD_PHOTO_SUCCESS", payload: data.message });
        toast.success(data.message);
    } catch (error) {
        const message = error?.response?.data?.message || "Failed to add Photo";
        dispatch({ type: "ADD_PHOTO_FAILURE", payload: message });
        toast.error(message);
    }
};

export const deletePhoto = (id) => async (dispatch) => {
    try {
        dispatch({ type: "DELETE_PHOTO_REQUEST" });

        const { data } = await axios.delete(`/api/v1/admin/photo/${id}`);

        dispatch({ type: "DELETE_PHOTO_SUCCESS", payload: data.message });
        toast.success(data.message);
    } catch (error) {
        const message =
            error?.response?.data?.message || "Failed to delete Photo";
        dispatch({ type: "DELETE_PHOTO_FAILURE", payload: message });
        toast.error(message);
    }
};

// Project Actions
export const addProject =
    (title, url, image, description, techStack) => async (dispatch) => {
        try {
            dispatch({ type: "ADD_PROJECT_REQUEST" });

            const { data } = await axios.post(
                "/api/v1/admin/project/add",
                { title, url, image, description, techStack },
                { headers: { "Content-Type": "application/json" } }
            );

            dispatch({ type: "ADD_PROJECT_SUCCESS", payload: data.message });
            toast.success(data.message);
        } catch (error) {
            const message =
                error?.response?.data?.message || "Failed to add project";
            dispatch({ type: "ADD_PROJECT_FAILURE", payload: message });
            toast.error(message);
        }
    };

export const deleteProject = (id) => async (dispatch) => {
    try {
        dispatch({ type: "DELETE_PROJECT_REQUEST" });

        const { data } = await axios.delete(`/api/v1/admin/project/${id}`);

        dispatch({ type: "DELETE_PROJECT_SUCCESS", payload: data.message });
        toast.success(data.message);
    } catch (error) {
        const message =
            error?.response?.data?.message || "Failed to delete project";
        dispatch({ type: "DELETE_PROJECT_FAILURE", payload: message });
        toast.error(message);
    }
};

// Contact Actions
export const contactUs = (name, email, message) => async (dispatch) => {
    try {
        dispatch({ type: "CONTACT_US_REQUEST" });

        const { data } = await axios.post(
            "/api/v1/contact",
            { name, email, message },
            { headers: { "Content-Type": "application/json" } }
        );

        dispatch({ type: "CONTACT_US_SUCCESS", payload: data.message });
        toast.success(data.message);
    } catch (error) {
        const msg = error?.response?.data?.message || "Failed to send message";
        dispatch({ type: "CONTACT_US_FAILURE", payload: msg });
        toast.error(msg);
    }
};
