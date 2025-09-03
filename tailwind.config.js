// /** @type {import('tailwindcss').Config} */
// export default {
//   content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
//   theme: {
//     screens: {
//       sm: "350px",
//       md: "768px",
//       lg: "1024px",
//       xl: "1280px",
//       smm: "340",
//       "2xl": "1536px",
//     },
//     colors: {
//     Teagreen: "#CCD5AE",
//     Beige: "#E9EDC9",
//     Cornsilk: "#FEFAE0",
//     black: "#1e1917",
//     Papayawhip: "#FAEDCD",
//     Green: "##236847",
//     Lightgreen: "#00FF00",
//     darkgreen: "#008000",
//     Buff: "#D4A373",
//     darkCyan: "#009fb3",
//     MintGreen: "##236847",
//     WhiteGreen: "#E5EDE7",
//     darkOrange: "#d28422",
//     grey: "#626965",
//     lightGrey: "#8a938e",
//     darkGrey: "#3f4441",
//     white: "#FFFFFF"

//       // brown: "#53423e",
//       // lightBrown: "#645550",
//       // darkBrown: "#2c2523",
//       // black: "#1e1917",
//       // white: "#f1e1d9",
//       // cyan: "#15d1e9",
//       // lightCyan: "#88e5f0",
//       // darkCyan: "#009fb3",
//       // orange: "#fb9718",
//       // lightOrange: "#fac27b",
//       // darkOrange: "#d28422",
//       // grey: "#626965",
//       // lightGrey: "#978580",
//       // darkGrey: "#3f4441",
//     },
//     extend: {
//       boxShadow: {
//         // cyanShadow: "0px 0px 20px 0px rgba(94, 206, 220, 0.5)",
//         // cyanBigShadow: "10px 10px 1000px 500px rgba(94, 206, 220, 0.3)",
//         // cyanMediumShadow: "10px 10px 200px 150px rgba(94, 206, 220, 0.5)",
//         // orangeBigShadow: "10px 10px 10000px 500px rgba(240, 169, 79, 0.3)",
//         // orangeMediumShadow: "10px 10px 2000px 150px rgba(240, 169, 79, 0.5)",
//         LightgreenShadow: "0px 0px 20px 0px rgba(152, 251, 152, 0.5)",
//         LightgreenBigShadow: "10px 10px 1000px 500px rgba(120,215, 200, .4)",
//         LightgreenMediumShadow: "10px 10px 200px 150px rgba(144, 208, 175, 0.3)",
//         darkOrangeBigShadow: "10px 10px 10000px 500px rgba(139, 69, 0, 0.5)",
//         darkOrangeMediumShadow: "rgba(150, 70, 10, 0.8)",
//       },
//     },
//     fontFamily: {
//       body: ["Josefin Sans"],
//       special: ['"Nunito"'],
//     },
    
//   },
   
//   plugins: [],
// };






/** @type {import('tailwindcss').Config} */
const withMT = require("@material-tailwind/react/utils/withMT");
 
module.exports = withMT({

  content: [
    "./index.html","./src/**/*.{js,jsx,ts,tsx}",
    "path-to-your-node_modules/@material-tailwind/react/components/**/*.{js,ts,jsx,tsx}",
    "path-to-your-node_modules/@material-tailwind/react/theme/components/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    screens: {
      sm: "350px",
      md: "768px",
      lg: "1024px",
      xl: "1280px",
      smm: "340",
      "2xl": "1536px",
    },
    colors: {
    Teagreen: "#CCD5AE",
    Beige: "#E9EDC9",
    Cornsilk: "#FEFAE0",
    black: "#1e1917",
    Papayawhip: "#FAEDCD",
    Green: "##236847",
    Lightgreen: "#00FF00",
    darkgreen: "#008000",
    Buff: "#D4A373",
    darkCyan: "#009fb3",
    MintGreen: "##236847",
    WhiteGreen: "#E5EDE7",
    darkOrange: "#d28422",
    grey: "#626965",
    lightGrey: "#8a938e",
    darkGrey: "#3f4441",
    white: "#FFFFFF"

      // brown: "#53423e",
      // lightBrown: "#645550",
      // darkBrown: "#2c2523",
      // black: "#1e1917",
      // white: "#f1e1d9",
      // cyan: "#15d1e9",
      // lightCyan: "#88e5f0",
      // darkCyan: "#009fb3",
      // orange: "#fb9718",
      // lightOrange: "#fac27b",
      // darkOrange: "#d28422",
      // grey: "#626965",
      // lightGrey: "#978580",
      // darkGrey: "#3f4441",
    },
    extend: {boxShadow: {
      // cyanShadow: "0px 0px 20px 0px rgba(94, 206, 220, 0.5)",
      // cyanBigShadow: "10px 10px 1000px 500px rgba(94, 206, 220, 0.3)",
      // cyanMediumShadow: "10px 10px 200px 150px rgba(94, 206, 220, 0.5)",
      // orangeBigShadow: "10px 10px 10000px 500px rgba(240, 169, 79, 0.3)",
      // orangeMediumShadow: "10px 10px 2000px 150px rgba(240, 169, 79, 0.5)",
      LightgreenShadow: "0px 0px 20px 0px rgba(152, 251, 152, 0.5)",
      LightgreenBigShadow: "10px 10px 1000px 500px rgba(120,215, 200, .4)",
      LightgreenMediumShadow: "10px 10px 200px 150px rgba(144, 208, 175, 0.3)",
      darkOrangeBigShadow: "10px 10px 10000px 500px rgba(139, 69, 0, 0.5)",
      darkOrangeMediumShadow: "rgba(150, 70, 10, 0.8)",
    },
  },
  fontFamily: {
    body: ["Josefin Sans"],
    special: ['"Nunito"'],
  },
  
  },
  plugins: [],
});