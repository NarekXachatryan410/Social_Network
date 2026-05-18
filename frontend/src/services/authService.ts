import { api } from "../api/api";
import type { ISignup } from "../types/signup";

export const authService = {
    signup: async function(data: ISignup) {
        const response = await api.post('/auth/signup', data)
        return response.data
    },
    signin: async function(data: { email: string; password: string }) {
        const response = await api.post('/auth/signin', data)
        return response.data
    },
    verify: async function() {
        const response = await api.get('/auth/verify')
        return response.data
    }
}
