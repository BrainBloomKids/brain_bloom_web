import SectionCard from '../ui/SectionCard';

const About = () => {
  return (
    <section className="flex flex-col gap-1 text-center">

      <SectionCard color="mint" title="Our Story" as="h1">
        <p className="text-lg sm:text-xl lg:text-2xl max-w-2xl mx-auto text-gray-800">
          BrainBloom was inspired by a child with ADHD who achieved remarkable progress through neuroscience-based tools. Seeing that success firsthand ignited our mission to bring similar resources to families everywhere — and to include youth voices in our design process.
        </p>
      </SectionCard>

      <SectionCard color="purple" title="Youth Advisory Circle">
        <p className="text-lg sm:text-xl lg:text-2xl max-w-2xl mx-auto text-gray-800">
          We're proud to include the perspectives of young people directly in our work. We include Youth Inspiration Advisors and Peer Learning Advisors to help guide the design and ensure BrainBloom's tools are fun, inclusive, and effective.
        </p>
      </SectionCard>

    </section>
  );
};

export default About;
