import { useEffect, useState } from "react";
import api from "@/api";

const useAuth = () => {
  const [authData, setAuthData] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const checkAuth = async () => {
      try {
      
        const response = await api.auth.me();

        if (response.data && response.data.success) {
          setAuthData({ user: response.data.data });
        } else {
          setAuthData({ user: null });
        }
      } catch (error) {
   
        setAuthData({ user: null });
      } finally {
        setIsLoading(false);
      }
    };

    checkAuth();
  }, []);

  return { data: authData, isLoading };
};

export default useAuth;