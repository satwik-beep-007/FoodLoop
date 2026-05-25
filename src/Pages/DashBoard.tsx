import Header from '../components/Header';
import Hero from '../components/Hero';
import FreeShipping from '../components/FreeShipping';
import Testimonials from '../components/Testimonials';
import Footer from '../components/Footer';

function Dashboard() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main>
        <Hero />
        <FreeShipping />
        <Testimonials />
      </main>
      <Footer />
    </div>
  );
}

export default Dashboard;
