import { api } from "../../../shared/api/axios"

export const SendMessage = async (message)=>{
    const res = await api.post("/message",message);
    return res.data;
}