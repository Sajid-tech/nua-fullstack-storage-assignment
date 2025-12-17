import axios from "axios";
import BASE_URL from "@/config/base-url";
import Cookies from "js-cookie";


axios.defaults.baseURL = BASE_URL;
axios.defaults.withCredentials = true;


axios.interceptors.request.use(
  (config) => {
    const token = Cookies.get("token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);


axios.interceptors.response.use(
  (response) => response,
  (error) => {
   
    return Promise.reject(error);
  }
);

/*--------------------------Auth----------------------------------- */
export const LOGIN_API = `/api/auth/login`;
export const REGISTER_API = `/api/auth/register`;
export const ME_API = `/api/auth/me`;
export const LOGOUT_API = `/api/auth/logout`;

/*--------------------------Files----------------------------------- */
export const UPLOAD_FILES_API = `/api/files/upload`;
export const GET_FILES_API = `/api/files`;
export const SHARE_FILE_API = (id) => `/api/files/${id}/share`;
export const CREATE_LINK_API = (id) => `/api/files/${id}/link`;
export const ACCESS_LINK_API = (token) => `/api/files/shared/${token}`;
export const DELETE_FILE_API = (id) => `/api/files/${id}`;

/*--------------------------Logs----------------------------------- */
export const GET_LOGS_API = `/api/logs`;

const api = {
  auth: {
    login: (data) => axios.post(LOGIN_API, data),
    register: (data) => axios.post(REGISTER_API, data),
    me: () => axios.get(ME_API),
    logout: () => axios.get(LOGOUT_API),
  },
  files: {
    upload: (formData) => axios.post(UPLOAD_FILES_API, formData, {
      headers: { "Content-Type": "multipart/form-data" }
    }),
    list: () => axios.get(GET_FILES_API),
    share: (id, data) => axios.post(SHARE_FILE_API(id), data),
    createLink: (id, data) => axios.post(CREATE_LINK_API(id), data),
    accessLink: (token) => axios.get(ACCESS_LINK_API(token)),
    delete: (id) => axios.delete(DELETE_FILE_API(id)),
  },
  logs: {
    list: () => axios.get(GET_LOGS_API),
  }
};

export default api;