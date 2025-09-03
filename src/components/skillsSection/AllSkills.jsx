import SingleSkill from "./SingleSkill";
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
    skill: "WORK SPACE",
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

const AllSkills = () => {
  return (
    <div>
      <div className="flex items-center justify-center relative gap-2 max-w-[1200px] mx-auto">
        {skills.map((item, index) => {
          return (
            <motion.div
              variants={fadeIn("up", `0.${index}`)}
              initial="hidden"
              whileInView="show"
              viewport={{ once: false, amount: 0 }}
              key={index}
            >
              <SingleSkill
                key={index}
                text={item.skill}
                imgSvg={<item.icon />}
              />
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};

export default AllSkills;
