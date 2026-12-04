import LearningBlocks from '../assets/learningBlocks.svg';
import SectionCard from '../ui/SectionCard';
import Button from '../ui/Button';
import Input from '../ui/Input';
import Form from '../ui/Form';
import List from '../ui/List';
import ListItem from '../ui/ListItem';

const Home = () => {
  return (
    <section className="flex flex-col gap-1 text-center">

      <SectionCard color="purple" title="Welcome to BrainBloomKids!" as="h1" text="Helping Kids with ADHD Grow Strong Minds" textBreak="Through Play and Science" />

      <SectionCard color="mint" title="Be the First to Play & Learn" text="At BrainBloomKids, innovation never stops. We are excited to share our journey of creating tools that empower youth to reach their full potential. Sign up for our newsletter to stay in the loop on app releases, development milestones, and ways you can get involved in our mission.">
        <Form action="https://buttondown.com/api/emails/embed-subscribe/brainbloomkids" target="popupwindow">
          
          <Input type="email" name="email" placeholder="Your email" required />
          <Button label="Subscribe" type="submit" />
        </Form>
      </SectionCard>

      <SectionCard color="purple" title="What is BrainBloomKids?" text="BrainBloomKids is a nonprofit organization dedicated to empowering youth with ADHD to reach their full potential. We design neuroscience-based games and applications that make it easier for kids to strengthen memory, attention, processing, and communication skills — all while having fun." />

      <SectionCard color="mint" title="Our Approach">
        <img
          src={LearningBlocks}
          alt="Diagram showing BrainBloom's learning approach with building blocks"
          loading="lazy"
          className="w-full max-w-[820px] h-auto mx-auto"
        />
      </SectionCard>

      <SectionCard color="purple" title="Who is BrainBloomKids for?" text="A world where every child with ADHD has access to playful, evidence-based tools that nurture focus, confidence, and lifelong learning. It is an app for anyone who wants their child or student to improve their foundational learning skills (pyramid)." />

      <SectionCard color="mint" title="Support Our Mission" text="Your donation helps us build free, neuroscience-based games and tools for children with ADHD. Every contribution makes a difference.">
        <Button
          label="Donate Now"
          href="https://secure.givelively.org/donate/brainbloomkids/help-kids-with-adhd-learn-through-play"
        />
      </SectionCard>

      <SectionCard color="purple" title="Core Values">
        <List>
          <ListItem label="Innovation with Purpose:" description="We combine cutting-edge science with creative design to make tools that truly help." />
          <ListItem label="Empowerment:" description="We believe children with ADHD deserve resources that build their strengths and confidence." />
          <ListItem label="Accessibility:" description="Our tools are designed to be affordable, inclusive, and easy for families and educators to use." />
          <ListItem label="Collaboration:" description="We work hand-in-hand with scientists, educators, parents, and youth to shape everything we create." />
          <ListItem label="Evidence & Integrity:" description="Every game and application is rooted in solid research and ethical practices." />
        </List>
      </SectionCard>

    </section>
  );
};

export default Home;
