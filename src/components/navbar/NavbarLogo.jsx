import weblog from "../../../public/images/weblog.png"

const NavbarLogo = () => {
  return (
    <div>
      {/* <h1 className="text-white  text-2xl sm:hidden md:block"></h1> */}
    <img src={weblog} alt="" className="w-44 ml-5 sm:hidden md:block" />
      <h1 className="text-white font-special font-extrabold text-4xl md:hidden sm:block">
        CS
      </h1>
    </div>
  );
};
 
export default NavbarLogo;
