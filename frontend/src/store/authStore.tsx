import {create} from "zustand";
import axios from "axios";

axios.defaults.withCredentials=true;

const api_url="http://localhost:5000";
interface User {
    _id: string;
    username: string;
    email: string;
    password:string;
    __v:number;
}

interface AuthState {
    user: User | null;
    isLoading: boolean;
    error: string | null;
    message: string | null;
    isFetchingUser: boolean;

    setError: (err: string) => void;

    signup: (
        username: string,
        email: string,
        password: string
    ) => Promise<void>;

    login: (
        username: string,
        password: string
    ) => Promise<{user:User,message:string;}|void>

    fetchUser: () => Promise<void>;

    logout: () => Promise<string|void>;
}
export const useAuthStore=create<AuthState>((set)=>({
    //initial states
    user:null,
    isLoading:false,
    error:null,
    message:null,
    isFetchingUser:true,

    //function

    setError:(err:string)=>{
        set({error:err});
    },

    signup:async(username:string, email:string, password:string)=>{
        set({isLoading:true,message:null});
        try {
            const response=await axios.post(`${api_url}/api/signup`,{
                username,
                email,
                password
            });

            set({
                user:response.data.user, isLoading:false,
                message:response.data.message,
            })
        } catch (error:unknown) {
            const errorMessage = axios.isAxiosError(error)
                ? error.response?.data?.message || "Error while signing up"
                : "Something went wrong";
            set({isLoading:false,error:errorMessage})
            throw error
        }
    },

    login:async(username:string,password:string)=>{
        set({isLoading:true,message:null,error:null});
        try {
            console.log({
                username,
                password
            })
            const response= await axios.post(`${api_url}/api/login`,{
                username,
                password
            })
            const {user,message}=response.data;
            set({user,message,isLoading:false})
            return {user,message}
        } catch (error:unknown) {
            const errorMessage = axios.isAxiosError(error)
                ? error.response?.data?.message || "Error while Logging in"
                : "Something went wrong";
            set({isLoading:false,error:errorMessage})
            throw error
        }
    },

    fetchUser:async()=>{
        set({isFetchingUser:true,error:null});
        try {
            const response=await axios.get(`${api_url}/api/fetch-user`);
            set({
                user:response?.data?.user,
                message:response?.data?.message,
                isFetchingUser:false,
                error:null
            })
        } catch (error:unknown) {
            // const errorMessage = axios.isAxiosError(error)
            //     ? error.response?.data?.message || "Error while Fetching User"
            //     : "Something went wrong";
            set({
                isFetchingUser:false,
                error:null,
                user:null
            })
            throw error
        }
    },

    logout:async()=>{
        set({isLoading:true,error:null,message:null});
        try {
            const response=await axios.post(`${api_url}/api/logout`);
            set({isLoading:false,message:response?.data?.message,error:null,user:null})
            return response?.data?.message;

        } catch (error:unknown) {
            const errorMessage = axios.isAxiosError(error)
                ? error.response?.data?.message || "Error while Logging out"
                : "Something went wrong";
            set({isLoading:false,error:errorMessage})
            throw error
        }
    }
}))