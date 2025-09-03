import { Link } from "react-scroll";

const AboutMeText = () => {
  return (
    <div className="flex flex-col md:items-start sm:items-center md:text-left sm:text-center">
      <h2 className="text-6xl text-Lightgreen mb-10">About Me</h2>
      <p>
I am a versatile Administrative Professional, Graphic Designer, and Virtual Assistant with a passion for transforming chaos into order and bringing creative visions to life. With over 5 years of experience, I excel in providing seamless administrative support, eye-catching graphic designs, and efficient virtual assistance.
My expertise spans across email management, calendar scheduling, project management, graphic design, and customer service, delivering tailored solutions that enhance productivity and efficiency. Proficient in leveraging tools like Freshdesk, HubSpot, NotchHR, and Google Workspace, I have consistently achieved measurable results in cost reduction, client satisfaction, and operational efficiency.
Whether it's managing your daily tasks, crafting captivating designs, or providing exceptional virtual assistance, I am here to support your success and help you focus on what truly matters.
      </p>
      <button className="border border-white rounded-full py-2 px-4 text-lg flex gap-2 items-center mt-10 hover:bg-darkgreen transition-all duration-500 cursor-pointer md:self-start sm:self-center">
        <Link
          spy={true}
          smooth={true}
          duration={500}
          offset={-120}
          to="projects"
          className="cursor-pointer text-white hover:text-white transition-all duration-500 "
        >
          My Projects
        </Link>
      </button>
    </div>
  );
};

export default AboutMeText;
