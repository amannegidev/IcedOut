import React from 'react';
import HeroSection from '../Components/UI/HeroSection';
import Product1 from "../assets/Products/Product1.png";
import Product2 from "../assets/Products/Product2.png";
import Product3 from "../assets/Products/Product3.png";
import Product4 from "../assets/Products/Product4.jpeg";
import SnowfallText from '../Components/SnowfallText';
import FeaturedProductCarousel from '../Components/UI/FeaturedProductCarousel';
import WhyChooseUs from "../Components/UI/WhyChooseUs";
import TestimonialSection from "../Components/UI/TestimonialSection";
import CategorySection from "../Components/UI/CategorySection";
import PosterSection from "../Components/UI/poster";

const Home = () => {
  const [isVisible, setIsVisible] = React.useState(false);
  React.useEffect(() => { setIsVisible(true); }, []);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Banner */}
      <HeroSection />

     {/* SnowfallText section below categories */}
      {/* <div className="container mx-auto px-8 pb-8">
        <SnowfallText />
      </div> */}
    
 

      {/* Featured Products Section - Carousel */}
      <div className="container mx-auto px-8 py-16">
        <FeaturedProductCarousel />
      </div>

      {/* Poster Section */}
      <PosterSection />

      {/* Why Choose Us Section */}
      <WhyChooseUs />

      {/* Testimonial Section */}
      <TestimonialSection />
    </div>
  );
  
};

export default Home;
