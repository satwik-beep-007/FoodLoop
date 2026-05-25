export default function EatHealthy() {
  return (
    <section className="relative bg-gray-900 overflow-hidden">
      <img
        src="https://images.pexels.com/photos/616354/pexels-photo-616354.jpeg?auto=compress&cs=tinysrgb&w=1400"
        alt="Fresh premium chicken"
        className="absolute inset-0 w-full h-full object-cover object-center"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-gray-950/95 via-gray-900/80 to-gray-900/30" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center min-h-[340px] sm:min-h-[380px] py-12">
        <div className="max-w-lg text-center sm:text-left">
          <p className="text-amber-400 text-xs font-semibold tracking-widest uppercase mb-3">
            Save Up 20% Off
          </p>
          <h2 className="font-playfair text-3xl sm:text-4xl md:text-5xl font-bold text-white leading-tight mb-4">
            Eat Fresh<br />
            <span className="italic text-amber-400">&amp; Stay Strong</span>
          </h2>
          <p className="text-gray-300 text-sm mb-2">
            Get a free gift with every order above ₹599
          </p>
          <p className="text-gray-400 text-xs mb-8">
            Thousands of families trust our farm-fresh chicken cuts every day.
          </p>
          <button className="bg-emerald-700 text-white font-semibold px-8 py-3 rounded-full hover:bg-emerald-500 transition-all duration-300 shadow-lg hover:shadow-red-500/30 transform hover:-translate-y-0.5 text-sm">
            Shop Now
          </button>
        </div>
      </div>
    </section>
  );
}
