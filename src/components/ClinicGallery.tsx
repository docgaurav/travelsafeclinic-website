import { MapPin } from "lucide-react";

const PHOTOS = [
  {
    src: "/images/clinic/clinic-front.webp",
    alt: "Street frontage of Charak Clinic with the TravelSafe Clinic signboard",
    caption: "Clinic frontage with TravelSafe Clinic signage in Phase 3B2, Mohali",
    className: "md:col-span-2",
    imgClass: "object-top",
  },
  {
    src: "/images/clinic/vaccine-fridge.webp",
    alt: "Ice-lined vaccine refrigerator with digital temperature display",
    caption: "Dedicated WHO-standard vaccine refrigerator with 50-hour power holdover",
    className: "md:row-span-2",
    imgClass: "object-center",
  },
  {
    src: "/images/clinic/waiting-area.webp",
    alt: "Waiting area at Charak Clinics with glass wall listing services",
    caption: "Clean, comfortable waiting area at Charak Clinics",
    className: "",
    imgClass: "object-center",
  },
  {
    src: "/images/clinic/play-corner.webp",
    alt: "Toys and soft toys in the children's play corner",
    caption: "Welcoming family environment for all ages",
    className: "",
    imgClass: "object-center",
  },
  {
    src: "/images/clinic/credentials-wall.webp",
    alt: "Framed IMA, IAP, AAP and PGIMER vaccinology certificates on the clinic wall",
    caption: "Physician credentials: ISTM CTH®, IAP, IMA, and PGIMER vaccinology",
    className: "md:col-span-2",
    imgClass: "object-center",
  },
];

export function ClinicGallery() {
  return (
    <section id="clinic" className="py-20 md:py-28 bg-[#faf6ee] relative border-t border-amber-200/50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        
        <div className="text-center max-w-2xl mx-auto space-y-2 mb-12">
          <span className="text-xs font-bold tracking-widest text-teal-800 uppercase">Inside the Clinic</span>
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight">
            See Where Your Care Happens
          </h2>
          <p className="text-slate-600 text-base sm:text-lg">
            Take a look inside Charak Clinics in Mohali—from our monitored cold-chain vaccine storage to our consultation rooms and credentials.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 auto-rows-[240px]">
          {PHOTOS.map((p) => (
            <figure
              key={p.src}
              className={`group relative overflow-hidden rounded-xl border border-slate-200 bg-slate-100 ${p.className}`}
            >
              <img
                src={p.src}
                alt={p.alt}
                loading="lazy"
                className={`w-full h-full object-cover ${p.imgClass} transition-transform duration-700 group-hover:scale-105`}
              />
              <figcaption className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-slate-950/85 via-slate-950/50 to-transparent text-sm text-white font-medium">
                {p.caption}
              </figcaption>
            </figure>
          ))}
        </div>

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-5 gap-6 items-stretch">
          <div className="lg:col-span-2 rounded-xl border border-slate-200 bg-white p-6 sm:p-8 space-y-4 shadow-xs">
            <h3 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
              <MapPin className="w-6 h-6 text-teal-700" />
              <span>Location & Hours</span>
            </h3>
            <p className="text-base text-slate-700 leading-relaxed font-medium">
              Charak Clinics, SCF 30, Ground Floor, Phase 3B-2, Sector 60, SAS Nagar (Mohali), Punjab 160059
            </p>
            <div className="space-y-1.5 text-base text-slate-700 pt-3 border-t border-slate-200">
              <p className="font-bold text-slate-900">Clinic Timings:</p>
              <p className="font-medium text-slate-800">Monday to Saturday</p>
              <p className="text-sm sm:text-base text-slate-600">Morning: 10:30 AM – 2:00 PM</p>
              <p className="text-sm sm:text-base text-slate-600">Evening: 4:30 PM – 7:00 PM</p>
              <p className="text-sm text-amber-800 font-medium pt-1">Closed on Sundays</p>
            </div>
            <div className="pt-2">
              <a
                href="https://maps.app.goo.gl/F8z2APsEojAgYFCWA"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block px-5 py-2.5 rounded-lg bg-teal-700 hover:bg-teal-800 text-white font-semibold text-sm transition-colors shadow-xs"
              >
                Open in Google Maps
              </a>
            </div>
          </div>

          <div className="lg:col-span-3 rounded-2xl overflow-hidden border border-slate-200 min-h-[300px] shadow-xs">
            <iframe
              title="Map showing Charak Clinics in Phase 3B2, Mohali"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d13720.814733138055!2d76.70524665993644!3d30.712673833729596!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390fee84c64d125b%3A0x2035a6bf130edb86!2sCharak%20Clinics%20(Best%20Child%20Doctor%20Eye%20Doctor%2C%20Adult%20Vaccination%20Center)!5e0!3m2!1sen!2sin!4v1793194346268!5m2!1sen!2sin"
              className="w-full h-full min-h-[300px] border-0"
              allowFullScreen
              loading="lazy"
              referrerPolicy="strict-origin-when-cross-origin"
            />
          </div>
        </div>

      </div>
    </section>
  );
}
