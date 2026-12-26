
'use client';

const ICCTVB2025 = () => {
  return (
    <div className="min-h-screen w-full bg-slate-100 p-4 md:p-10">

      <div className="max-w-7xl mx-auto space-y-10">

        {/* FIRST SECTION - LIVE VIDEO */}
        <section className="bg-white rounded-2xl shadow-xl overflow-hidden">

          <div className="bg-red-600 text-white p-6 text-center">
            <h2 className="text-3xl font-bold">
              ▶ YouTube Live 
            </h2>
            <p className="mt-2 text-red-100">
              Watch the Women's Basketball Tournament Live
            </p>
          </div>

          <div className="w-full aspect-video bg-black">
            <iframe
              className="w-full h-full"
              src="https://www.youtube.com/embed/Vu5AiHldFDc"
              title="ICCTVB 2025 YouTube Live"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
              referrerPolicy="strict-origin-when-cross-origin"
            ></iframe>
          </div>

        </section>

        {/* SECOND SECTION - AIU BROCHURE */}
        <section className="bg-white rounded-2xl shadow-xl overflow-hidden">

          <div className="bg-blue-700 text-white p-6 text-center">
            <h2 className="text-3xl font-bold">
              📘 AIU Brochure
            </h2>
            <p className="mt-2 text-blue-100">
              View the Official Tournament Brochure
            </p>
          </div>

          <a
            href="https://manage-api.sguk.ac.in/api/assets/6b1d410bc7b1dabd468c6234"
            target="_blank"
            rel="noopener noreferrer"
            className="block"
          >
            <img
              src="https://sgukopbucket.s3.ap-south-1.amazonaws.com/images/academic-brochure-image/2.jpeg"
              alt="AIU Brochure"
              className="w-full h-auto object-contain"
            />
          </a>

        </section>

      </div>
    </div>
  );
};

export default ICCTVB2025;
