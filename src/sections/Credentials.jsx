const Credentials = () => {
  const certificates = [
    "assets/projects/SOLIDWORKS Design Associate.png",
    "/assets/projects/SOLIDWORKS xDesign Associate Certificate.png",
    "/assets/projects/SOLIDWORKS xShape Associate Certificate.png",
    "/assets/projects/SOLIDWORKS Additive Manufacturing Associate.png",
    "/assets/projects/soildwoks xdesign for educadion.jpeg", 
     "/assets/projects/CATIA - Perform as a Mechanical Designer.jpg",
     "/assets/projects/SOLIDWORKS 3D CAD for Education.jpg",
     "/assets/projects/Google AI.jpg",
     "/assets/projects/solidedge.jpeg", 
     "/assets/projects/AI for Autonomous Vehicles and Robotics.jpg",
    "/assets/projects/Soildworks foundation.jpeg",
    "/assets/projects/advanced skeching soildworks.jpeg",
    "/assets/projects/SOLIDWORKS Feature Patterns and Sweeps-1.jpg",
    "/assets/projects/SOLIDWORKS Revolution and Cut Features-1.jpg",
    "/assets/projects/SOLIDWORKS Assemblies and Exam Level Part-1.jpg",
     "/assets/projects/Explore the 3DSwymer Role.jpg",
    "/assets/projects/Explore the Collaborative Industry Innovator Role.jpg",
    "/assets/projects/Explore the Mechanical Designer Role.jpg",
    "/assets/projects/Practice CATIA Assembly Design.jpg",
    "/assets/projects/Practice CATIA Drafting.jpg",
    "/assets/projects/Practice CATIA Generative Wireframe and Surface.jpg",
    "/assets/projects/Practice CATIA Part Design.jpg",
    "/assets/projects/xdesign foundation.jpeg",
    "/assets/projects/x design assembley.jpeg",
    "/assets/projects/xdesign featues and patterns and sweeps.jpeg",
    "/assets/projects/xdesign refernce geomentry.jpeg",
    "/assets/projects/Coursera cfd.jpg",
    "/assets/projects/basics of Python.jpg",
    "/assets/projects/coursera.jpeg",
    "/assets/projects/nptel english language for competitive exams.jpeg",
    "/assets/projects/introduction to front-end development.png",
    "/assets/projects/responsivewebdesign.jpeg",
    "/assets/projects/scientificcomputingwithpython.jpeg",
    "/assets/projects/xdesign cut.png",
    "/assets/projects/Getting Started with Artificial Intelligence.jpeg",
    "/assets/projects/AI Fundamentals.jpg",
    "/assets/projects/AI for App Building.jpg",
    "/assets/projects/AI for Brainstorming and Planning.jpg",
    "/assets/projects/AI for Content Creation.jpg",
    "/assets/projects/AI for Data Analysis.jpg",
    "/assets/projects/AI for Research and Insights.jpg",
    "/assets/projects/AI for Writing and Communicating.jpg",
    "/assets/projects/Introduction to AI.jpg",
    "/assets/projects/MATHESH-S-Participant-Certificate.jpg",
    "/assets/projects/antidrag.jpeg",
    "/assets/projects/Tobacco Pledge.jpeg",
    "/assets/projects/Say No To Drugs.png",
  ];

  const achievements = [
    "/assets/projects/aakruti_participation_certificate.jpg",
    "/assets/projects/innovate your community.jpeg",   
    "/assets/projects/drone hunt.jpeg",
    "/assets/projects/Yukta_2026.jpg",
  ];

  const internships = [
    "/assets/projects/intern certifificate.jpeg",
  ];

  // Reusable grid layout for the sections
  const ImageGrid = ({ title, images }) => (
    <div className="mb-20">
      <h2 className="text-[#4ade80] font-bold text-3xl text-center mb-10 tracking-wide">
        {title}
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 px-4">
        {images.map((src, index) => (
          <div 
            key={index} 
            className="overflow-hidden rounded-xl border border-white/10 shadow-[0_0_15px_rgba(0,0,0,0.5)] bg-black-200 group cursor-pointer"
          >
            <img 
              src={src} 
              alt={`${title} document ${index + 1}`} 
              className="w-full h-auto object-cover transform transition-transform duration-500 ease-in-out group-hover:scale-105"
              onError={(e) => {
                e.target.style.display = 'none';
              }}
            />
          </div>
        ))}
      </div>
    </div>
  );

  return (
    <section className="max-w-7xl mx-auto py-20" id="credentials">
      <ImageGrid title="Certifications" images={certificates} />
      <ImageGrid title="Achievements" images={achievements} />
      <ImageGrid title="Internship Experience" images={internships} />
    </section>
  );
};

export default Credentials;