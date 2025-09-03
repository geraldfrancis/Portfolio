// import {
//     Card,
//     CardHeader,
//     CardBody,
//     CardFooter,
//     Typography,
//     Tooltip,
//   } from "@material-tailwind/react";
//   import Cartoonify from "../../assets/Cartoonify.svg"
  
  
   
//   export function ProfileCard() {
//     return (
//         <div className="flex flex-row">
//       <Card className="w-96 flex-wrap m-5" >
//         <CardHeader floated={false} className="h-80">
//           <img src={Cartoonify}/>
//         </CardHeader>
//         <CardBody className="text-center">
//           <Typography variant="h4" color="blue-gray" className="mb-2">
//             Natalie Paisley
//           </Typography>
//           <Typography color="blue-gray" className="font-medium" textGradient>
//             CEO / Co-Founder
//           </Typography>
//         </CardBody>
//         <CardFooter className="flex justify-center gap-7 pt-2">
//           <Tooltip content="Like">
//             <Typography
//               as="a"
//               href="#facebook"
//               variant="lead"
//               color="blue"
//               textGradient
//             >
//               <i className="fab fa-facebook" />
//             </Typography>
//           </Tooltip>
//           <Tooltip content="Follow">
//             <Typography
//               as="a"
//               href="#twitter"
//               variant="lead"
//               color="light-blue"
//               textGradient
//             >
//               <i className="fab fa-twitter" />
//             </Typography>
//           </Tooltip>
//           <Tooltip content="Follow">
//             <Typography
//               as="a"
//               href="#instagram"
//               variant="lead"
//               color="purple"
//               textGradient
//             >
//               <i className="fab fa-instagram" />
//             </Typography>
//           </Tooltip>
//         </CardFooter>
//       </Card>
//       <Card className="w-96 flex-wrap m-5" >
//         <CardHeader floated={false} className="h-80">
//           <img src={Cartoonify}/>
//         </CardHeader>
//         <CardBody className="text-center">
//           <Typography variant="h4" color="blue-gray" className="mb-2">
//             Natalie Paisley
//           </Typography>
//           <Typography color="blue-gray" className="font-medium" textGradient>
//             CEO / Co-Founder
//           </Typography>
//         </CardBody>
//         <CardFooter className="flex justify-center gap-7 pt-2">
//           <Tooltip content="Like">
//             <Typography
//               as="a"
//               href="#facebook"
//               variant="lead"
//               color="blue"
//               textGradient
//             >
//               <i className="fab fa-facebook" />
//             </Typography>
//           </Tooltip>
//           <Tooltip content="Follow">
//             <Typography
//               as="a"
//               href="#twitter"
//               variant="lead"
//               color="light-blue"
//               textGradient
//             >
//               <i className="fab fa-twitter" />
//             </Typography>
//           </Tooltip>
//           <Tooltip content="Follow">
//             <Typography
//               as="a"
//               href="#instagram"
//               variant="lead"
//               color="purple"
//               textGradient
//             >
//               <i className="fab fa-instagram" />
//             </Typography>
//           </Tooltip>
//         </CardFooter>
//       </Card>
      
//       </div>
      
//     );
//   }


import {
    Card,
    CardHeader,
    CardBody,
    CardFooter,
    Typography,
    Button,
  } from "@material-tailwind/react";
  import Cartoonify from "../../assets/Cartoonify.svg"
  import man from "../../assets/man.svg"
  import woman2 from "../../assets/woman2.svg"
   
  export function CardDefault() {
    return (
        <div className="p-2">
          <div className="flex flex-wrap justify-center">
      <Card className="mt-6 w-96 m-3">
        <CardHeader color="blue-gray" className="relative h-75 object-cover">
          <img
            src={Cartoonify}
            alt="card-image"
          />
        </CardHeader>
        <CardBody>
          <Typography variant="h5" color="blue-gray" className="mb-2">
          Leadway Consults Manager
          </Typography>
          <Typography>
          Chioma's ability to connect with clients and resolve their concerns is second to none. 
          She’s the reason our response times and satisfaction rates skyrocketed.
          </Typography>
        </CardBody>
        {/* <CardFooter className="pt-0">
          <Button>Read More</Button>
        </CardFooter> */}
      </Card>
      <Card className="mt-6 w-96 m-3">
        <CardHeader color="blue-gray" className="relative h-75 object-cover">
          <img
            src={man}
            alt="card-image"
          />
        </CardHeader>
        <CardBody>
          <Typography variant="h5" color="blue-gray" className="mb-2">
          I.G Udeagwu & Co. Akah Chambers
          </Typography>
          <Typography>
          "Her proactive approach to problem solving and attention to detail have transformed the way we manage
           customer inquiries and logistics.
          </Typography>
        </CardBody>
        {/* <CardFooter className="pt-0">
          <Button>Read More</Button>
        </CardFooter> */}
      </Card>
      <Card className="mt-6 w-96 m-3">
        <CardHeader color="blue-gray" className="relative h-75 object-cover">
          <img
            src={woman2}
            alt="card-image"
          />
        </CardHeader>
        <CardBody>
          <Typography variant="h5" color="blue-gray" className="mb-2">
          Mrs. Adaobi Okonkwo
          </Typography>
          <Typography>
          Chioma's exceptional support as my virtual assistant has been transformative. Her efficiency, 
          professionalism, and ability to anticipate needs have streamlined my busy life in Nigeria, 
          allowing me to focus on my priorities.
          </Typography>
        </CardBody>
        {/* <CardFooter className="pt-0">
          <Button>Read More</Button>
        </CardFooter> */}
      </Card>
      </div>
      </div>
    );
  }