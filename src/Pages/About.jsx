

const AboutCast = () => {
  return (
    <section className="relative w-full min-h-screen  overflow-hidden">
      {/* Main Container */}
      <div className="max-w-7xl mx-auto px-6 md:px-14 py-24 grid grid-cols-12 gap-10 items-center">

        {/* LEFT CONTENT */}
        <div className="col-span-5 space-y-10">
          <p className="text-sm text-black max-w-xs leading-relaxed">
            Our family’s dedication to this noble material reflects a deep
            respect for its history and potential. Lorem ipsum dolor sit amet consectetur adipisicing elit. Distinctio in veniam, nobis non quis aliquam ullam rem. Ducimus, minus aut. Perspiciatis maiores, voluptas libero adipisci reprehenderit voluptates tempore ratione quibusdam doloremque consectetur quos, obcaecati maxime debitis nisi similique illum nulla temporibus odio. Eveniet commodi recusandae nobis voluptatem temporibus atque dignissimos dicta, consequatur, 
          </p>

          <h2 className="text-7xl md:text-8xl tracking-wide leading-none">
            ABOUT
            <br />
            <span className="inline-flex items-center text-black mt-6">
              <span className="w-16 h-[1px] mr-6" />
              CAST
            </span>
          </h2>
        </div>

        {/* RIGHT IMAGE PANELS */}
        <div className="col-span-7 relative h-[520px] grid grid-cols-3 gap-6">

          {/* Panel 1 */}
          <div className="relative overflow-hidden bg-neutral-800">
            <img
              src="https://images.unsplash.com/photo-1768797767742-353a378404b8?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHwyfHx8ZW58MHx8fHx8"
              alt="Cast texture"
              className="absolute inset-0 w-full h-full object-cover opacity-85"
            />
          </div>

          {/* Panel 2 */}
          <div className="relative overflow-hidden bg-neutral-800">
            <img
              src="https://images.unsplash.com/photo-1767398903318-c34c7fef7d25?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHw1fHx8ZW58MHx8fHx8"
              alt="Metal curve"
              className="absolute inset-0 w-full h-full object-cover opacity-90"
            />
          </div>

          {/* Panel 3 */}
          <div className="relative overflow-hidden bg-neutral-800">
            <img
              src="https://images.unsplash.com/photo-1765044940558-87d7711a321c?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHw2MHx8fGVufDB8fHx8fA%3D%3D"
              alt="Cast detail"
              className="absolute inset-0 w-full h-full object-cover opacity-85"
            />
          </div>

          {/* Bottom Right Caption (Moved Down) */}
          <p className="absolute bottom-[-84px] right-0 text-sm text-black max-w-xs leading-relaxed">
            For four generations, we’ve been crafting the legacy of metal,
            transforming it from a raw material into timeless art.
          </p>
        </div>
      </div>

      {/* Subtle Vignette */}
      {/* <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-black via-transparent to-black opacity-70" /> */}

      <section>
        <div className="max-w-7xl mx-auto  h-[520px] px-6 py-24 grid grid-cols-12 gap-10 items-center">
          
        </div>
      </section>
    </section>
  );
};

export default AboutCast;
