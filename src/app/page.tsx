import ContactHeader from "@/components/contact/ContactHeader";
import AboutUs from "@/components/about/AboutUs";
import ClientsCard from "@/components/home/clientscard";
import ProjectsHeader from "@/components/home/ProjectsHeader";

const exampleProject = {
  description: "Explore some of my recent projects",
  client: "Nayzak",
  role: "Frontend Developer",
  date: "Nov 2026",
  preview: "https://example.com",
};

const Home = () => {
  return (
    <div>
      <ProjectsHeader {...exampleProject} />
      <ContactHeader />
      <AboutUs />
      <ClientsCard />
    </div>
  );
};

export default Home;
