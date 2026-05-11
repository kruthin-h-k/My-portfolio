import Navbar from "./Navbar";
import Footer from "./Footer";
import { FaGithub, FaLinkedin, FaInstagram } from "react-icons/fa";

const MainLayout = ({ children }) => {
  return (
    <>
      <Navbar />

      <main>{children}</main>

      <Footer />
    </>
  );
};

export default MainLayout;
