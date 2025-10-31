import React, { useEffect, useState } from "react";
import { Loader2, MapPin } from "lucide-react";
import "./Dashboard.css";

export default function Dashboard() {
  const [district, setDistrict] = useState(null);
  const [loading, setLoading] = useState(true);
  const [metrics, setMetrics] = useState(null);
  const [language, setLanguage] = useState("en");

  // 🔤 English–Tamil dictionary
  const translations = {
    en: {
      title: "MGNREGA District Dashboard",
      detecting: "Detecting your district...",
      person_days: "Person Days Generated",
      workers_paid: "Workers Paid",
      avg_wage: "Avg Wage Paid",
      works_completed: "Works Completed",
      days: "days",
      people: "people",
      wage: "₹/day",
      projects: "projects",
      district_label: "District",
      nodata: "No data available",
    },
    ta: {
      title: "மகாத்மா காந்தி வேலை உறுதி மாவட்ட டாஷ்போர்டு",
      detecting: "உங்கள் மாவட்டத்தை கண்டறிகிறது...",
      person_days: "உருவாக்கப்பட்ட மனித-நாள்",
      workers_paid: "கூலி பெற்ற தொழிலாளர்கள்",
      avg_wage: "சராசரி ஊதியம்",
      works_completed: "முடிக்கப்பட்ட பணிகள்",
      days: "நாள்",
      people: "பேர்",
      wage: "₹/நாள்",
      projects: "திட்டங்கள்",
      district_label: "மாவட்டம்",
      nodata: "தகவல் இல்லை",
    },
  };

  // 🌐 Detect district
  useEffect(() => {
    async function detectDistrict() {
      try {
        if (!navigator.geolocation) throw new Error("Geolocation not supported");

        navigator.geolocation.getCurrentPosition(async (pos) => {
          const { latitude, longitude } = pos.coords;
          const res = await fetch(
            `https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}&zoom=10&addressdetails=1`
          );
          const data = await res.json();
          const districtName =
            data?.address?.county ||
            data?.address?.state_district ||
            "Unknown";
          setDistrict(districtName);

          // Dummy data
          const mgnregaData = {
            metric: {
              person_days: 845320,
              workers_paid: 12650,
              avg_wage: 285,
              works_completed: 312,
            },
          };
          setMetrics(mgnregaData.metric);
          setLoading(false);
        });
      } catch (err) {
        console.error(err);
        setLoading(false);
      }
    }
    detectDistrict();
  }, []);

  // 🌏 Language toggle function
  const toggleLang = () => {
    setLanguage((prev) => (prev === "en" ? "ta" : "en"));
  };

  const t = translations[language];

  // Card Components
  const Card = ({ children }) => <div className="card">{children}</div>;
  const CardContent = ({ children }) => <div>{children}</div>;

  const KPI = ({ title, value, unit }) => (
    <Card>
      <CardContent>
        <h3>{title}</h3>
        <p className="value">{value ?? "--"}</p>
        {unit && <p className="unit">{unit}</p>}
      </CardContent>
    </Card>
  );

  return (
    <div className="dashboard">
      {/* HEADER */}
      <header className="header">
        <div className="header-left">
          <img src="/logo1.png" alt="Logo" className="logo" />
          <h1>{t.title}</h1>
        </div>
        <button className="lang-toggle" onClick={toggleLang}>
          {language === "en" ? "தமிழ்" : "English"}
        </button>
      </header>

      {/* MAIN CONTENT */}
      <main className="main-content">
        {loading ? (
          <div className="loading">
            <Loader2 className="spin" />
            <span>{t.detecting}</span>
          </div>
        ) : (
          <>
            <div className="district">
              <MapPin className="text-red-500" />
              <span>
                {district} ({t.district_label})
              </span>
            </div>

            {metrics ? (
              <div className="grid">
                <KPI title={t.person_days} value={metrics.person_days} unit={t.days} />
                <KPI title={t.workers_paid} value={metrics.workers_paid} unit={t.people} />
                <KPI title={t.avg_wage} value={metrics.avg_wage} unit={t.wage} />
                <KPI title={t.works_completed} value={metrics.works_completed} unit={t.projects} />
              </div>
            ) : (
              <p className="no-data">{t.nodata}</p>
            )}
          </>
        )}
      </main>

      {/* FOOTER */}
      <footer className="footer">
        © 2025 Government of India | Ministry of Rural Development | MGNREGA
      </footer>
    </div>
  );
}










// import React, { useEffect, useState } from "react";
// import { Loader2, MapPin } from "lucide-react";
// import "./Dashboard.css";

// export default function Dashboard() {
//   const [district, setDistrict] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const [metrics, setMetrics] = useState(null);
//   const [language, setLanguage] = useState("en");

//   // 🔤 English–Tamil dictionary
//   const translations = {
//     en: {
//       title: "MGNREGA District Dashboard",
//       detecting: "Detecting your district...",
//       person_days: "Person Days Generated",
//       workers_paid: "Workers Paid",
//       avg_wage: "Avg Wage Paid",
//       works_completed: "Works Completed",
//       days: "days",
//       people: "people",
//       wage: "₹/day",
//       projects: "projects",
//     },
//     ta: {
//       title: "மகாத்மா காந்தி வேலை உறுதி மாவட்ட டாஷ்போர்டு",
//       detecting: "உங்கள் மாவட்டத்தை கண்டறிகிறது...",
//       person_days: "உருவாக்கப்பட்ட மனித-நாள்",
//       workers_paid: "கூலி பெற்ற தொழிலாளர்கள்",
//       avg_wage: "சராசரி ஊதியம்",
//       works_completed: "முடிக்கப்பட்ட பணிகள்",
//       days: "நாள்",
//       people: "பேர்",
//       wage: "₹/நாள்",
//       projects: "திட்டங்கள்",
//     },
//   };

//   // 📍 Detect district
//   useEffect(() => {
//     async function detectDistrict() {
//       try {
//         if (!navigator.geolocation) throw new Error("Geolocation not supported");

//         navigator.geolocation.getCurrentPosition(async (pos) => {
//           const { latitude, longitude } = pos.coords;
//           const res = await fetch(
//             `https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}&zoom=10&addressdetails=1`
//           );
//           const data = await res.json();
//           const districtName =
//             data?.address?.county ||
//             data?.address?.state_district ||
//             "Unknown";
//           setDistrict(districtName);

//           // 🔹 Dummy data
//           const mgnregaData = {
//             metric: {
//               person_days: 845320,
//               workers_paid: 12650,
//               avg_wage: 285,
//               works_completed: 312,
//             },
//           };
//           setMetrics(mgnregaData.metric);
//           setLoading(false);
//         });
//       } catch (err) {
//         console.error(err);
//         setLoading(false);
//       }
//     }
//     detectDistrict();
//   }, []);

//   // 💠 Small Card Components
//   const Card = ({ children }) => (
//     <div className="card">{children}</div>
//   );
//   const CardContent = ({ children }) => <div>{children}</div>;

//   const KPI = ({ title, value, unit }) => (
//     <Card>
//       <CardContent>
//         <h3>{title}</h3>
//         <p className="value">{value ?? "--"}</p>
//         {unit && <p className="unit">{unit}</p>}
//       </CardContent>
//     </Card>
//   );

//  return (
//   <div className="dashboard">
//     {/* 🔹 HEADER */}
//     <header className="header">
//       <div className="header-left">
//         <img src="/logo192.png" alt="Logo" className="logo" /> {/* you can use any image */}
//         <h1>MGNREGA District Dashboard</h1>
//       </div>
//       <button className="lang-toggle" onClick={toggleLang}>
//         {lang === "en" ? "தமிழ்" : "English"}
//       </button>
//     </header>

//     {/* 🔹 MAIN CONTENT */}
//     <main className="main-content">
//       {loading ? (
//         <div className="loading">
//           <Loader2 className="spin" />
//           <span>{lang === "en" ? "Detecting your district..." : "உங்கள் மாவட்டத்தை கண்டறிகிறது..."}</span>
//         </div>
//       ) : (
//         <>
//           <div className="district">
//             <MapPin className="text-red-500" />
//             <span>
//               {district} ({lang === "en" ? "District" : "மாவட்டம்"})
//             </span>
//           </div>

//           {metrics ? (
//             <div className="grid">
//               <KPI title={text.person_days} value={metrics.person_days} unit={text.unit_days} />
//               <KPI title={text.workers_paid} value={metrics.workers_paid} unit={text.unit_people} />
//               <KPI title={text.avg_wage} value={metrics.avg_wage} unit={text.unit_wage} />
//               <KPI title={text.works_completed} value={metrics.works_completed} unit={text.unit_projects} />
//             </div>
//           ) : (
//             <p className="no-data">{lang === "en" ? "No data available" : "தகவல் இல்லை"}</p>
//           )}
//         </>
//       )}
//     </main>

//     {/* 🔹 FOOTER */}
//     <footer className="footer">
//       © 2025 Government of India | Ministry of Rural Development | MGNREGA
//     </footer>
//   </div>
// );

// }




// /*  return (
//     <div className="dashboard">
//       <button
//         className="lang-toggle"
//         onClick={() => setLanguage(language === "en" ? "ta" : "en")}
//       >
//         {language === "en" ? "தமிழ்" : "English"}
//       </button>

//       <h1>{translations[language].title}</h1>

//       {loading ? (
//         <div className="loading">
//           <Loader2 className="spin" />
//           <span>{translations[language].detecting}</span>
//         </div>
//       ) : (
//         <>
//           <div className="district">
//             <MapPin className="pin" />
//             <span>{district}</span>
//           </div>

//           {metrics ? (
//             <div className="grid">
//               <KPI
//                 title={translations[language].person_days}
//                 value={metrics.person_days}
//                 unit={translations[language].days}
//               />
//               <KPI
//                 title={translations[language].workers_paid}
//                 value={metrics.workers_paid}
//                 unit={translations[language].people}
//               />
//               <KPI
//                 title={translations[language].avg_wage}
//                 value={metrics.avg_wage}
//                 unit={translations[language].wage}
//               />
//               <KPI
//                 title={translations[language].works_completed}
//                 value={metrics.works_completed}
//                 unit={translations[language].projects}
//               />
//             </div>
//           ) : (
//             <p>No data available for this district.</p>
//           )}
//         </>
//       )}
//     </div>
//   );*/