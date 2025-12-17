




import { Toaster } from "sonner";
import ScrollToTop from "./components/common/scroll-to-top";
import AppRoutes from "./routes/app-routes";


function App() {


  return (
    <>
   
      <Toaster richColors position="top-right" />
      <ScrollToTop />

      <AppRoutes />
    </>
  );
}

export default App;
