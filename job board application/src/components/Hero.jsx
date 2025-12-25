import React, { useEffect, useRef, useState } from "react";
import { FaSearch, FaMapMarkerAlt, FaPlus } from "react-icons/fa";
import SearchFilter from "./SearchFilter";
import jobs from "../Data/jobs.json";

const Hero = () => {
  const Stat = ({ title, value }) => (
    <div>
      <h2 className="text-3xl font-bold text-emerald-600"><CountUp end={value} />+</h2>
      <p className="text-gray-600 mt-1">{title}</p>
    </div>
  );

  const CountUp = ({ end = 0, duration = 1200 }) => {
    const [value, setValue] = useState(0);
    const ref = useRef(null);
    const started = useRef(false);

    useEffect(() => {
      const el = ref.current;
      if (!el) return;
      const onIntersect = (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !started.current) {
            started.current = true;
            let start = null;
            const step = (ts) => {
              if (!start) start = ts;
              const progress = Math.min((ts - start) / duration, 1);
              const current = Math.floor(progress * end);
              setValue(current);
              if (progress < 1) requestAnimationFrame(step);
              else setValue(end);
            };
            requestAnimationFrame(step);
            observer.unobserve(el);
          }
        });
      };

      const io = new IntersectionObserver(onIntersect, { threshold: 0.25 });
      io.observe(el);
      return () => io.disconnect();
    }, [end, duration]);

    return <span ref={ref}>{value.toLocaleString()}</span>;
  };
  return (
    <div >
   
      {/* Hero Section */}
      <div className=" flex flex-col items-center text-center ">

        <p className="font-extrabold text-4xl sm:text-3xl md:text-6xl lg:text-7xl leading-tight text-gray-900 max-w-4xl">
          Find Your Dream Job
        </p>
        <p className="mt-4 text-gray-600 text-2xl max-w-xl">
          Discover thousands of opportunities from top companies worldwide
        </p>
      </div>

      <section className="flex flex-col items-center text-center mt-20 px-4">

        {/* Search Bar */}
  

        {/* Stats */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-12">
          <Stat title="Jobs" value={jobs.length} />
          <Stat title="Companies" value={new Set(jobs.map((j) => j.company)).size} />
          <Stat title="Locations" value={new Set(jobs.map((j) => j.location)).size} />
        </div>
      </section>

      {/* Chat Button */}
      <div className="fixed bottom-6 right-6">
        <button className="btn primary bg-blue-500 text-white px-5 py-3 rounded-full shadow-lg hover:bg-gray-800">
          💬 Talk with Us
        </button>
      </div>
    </div>
  );
};

export default Hero;
