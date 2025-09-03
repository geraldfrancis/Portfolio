import { FaHtml5, FaHubspot, FaSlack, FaTrello } from "react-icons/fa";
import { FaCss3Alt } from "react-icons/fa";
import { IoLogoGoogle, IoLogoJavascript } from "react-icons/io";
import { SiTypescript, SiZoom } from "react-icons/si";
import { FaReact } from "react-icons/fa";
import { SiRedux } from "react-icons/si";
import { SiNextdotjs } from "react-icons/si";
import { RiTailwindCssFill } from "react-icons/ri";
import { motion } from "framer-motion";
import { fadeIn } from "../../framerMotion/variants";

const skills = [
  {
    skill: "HUBSPOT",
    icon: FaHubspot,
  },
  {
    skill: "SLACK",
    icon: FaSlack,
  },
  {
    skill: "W SPACE",
    icon: IoLogoGoogle,
  },
  {
    skill: "ZOOM",
    icon: SiZoom,
  },
  {
    skill: "TRELLO",
    icon: FaTrello,
  },
  // {
  //   skill: "Redux",
  //   icon: SiRedux,
  // },
  // {
  //   skill: "NextJS",
  //   icon: SiNextdotjs,
  // },
  // {
  //   skill: "TailwindCSS",
  //   icon: RiTailwindCssFill,
  // },
];

const AllSkillsSM = () => {
  return (
    <div className="grid md:grid-cols-4 sm:grid-cols-2 gap-12 my-12">
      {skills.map((item, index) => {
        return (
          <motion.div
            variants={fadeIn("up", 0.2)}
            initial="hidden"
            whileInView="show"
            viewport={{ once: false, amount: 0.7 }}
            key={index}
            className="flex flex-col items-center"
          >
            <item.icon className="text-7xl text-Lightgreen" />
            <p className="text-center mt-4">{item.skill}</p>
          </motion.div>
        );
      })}
    </div>
  );
};

export default AllSkillsSM;
