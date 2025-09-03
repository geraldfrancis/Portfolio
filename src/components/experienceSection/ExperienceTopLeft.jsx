import ExperienceInfo from "./ExperienceInfo";

const ExperienceTopLeft = () => {
  return (
    <div className="flex flex-col gap-6 w-[300px]">
      <p className="text-white font-bold uppercase text-3xl font-special text-center">
        Since 2022
      </p>
      <div className="flex justify-center items-center gap-4 text-Lightgreen"  >
        <ExperienceInfo number="5" text="Years"/>
        <p className="font-bold text-6xl text-white">-</p>
        <ExperienceInfo number="3" text="company" />
      </div>
      <p className="text-center">
        With 5 years of experience building seamless administrative support, eye-catching graphic designs, and efficient virtual assistance.
      </p>
      <div className="text-Lightgreen">
      <ExperienceInfo number="$15k" text="Max Budget" />
      </div>
    </div>
  );
};

export default ExperienceTopLeft;
