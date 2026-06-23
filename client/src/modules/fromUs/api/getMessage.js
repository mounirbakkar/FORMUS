import { api } from "../../../shared/api/axios"

export const getMessage = async()=>{
    const res = await api.get("/message");
    return res.data.data;
}