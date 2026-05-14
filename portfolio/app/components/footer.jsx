export default function Footer() {
  return (
    <footer className="bg-[#02071B] text-white px-12 py-16 flex flex-wrap justify-between gap-10">
      
      {/* LEFT SECTION */}
      <div className="max-w-[300px]">
        <img
          src="https://imgs.search.brave.com/eKSBdEx4h-mpwXF4rSu9V8eNZnhhGyd0OMDZ55lBcho/rs:fit:0:180:1:0/g:ce/aHR0cHM6Ly9ldm90/aW5nLmtmaW50ZWNo/LmNvbS9pbWFnZXMv/a2ZpbnRlY2hfbG9n/by5zdmc"
          alt="logo"
          className="w-[180px] mb-8"
        />

        <p className="text-gray-400 leading-8 text-[15px]">
         KFintech serves the mission-critical needs of asset managers with clients spanning mutual funds, AIFs (alternative investments), pension, wealth managers and corporates in India and abroad. The company provides SaaS based end-to-end transaction management, channel management, compliance solutions, data analytics and various other digital services to asset managers across segments, as well as outsourcing services for global players.
        </p>
      </div>

      {/* COLUMN 1 */}
      <FooterSection
        
        title="ABOUT US"
        items={[
          "About KFintech",
          "Careers",
          "Contact Us",
        ]}
      />

      {/* COLUMN 2 */}
      <FooterSection
        title="MUTUAL FUND SOLUTIONS"
        items={[
          "Distributor Solutions",
          "Channel Partner Solutions",
          "Mutual Fund Investor Solutions",
          "Korp Connect",
          "RIA Solutions",
          "AMC Solutions",
        ]}
      />

      {/* COLUMN 3 */}
      <FooterSection
        title="CORPORATE REGISTRY"
        items={[
          "Karisma",
          "Evoting",
          "Fintrak",
          "Kprism",
          "Kreation",
        ]}
      />

      {/* COLUMN 4 */}
      <FooterSection
        title="OTHER SOLUTIONS"
        items={[
          "GFS",
          "PWM",
          "PMS",
          "AIF",
        ]}
      />
      <FooterSection
        title="MUTUAL FUND SOLUTIONS"
        items={[
            "Distributor Solutions",
            "Channel Partner Solutions",
            "Mutual Fund Investor Solutions",
            "Korp Connect",
            "RIA Solutions",
            "AMC Solutions",
        ]}
      />

    </footer>
    
  );
}

/* ---------------- REUSABLE COMPONENT ---------------- */

function FooterSection(props) {
  return (
    <div>
      <h2 className="text-[grey] text-[20px] font-semibold mb-5">
        {props.title}
      </h2>

      <div className="space-y-2 ">
        {props.items.map((item, index) => (
          <p
            key={index}
            className="text-gray-400 leading-8 text-[15px] cursor-pointer hover:text-white transition"
          >
            {item}
          </p>
        ))}
      </div>
    </div>
  );
}