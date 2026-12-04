import LearningBlocks from '../assets/learningBlocks.svg';

const Home = () => {
  return (
    <section className="flex flex-col gap-1 text-center">

        <div className="flex flex-col gap-6 bg-purple text-white mx-2 sm:mx-6 lg:mx-20 px-4 py-6 sm:px-10 lg:px-20 rounded-lg mb-6">
            <h1 className="text-3xl sm:text-4xl font-brand">Welcome to BrainBloomKids!</h1>

            <div className="flex  flex-col w-full h-auto mx-auto gap-6">
          
                <p className="text-lg sm:text-xl lg:text-2xl max-w-2xl mx-auto text-gray-800">
                Helping Kids with ADHD Grow Strong Minds<br/> Through Play and Science
                </p>

                {/* <form 
                action="https://buttondown.com/api/emails/embed-subscribe/brainbloomkids"
                method="post"
                target="popupwindow"
                className="flex flex-col gap-2 max-w-4xl mx-auto"
                >
                    <span className="text-lg sm:text-xl lg:text-2xl max-w-2xl mx-auto text-gray-800">
                        Join the BrainBloomKids Community!
                        We’re hard at work building neuroscience-based games and tools designed to help kids with ADHD thrive. Subscribe to our newsletter for exclusive updates on our app progress, new developments, and helpful resources delivered straight to your inbox. Let’s grow together!
                    </span>

                    <input 
                        type="email" 
                        name="email" 
                        placeholder="Your email" 
                        required 
                        className="border p-3 rounded text-black" 
                    />

                    <button 
                        type="submit" 
                        className="bg-mint-900 text-white px-6 py-3 rounded font-semibold"
                    >
                        Subscribe
                    </button>
                </form> */}
            </div>
      </div>
       <div className="flex flex-col gap-6 bg-yellow text-white mx-2 sm:mx-6 lg:mx-20 px-4 py-6 sm:px-10 lg:px-20 rounded-lg mb-6">
            <h2 className="text-3xl sm:text-4xl font-brand">Be the First to Play & Learn</h2>

            <div className="flex  flex-col w-full h-auto mx-auto gap-6">
                <form 
                action="https://buttondown.com/api/emails/embed-subscribe/brainbloomkids"
                method="post"
                target="popupwindow"
                className="flex flex-col gap-2 max-w-4xl mx-auto"
                >
                    <span className="text-lg sm:text-xl lg:text-2xl max-w-2xl mx-auto text-gray-800">
                        At BrainBloomKids, innovation never stops. We are excited to share our journey of creating tools that empower youth to reach their full potential. Sign up for our newsletter to stay in the loop on app releases, development milestones, and ways you can get involved in our mission.
                    </span>

                    <input 
                        type="email" 
                        name="email" 
                        placeholder="Your email" 
                        required 
                        className="border p-3 rounded text-black" 
                    />

                    <button 
                        type="submit" 
                        className="bg-mint-900 text-white px-6 py-3 rounded font-semibold"
                    >
                        Subscribe
                    </button>
                </form>
            </div>
      </div>

      <div className="flex flex-col gap-6 bg-mint-800 text-white mx-2 sm:mx-6 lg:mx-20 px-4 py-6 sm:px-10 lg:px-20 rounded-lg mb-6">
        <h2 className="text-3xl sm:text-4xl font-brand">What is BrainBloomKids?</h2>
        <p className="text-lg sm:text-xl lg:text-2xl max-w-2xl mx-auto text-gray-800">
          BrainBloomKids is a nonprofit organization dedicated to empowering youth with ADHD to reach their full potential. We design neuroscience-based games and applications that make it easier for kids to strengthen memory, attention, processing, and communication skills — all while having fun.
        </p>
      </div>

    {/* <div className="flex flex-col gap-6 bg-mint-800 text-white mx-2 sm:mx-6 lg:mx-20 px-4 py-10 sm:px-10 lg:px-20 rounded-lg items-center justify-center mb-6"> */}
       <div className="flex flex-col gap-6 bg-purple text-white mx-2 sm:mx-6 lg:mx-20 px-4 py-6 sm:px-10 lg:px-20 rounded-lg mb-6">
        <h2 className="text-3xl sm:text-4xl font-brand">Our Approach</h2>

        <img
          src={LearningBlocks}
          alt="Diagram showing BrainBloom's learning approach with building blocks"
          loading="lazy"
          className="w-full max-w-[820px] h-auto mx-auto"
        />
      </div>




      {/* <div className="flex flex-col gap-6 bg-purple text-white mx-2 md:mx-18 lg:mx-20 px-20 py-10 rounded-lg mb-6 itens-center"> */}
      <div className="flex flex-col gap-6 bg-yellow text-white mx-2 sm:mx-6 lg:mx-20 px-4 py-6 sm:px-10 lg:px-20 rounded-lg mb-6">
       <h2 className="text-3xl sm:text-4xl font-brand">Who is BrainBloomKids for?</h2>
      <p className="text-lg sm:text-xl lg:text-2xl max-w-2xl mx-auto text-gray-800">
        A world where every child with ADHD has access to playful, evidence-based tools that nurture focus, confidence, and lifelong learning. It is an app for anyone who wants their child or student to improve their foundational learning skills (pyramid).
      </p>
    </div>


    {/* <div className="flex flex-col gap-6 bg-yellow text-white  mx-1 md:mx-18 lg:mx-20  px-1 py-1 rounded-lg mb-6 "> */}
    <div className="flex flex-col gap-6 bg-purple text-white mx-2 sm:mx-6 lg:mx-20 px-4 py-10 sm:px-10 lg:px-20 rounded-lg mb-6">
      <h2 className="text-3xl sm:text-4xl font-brand">Support Our Mission</h2>
      <div className="flex flex-col gap-2 max-w-4xl mx-auto">
        <p className="text-lg sm:text-xl lg:text-2xl max-w-2xl mx-auto text-gray-800 text-center">
          Your donation helps us build free, neuroscience-based games and tools for children with ADHD. Every contribution makes a difference.
        </p>
        <a
          href="https://secure.givelively.org/donate/brainbloomkids/help-kids-with-adhd-learn-through-play"
          target="_blank"
          rel="noopener noreferrer"
          className="bg-mint-900 text-white px-6 py-3 rounded font-semibold text-center"
        >
          Donate Now
        </a>
      </div>
    </div>

    <div className="flex flex-col gap-6 bg-mint-800 text-white mx-2 sm:mx-6 lg:mx-20 px-4 py-6 sm:px-10 lg:px-20 rounded-lg mb-6">
      <h2 className="text-3xl sm:text-4xl font-brand">Core Values</h2>
      <ul className="space-y-2 text-left mx-auto w-fit md:px-20 md:py-10">
  <li className="grid grid-cols-1 lg:grid-cols-[18rem_1fr] gap-x-3 gap-y-2">
    <span className="text-lg sm:text-xl lg:text-2xl max-w-2xl font-semibold whitespace-nowrap">Innovation with Purpose:</span>
    <span className="text-lg sm:text-xl lg:text-2xl max-w-2xl mx-auto text-gray-800">
      We combine cutting-edge science with creative design to make tools that truly help.
    </span>
  </li>

  <li className="grid grid-cols-1 lg:grid-cols-[18rem_1fr] gap-x-4 gap-y-2">
    <span className="text-lg sm:text-xl lg:text-2xl max-w-2xl font-semibold whitespace-nowrap">Empowerment:</span>
    <span className="text-lg sm:text-xl lg:text-2xl max-w-2xl mx-auto text-gray-800">
      We believe children with ADHD deserve resources that build their strengths and confidence.
    </span>
  </li>

  <li className="grid grid-cols-1 lg:grid-cols-[18rem_1fr] gap-x-4 gap-y-2">
    <span className="text-lg sm:text-xl lg:text-2xl max-w-2xl font-semibold whitespace-nowrap">Accessibility:</span>
    <span className="text-lg sm:text-xl lg:text-2xl max-w-2xl mx-auto text-gray-800">
      Our tools are designed to be affordable, inclusive, and easy for families and educators to use.
    </span>
  </li>

  <li className="grid grid-cols-1 lg:grid-cols-[18rem_1fr] gap-x-4 gap-y-2">
    <span className="text-lg sm:text-xl lg:text-2xl max-w-2xl font-semibold whitespace-nowrap">Collaboration:</span>
    <span className="text-lg sm:text-xl lg:text-2xl max-w-2xl mx-auto text-gray-800">
      We work hand-in-hand with scientists, educators, parents, and youth to shape everything we create.
    </span>
  </li>

  <li className="grid grid-cols-1 lg:grid-cols-[18rem_1fr] gap-x-4 gap-y-2">
    <span className="text-lg sm:text-xl lg:text-2xl max-w-2xl font-semibold whitespace-nowrap">Evidence & Integrity:</span>
    <span className="text-lg sm:text-xl lg:text-2xl max-w-2xl mx-auto text-gray-800">
      Every game and application is rooted in solid research and ethical practices.
    </span>
  </li>
</ul>
</div>
      
    </section>
  );
};

export default Home;
