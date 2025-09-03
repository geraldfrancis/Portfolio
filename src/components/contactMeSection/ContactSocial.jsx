import SingleContactSocial from "./SingleContactSocial";
import { FaLinkedinIn, FaWhatsapp } from "react-icons/fa";
import { FiGithub, FiLinkedin, FiMail } from "react-icons/fi";
import { FaInstagram } from "react-icons/fa";

const ContactSocial = () => {
  return (
    <div className="flex gap-4 ">
      <div className="hover:cursor-pointer white hover:animate-pulse hover:mix-blend-color-dodge">
      <SingleContactSocial  link="mailto:sc.iwuchukwu@gmail.com?i want to connect with you" Icon={FiMail} />
      </div>
      <div className="hover:cursor-pointer white hover:animate-pulse hover:mix-blend-color-dodge">
      <SingleContactSocial link="#" Icon={FaLinkedinIn} />
      </div>
      <div className="hover:cursor-pointer white hover:animate-pulse hover:mix-blend-color-dodge">
      <SingleContactSocial link="http://wa.me/08139267242" Icon={FaWhatsapp} />
      </div>
    </div>
  );
};

export default ContactSocial;
