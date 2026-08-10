export interface JourneyItem {
    title: string;
    description: string;
    theme?: string;
  }
  
  export const journey: JourneyItem[] = [
    {
      title: "Industrial Energy Auditing",
      description:
        "Early engineering experience in industrial energy auditing, including boiler inspection and identifying thermal and electrical losses.",
      theme: "Energy & Industry"
    },
  
    {
      title: "Embedded Systems",
      description:
        "Designed an embedded AC control solution using room temperature sensing to automatically control AC operation.",
      theme: "Engineering"
    },
  
    {
      title: "Enterprise Software",
      description:
        "Moved into enterprise software engineering, building experience with Java and large-scale business applications.",
      theme: "Software Engineering"
    },
  
    {
      title: "Cloud & Solution Architecture",
      description:
        "Progressed into solution architecture across Java, AWS, distributed systems, data pipelines and modern cloud platforms.",
      theme: "Cloud & Architecture"
    },
  
    {
      title: "AI & Intelligent Applications",
      description:
        "Exploring Generative AI, RAG, AI agents and modern approaches to building intelligent applications.",
      theme: "Artificial Intelligence"
    },
  
    {
      title: "Sustainability & Digital Engineering",
      description:
        "Developing a growing interest in how cloud, data and AI can support energy efficiency, sustainability and Industry 4.0.",
      theme: "Sustainability"
    }
  ];