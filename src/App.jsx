import React from "react";

import Card from "./components/Card";
const App = () => {
const jobOpenings = [
  {
    
    brandLogo: "https://img.icons8.com/3d-fluency/1200/google-logo.jpg",
    companyName: "Google",
    datePosted: "2 days ago",
    post: "Frontend Software Engineer",
    tag1: "Full Time",
    tag2: "Junior Level",
    pay: "$42/hr",
    location: "Bengaluru, India",
  },
  {
    
    brandLogo: "https://img.icons8.com/3d-fluency/1200/meta.jpg",
    companyName: "Meta",
    datePosted: "5 days ago",
    post: "React Developer",
    tag1: "Full Time",
    tag2: "Mid Level",
    pay: "$48/hr",
    location: "Hyderabad, India",
  },
  {
    
    brandLogo: "https://i.pinimg.com/736x/68/aa/da/68aada71e3c8a4c244b62606039e9e2f.jpg",
    companyName: "Apple",
    datePosted: "1 day ago",
    post: "iOS Software Engineer",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$65/hr",
    location: "Bengaluru, India",
  },
  {
    
    brandLogo: "https://1000logos.net/wp-content/uploads/2016/10/Amazon-logo-meaning.jpg",
    companyName: "Amazon",
    datePosted: "3 days ago",
    post: "Cloud Support Engineer",
    tag1: "Full Time",
    tag2: "Junior Level",
    pay: "$38/hr",
    location: "Chennai, India",
  },
  {
    
    brandLogo: "https://1000logos.net/wp-content/uploads/2017/05/Netflix-Logo-2006.png",
    companyName: "Netflix",
    datePosted: "6 days ago",
    post: "Backend Engineer",
    tag1: "Remote",
    tag2: "Senior Level",
    pay: "$72/hr",
    location: "Mumbai, India",
  },
  {
    
    brandLogo: "https://cdn.pixabay.com/photo/2014/01/02/23/30/microsoft-237843_640.png",
    companyName: "Microsoft",
    datePosted: "4 days ago",
    post: "Azure Software Engineer",
    tag1: "Full Time",
    tag2: "Mid Level",
    pay: "$55/hr",
    location: "Noida, India",
  },
  {
    
    brandLogo: "https://upload.wikimedia.org/wikipedia/sco/thumb/2/21/Nvidia_logo.svg/3840px-Nvidia_logo.svg.png",
    companyName: "NVIDIA",
    datePosted: "7 days ago",
    post: "AI/ML Engineer",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$68/hr",
    location: "Pune, India",
  },
  {
    
    brandLogo: "https://blog.adobe.com/en/publish/2020/05/28/media_1cc0fcc19cf0e64decbceb3a606707a3ad23f51dd.png?width=1200&format=pjpg&optimize=medium",
    companyName: "Adobe",
    datePosted: "2 days ago",
    post: "Full Stack Developer",
    tag1: "Hybrid",
    tag2: "Mid Level",
    pay: "$46/hr",
    location: "Noida, India",
  },
  {
    
    brandLogo: "https://images.seeklogo.com/logo-png/10/2/oracle-logo-png_seeklogo-103838.png",
    companyName: "Oracle",
    datePosted: "8 days ago",
    post: "Database Engineer",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$58/hr",
    location: "Gurugram, India",
  },
  {
    
    brandLogo: "https://logos-world.net/wp-content/uploads/2024/08/OpenAI-Logo.png",
    companyName: "OpenAI",
    datePosted: "1 day ago",
    post: "AI Infrastructure Engineer",
    tag1: "Remote",
    tag2: "Senior Level",
    pay: "$85/hr",
    location: "San Francisco, USA",
  },
];

  console.log(jobOpenings);
  return (
    <div className="parent">
     
        {jobOpenings.map(function(elem,idx){
          return <div key={idx}>
           <Card  company={elem.companyName}logo={elem.brandLogo}Posted={elem.datePosted}postr={elem.post}tag={elem. tag1} tagr={elem.tag2}  pay2={elem.pay}
           locatior={elem.location}/>  
           </div>                
        })}

  
   

      </div>

    
  );
};

export default App;