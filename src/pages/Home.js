import React, { useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Home.css";

export default function Home() {
  const navigate = useNavigate();
  const servicesRef = useRef(null);

  const scrollToServices = () => {
    servicesRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  // 👉 State for Read More toggle for services
  const [expandedServiceIndex, setExpandedServiceIndex] = useState(null);

  const toggleReadMore = (index) => {
    setExpandedServiceIndex(expandedServiceIndex === index ? null : index);
  };

  const stories = [
    {
      id: 1,
      name: "Mr. Aravind",
      feedback:
        "JoyCare’s elder support changed our lives. My father feels valued and safe again.",
      img: "https://tse1.mm.bing.net/th/id/OIP.l4igvk7cAY07vCr3iVWDuAAAAA?rs=1&pid=ImgDetMain&o=7&rm=3",
      role: "Client’s Son – Chennai",
    },
    {
      id: 2,
      name: "Mrs. Lakshmi",
      feedback:
        "The companionship team made me feel less lonely. They talk to me daily and it brightens my day.",
      img: "https://static.vecteezy.com/system/resources/previews/048/766/208/non_2x/midaged-indian-female-school-teacher-smiling-warmly-in-classroom-setting-for-educational-and-cultural-design-photo.jpg",
      role: "Retired Teacher – Bangalore",
    },
    {
      id: 3,
      name: "Dr. Meena",
      feedback:
        "JoyCare offers reliable caregiving services. Their punctuality and kindness stand out.",
      img: "https://img.freepik.com/premium-photo/indian-female-doctor-portrait-south-indian-young-lady-doctor-holding-stethoscope-hand_527904-1841.jpg?w=740",
      role: "Healthcare Partner",
    },
    {
      id: 4,
      name: "Mr. Raman",
      feedback:
        "JoyCare volunteers visit me every weekend. The companionship and conversations keep me cheerful. It feels like having extended family.",
      img: "https://assets.telegraphindia.com/telegraph/2023/Aug/1693282181_chandrachud.jpg",
      role: "Retired Professor – Bengaluru",
    },
    {
      id: 5,
      name: "Mrs. Anita Devi",
      feedback:
        "The helpers assist me with online bill payments and phone apps. I no longer worry about technology thanks to JoyCare!",
      img: "https://media.istockphoto.com/id/153574934/photo/indian-senior-woman.jpg?s=612x612&w=0&k=20&c=f900-fWuF8tn6o31VhvuAd3oZp600DJColQ0eDM7CkI=",
      role: "Grandmother – Hyderabad",
    },
    {
      id: 6,
      name: "Dr. Karthik",
      feedback:
        "Many of my patients use JoyCare services. Their timely support—from hospital visits to medicine delivery—has improved senior well-being.",
      img: "https://assets.kimshospitals.com/images/doctors/dr-avinash-reddy_1671008892.png",
      role: "Family Doctor – Coimbatore",
    },
  ];

  const services = [
    {
      title: "Hospital Visit Assistance",
      shortDesc: "We escort elders during checkups and ensure safe travel.",
      longDesc:
        "Our helpers accompany elders to hospitals, assist with registration, guide them to doctors, help collect medicines and safely drop them back home.",
      img: "https://cf.ltkcdn.net/www/images/std/356754-800x533-visiting-hospital_2247102511.jpg",
    },
    {
      title: "Grocery & Medicines Delivery",
      shortDesc: "Essential groceries & medicines delivered on time.",
      longDesc:
        "From daily groceries to urgent medicines — our delivery team ensures fast, safe and timely doorstep delivery for elders.",
      img: "https://th.bing.com/th/id/R.4dc47fb9440d911457dc3fc2cf9f1526?rik=bIpjZVT9yra35g&riu=http%3a%2f%2fassets.inarkansas.com%2f87827%2fgrocery-delivery.jpg&ehk=ui1fj6%2bfwesNyhMZwN6TVEKYu9goK%2btX2xE2vTVKc8U%3d&risl=&pid=ImgRaw&r=0",
    },
    {
      title: "Companionship & Elder Support",
      shortDesc: "Friendly caregivers who spend quality time with elders.",
      longDesc:
        "We provide warm companionship through talking, reading, walking assistance, emotional support, and making seniors feel cared for.",
      img: "https://1heartcares.com/wp-content/uploads/2017/09/Companionship-400x266.jpg",
    },
    {
      title: "Tech Support for Elders",
      shortDesc: "Help with video calls, phone setup, apps & more.",
      longDesc:
        "We assist elders with mobile setup, WhatsApp, video calls, UPI, online apps, troubleshooting and basic smartphone training.",
      img: "https://www.assistinghands-il-wi.com/wp-content/uploads/2022/08/Help-seniors-learn-technology.png",
    },
    {
      title: "Bill Payments Assistance",
      shortDesc: "Electricity, water, banking & recharges handled.",
      longDesc:
        "We help elders pay electricity bills, water bills, phone recharges, online banking and more — safely & on time.",
      img: "https://arrfinancials.com/wp-content/uploads/2024/03/Bill-payment-assistance.jpg",
    },
    {
      title: "Home Support Services",
      shortDesc: "Cleaning, organizing & maintaining safe home spaces.",
      longDesc:
        "Our helpers assist with basic cleaning, room organizing, laundry support and creating elder–friendly home environments.",
      img: "https://www.chcf.org/wp-content/uploads/2023/05/In-home-help_topper.jpg",
    },
  ];

  return (
    <div className="home-page">

      {/* HERO SECTION */}
      <section className="hero-section d-flex flex-column justify-content-center align-items-center text-center text-white" id="frontBg">
        <div className="hero-content">
          <h1 className="display-4 fw-bold">Welcome to JoyCare 💙</h1>
          <p className="lead mt-3 mb-4">
            Caring for elders, lending a hand, and spreading smiles — because compassion deserves technology too.
          </p>

          <button
            className="btn btn-light btn-lg rounded-pill fw-semibold px-4 py-2"
            onClick={scrollToServices}
          >
            Explore Our Services
          </button>
        </div>

        <div className="hero-boxbg"></div>
      </section>

      {/* SERVICES SECTION */}
      <section ref={servicesRef} className="services-section py-5">
        <div className="container text-center">
          <h2 className="fw-bold mb-5">Our Key Services</h2>

          <div className="row g-4">
            {services.map((s, idx) => (
              <div key={idx} className="col-md-4">
                <div className="service-card h-100 shadow-sm text-center">
                  <img src={s.img} alt={s.title} className="service-img" />

                  <div className="p-4">
                    <h5 className="fw-bold">{s.title}</h5>

                    <p className="text-muted small">
                      {expandedServiceIndex === idx ? s.longDesc : s.shortDesc}
                    </p>

                    {/* READ MORE / SHOW LESS */}
                    <button
                      className="btn btn-link p-0"
                      onClick={() => toggleReadMore(idx)}
                    >
                      {expandedServiceIndex === idx ? "Show Less ▲" : "Read More ▼"}
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* STORIES SECTION */}
      <section className="stories-section py-5">
        <div className="container">
          <h2 className="text-center fw-bold mb-5 text-primary">Stories of Care 💫</h2>

          <div className="row g-4">
            {stories.map((story) => (
              <div key={story.id} className="col-md-4">
                <div className="story-card p-4 shadow-sm text-center bg-white h-100">
                  <img
                    src={story.img}
                    alt={story.name}
                    className="rounded-circle mx-auto mb-3"
                    style={{
                      width: "100px",
                      height: "100px",
                      objectFit: "cover",
                    }}
                  />
                  <h6 className="fw-bold">{story.name}</h6>
                  <small className="text-muted">{story.role}</small>
                  <p className="mt-3 text-secondary" style={{ fontSize: "0.95rem" }}>
                    “{story.feedback}”
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="why-choose-us py-5">
        <div className="container text-center">
          <h2 className="fw-bold text-primary mb-3">
            Why Choose <span className="text-dark">JoyCare?</span>
          </h2>

          <p className="text-muted mb-5" style={{ maxWidth: "600px", margin: "0 auto" }}>
            We combine compassion, technology, and trust to support elders and families with reliable care.
          </p>

          <div className="row g-4">

            <div className="col-md-3">
              <div className="choose-card p-4 rounded shadow-sm h-100">
                <i className="bi bi-heart-fill text-primary fs-1 mb-3"></i>
                <h5 className="fw-bold">Compassionate Team</h5>
                <p className="text-muted small">Our helpers treat elders with love, patience and dignity.</p>
              </div>
            </div>

            <div className="col-md-3">
              <div className="choose-card p-4 rounded shadow-sm h-100">
                <i className="bi bi-shield-check text-primary fs-1 mb-3"></i>
                <h5 className="fw-bold">Verified Helpers</h5>
                <p className="text-muted small">Every staff member is background-checked and trained.</p>
              </div>
            </div>

            <div className="col-md-3">
              <div className="choose-card p-4 rounded shadow-sm h-100">
                <i className="bi bi-lightning-charge-fill text-primary fs-1 mb-3"></i>
                <h5 className="fw-bold">Fast & Reliable</h5>
                <p className="text-muted small">From hospital visits to groceries, we reach you quickly.</p>
              </div>
            </div>

            <div className="col-md-3">
              <div className="choose-card p-4 rounded shadow-sm h-100">
                <i className="bi bi-phone-vibrate text-primary fs-1 mb-3"></i>
                <h5 className="fw-bold">24/7 Support</h5>
                <p className="text-muted small">A dedicated team available anytime — day or night.</p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* CTA SECTION */}
      <section className="cta-section text-center text-white py-5">
        <h2 className="fw-bold mb-3">
          Ready to bring care closer to your loved ones?
        </h2>

        <button
          className="btn btn-light px-4 py-2 fw-semibold rounded-pill"
          onClick={() => navigate("/register")}
        >
          Join JoyCare Today
        </button>
      </section>
    </div>
  );
}
