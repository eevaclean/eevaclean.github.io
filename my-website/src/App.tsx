import { useState } from 'react';
import './App.css'
import pitchVideo from './assets/EEVA - Scale AI Pitch Video.mp4';
import videoLeafBorder from './assets/video_leaf_border.svg';
import eevaDoodle from './assets/eeva_doodle.svg';
import pilotPricingArt from './assets/pilot_pricing.svg';
import detectImage from './assets/detect_image.png';
import NavBar from './components/NavBar';

const missionSlides = [
  {
    title: 'Detect',
    description:
      'A computer vision model identifies litter across different surfaces and lighting conditions.',
  },
  {
    title: 'Collect',
    description:
      'EEVA gathers small waste items using tested intake concepts and a purpose-built chassis.',
  },
  {
    title: 'Inform',
    description:
      'Data on litter patterns supports better routing, planning, and municipal decision-making.',
  },
];

const pricingSlides = [
  {
    title: 'Founding Pilot Partner Plan',
    price: '$750/month',
    duration: '3 Months',
    setupFee: '< $500',
  },
  {
    title: 'TBD',
    price: 'TBD',
    duration: 'TBD',
    setupFee: 'TBD',
  },
  {
    title: 'TBD',
    price: 'TBD',
    duration: 'TBD',
    setupFee: 'TBD',
  },
];

function App() {
  const [activeSlide, setActiveSlide] = useState(0);
  const [slideDirection, setSlideDirection] = useState<'previous' | 'next'>('next');
  const slide = missionSlides[activeSlide];
  const [activePricingSlide, setActivePricingSlide] = useState(0);
  const [pricingSlideDirection, setPricingSlideDirection] = useState<'previous' | 'next'>('next');
  const pricingSlide = pricingSlides[activePricingSlide];

  const changeSlide = (direction: -1 | 1) => {
    setSlideDirection(direction === 1 ? 'next' : 'previous');
    setActiveSlide((current) => (current + direction + missionSlides.length) % missionSlides.length);
  };

  const changePricingSlide = (direction: -1 | 1) => {
    setPricingSlideDirection(direction === 1 ? 'next' : 'previous');
    setActivePricingSlide((current) => (current + direction + pricingSlides.length) % pricingSlides.length);
  };

  return (
    <div className="flex min-h-screen flex-col items-center">
      <NavBar/>
      <main className="appContent">
        <section id="top" className="appScreen appScreen--peach-to-pink">
          <h1 className="appTitle text-3xl font-bold">Earth Evaluation And Waste Automation</h1>
          <video
            className="appVideo"
            controls
            playsInline
            preload="metadata"
            aria-label="EEVA Scale AI pitch video"
          >
            <source src={pitchVideo} type="video/mp4" />
            Your browser does not support HTML video.
          </video>
          <img
            className="appVideoBorder"
            src={videoLeafBorder}
            alt=""
            aria-hidden="true"
          />
        </section>
        <section id="mission" className="appScreen appScreen--pink-to-peach missionSection">
          <h2 className="missionTitle">Clean Cities, Smarter Futures</h2>
          <p className="missionDescription">
            EEVA Smart Cleanup is developing AI-powered autonomous robots that detect and collect urban litter while helping cities make more informed, efficient, and sustainable decisions.
          </p>
          <div className="missionGallery" role="region" aria-label="EEVA process gallery">
            <button
              className="carouselArrow carouselArrow--previous"
              type="button"
              aria-label="Previous slide"
              onClick={() => changeSlide(-1)}
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="m15 4-8 8 8 8" />
              </svg>
            </button>
            <div
              key={activeSlide}
              className={`missionSlideContent missionSlideContent--${slideDirection}`}
              aria-live="polite"
            >
              <h3>{slide.title}</h3>
              <p>{slide.description}</p>
            </div>
            <div
              key={`media-${activeSlide}`}
              className={`missionSlideMedia missionSlideMedia--${slideDirection}`}
              aria-hidden="true"
            >
              {slide.title === 'Detect' && <img src={detectImage} alt="" />}
            </div>
            <img
              className={`missionDoodle missionDoodle--${slide.title.toLowerCase()}`}
              src={eevaDoodle}
              alt=""
              aria-hidden="true"
            />
            <button
              className="carouselArrow carouselArrow--next"
              type="button"
              aria-label="Next slide"
              onClick={() => changeSlide(1)}
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="m9 4 8 8-8 8" />
              </svg>
            </button>
          </div>
        </section>
        <section id="pricing" className="appScreen appScreen--peach-to-green pricingSection">
          <h2 className="pricingTitle">Pricing</h2>
          <p className="pricingDescription">
            EEVA clients pay for a service. This includes, use of the EEVA robot, scheduled litter-detection and cleanup, basic maintenance and repairs of the robot, a monthly data report, and customer support.
          </p>
          <div className="pricingGallery" role="region" aria-label="Pricing plans">
            <button
              className="carouselArrow pricingArrow--previous"
              type="button"
              aria-label="Previous pricing plan"
              onClick={() => changePricingSlide(-1)}
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="m15 4-8 8 8 8" />
              </svg>
            </button>
            <h3
              key={`pricing-title-${activePricingSlide}`}
              className={`pricingPlanTitle pricingTransition pricingTransition--${pricingSlideDirection}`}
              aria-live="polite"
            >
              {pricingSlide.title}
            </h3>
            <dl
              key={`pricing-details-${activePricingSlide}`}
              className={`pricingMetrics pricingTransition pricingTransition--${pricingSlideDirection}`}
            >
              <div className="pricingMetric">
                <dt>Price</dt>
                <dd>{pricingSlide.price}</dd>
              </div>
              <div className="pricingMetric">
                <dt>Duration</dt>
                <dd>{pricingSlide.duration}</dd>
              </div>
              <div className="pricingMetric">
                <dt>Setup Fee</dt>
                <dd>{pricingSlide.setupFee}</dd>
              </div>
            </dl>
            <button
              className="carouselArrow pricingArrow--next"
              type="button"
              aria-label="Next pricing plan"
              onClick={() => changePricingSlide(1)}
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="m9 4 8 8-8 8" />
              </svg>
            </button>
          </div>
          {activePricingSlide === 0 && (
            <img className="pricingPlane" src={pilotPricingArt} alt="" aria-hidden="true" />
          )}
        </section>
        <section id="contact" className="appScreen appScreen--green-to-peach contactSection">
          <div className="contactSectionHead">
            <h2>Contact Us.</h2>
            <p>
              We are looking for engineers, municipal partners, and collaborators
              who want to help develop and deploy EEVA.
            </p>
          </div>
          <div className="contactForm">
            <input type="text" placeholder="Your name" />
            <input type="email" placeholder="Email address" />
            <textarea placeholder="How would you like to connect?" />
            <a className="contactButton" href="mailto:spark@eevarobotics.com">
              Email the EEVA team
            </a>
          </div>
        </section>

        
      </main>
    </div>
  );
}

export default App
