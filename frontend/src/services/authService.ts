import { api } from "../api/api";
import type { ISignup } from "../types/signup";

export const authService = {
    signup: async function(data: ISignup) {
        const response = await api.post('/users/signup', data)
        return response.data
    }
}