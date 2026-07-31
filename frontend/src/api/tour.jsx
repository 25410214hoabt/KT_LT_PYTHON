import axios from "axios";

const BASE_URL = import.meta.env.VITE_API_URL;
// const TOKEN_ADDRESS = process.env.REACT_APP_TOKEN_ADDRESS

export const GetALLUser = async () => {
    const response = await axios.get(`${BASE_URL}/user`, {
        headers: {
            'Content-Type': 'application/json',
        }
    });
    return response.data;
}