export const isAuthRoute = (path) => {
    return ["/",  "/signup","/maintenance"].includes(path);
  };