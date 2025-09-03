import SingleExperience from "./SingleExperience";
import { FaArrowRightLong } from "react-icons/fa6";
import { motion } from "framer-motion";
import { fadeIn } from "../../framerMotion/variants";

const experiences = [
  {
    job: "CORE COMPETENCIES",
    company: "Leadway Consults, Havana Place, I.G Udeagwu & Co. Akah Chambers",
    date: "2022 - Present",
    responsibilities: [
      "Calender & Indox Management",
      "Workflow Optimization with CRM tools",
      "Customer Service & Technical Support",
      "HR Administration & Process Improvement",
    ],
  },
  {
    job: "KEY ACHIEVEMENTS",
    company: "Leadway Consults, Havana Place, I.G Udeagwu & Co. Akah Chambers",
    date: "2023 - Present",
    responsibilities: [
      "Optimized cost and enhanced efficiency using Google Workspace at Leadway Consults",
      "100% payroll accuracy at Havana Place.",
      "Boosted productivity 25%.",
    ],
  },
  {
    job: "SERVICES ",
    company: "Leadway Consults, Havana Place, I.G Udeagwu & Co. Akah Chambers",
    date: "2024 - Present",
    responsibilities: [
      "administrative support (calendar scheduling & email management)",
      "project management",
      "technical support",
      "data entry & database management",
      "research assistance",
    ],
  },
];

const AllExperiences = () => {
  return (
    <div className="flex md:flex-row sm:flex-col items-center justify-between">
      {experiences.map((experience, index) => {
        return (
          <>
            <SingleExperience key={index} experience={experience} />
            {index < 2 ? (
              <motion.div
                variants={fadeIn("right", 0)}
                initial="hidden"
                whileInView="show"
                viewport={{ once: false, amount: 0.7 }}
              >
                <FaArrowRightLong className="text-6xl text-Lightgreen lg:block sm:hidden" />
              </motion.div>
            ) : (
              ""
            )}
          </>
        );
      })}
    </div>
  );
};

export default AllExperiences;
