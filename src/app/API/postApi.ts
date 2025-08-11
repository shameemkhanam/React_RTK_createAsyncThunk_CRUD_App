import axios from "axios";

const api = axios.create({
    baseURL: 'https://6896ac90250b078c203ff10c.mockapi.io/api/v1'
});

export const create = async(userData:any) => {
    const response = await api.post('/users', userData);
    return response.data;
}

export const read = async() => {
    const response = await api.get('/users');
    return response.data;
}

export const deleteU = async(id:any) => {
    const response = await api.delete(`/users/${id}`);
    return response.data;
} 

export const updateU = async(data:any) => {
    const response = await api.put(`/users/${data.id}`, data);
    return response.data;
} 