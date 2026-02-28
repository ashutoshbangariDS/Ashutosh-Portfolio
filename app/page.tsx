export default function Home() {

const certifications = [
  {
    title: "GE Aerospace Supply Chain",
    issuer: "GE Aerospace (Forage)",
    link: "https://www.theforage.com/completion-certificates/ay2tsYxaTif7Nt6z7/4qcQCi3L6k9wZ6CxP_ay2tsYxaTif7Nt6z7_W7CDeTD86kAAPDYES_1769889668763_completion_certificate.pdf",
  },
  {
    title: "TATA Data Visualization Job Simulation",
    issuer: "TATA Group (Forage)",
    link: "https://forage-uploads-prod.s3.amazonaws.com/completion-certificates/ifobHAoMjQs9s6bKS/MyXvBcppsW2FkNYCX_ifobHAoMjQs9s6bKS_W7CDeTD86kAAPDYES_1743768550177_completion_certificate.pdf",
  },
  {
    title: "BCG Strategy Consulting Simulation",
    issuer: "Boston Consulting Group (Forage)",
    link: "https://forage-uploads-prod.s3.amazonaws.com/completion-certificates/BCG%20/4Rfzeut8gXmNwfxXv_BCG%20_W7CDeTD86kAAPDYES_1721891147115_completion_certificate.pdf",
  },
  {
    title: "JPMorgan Chase Excel Skills Job Simulation",
    issuer: "JPMorgan Chase & Co. (Forage)",
    link: "https://forage-uploads-prod.s3.amazonaws.com/completion-certificates/JPMorgan%20Chase%20Corporate/XiuvjcwqWRqH9oy38_JPMorgan%20Chase%20&%20Co._W7CDeTD86kAAPDYES_1721889420126_completion_certificate.pdf",
  },
  {
    title: "Power BI Analyst Certification",
    issuer: "Skillsoft",
    link: "https://skillsoft.digitalbadges.skillsoft.com/89296d49-a799-4fee-8400-000602e17a85#acc.OWzB7R1H",
  },
];

  return (
    <main className="min-h-screen bg-zinc-950 text-zinc-100 px-6 py-20">

      <section className="max-w-5xl mx-auto text-center">

        <p className="text-sm tracking-widest uppercase text-zinc-400">
          SUPPLY CHAIN • DATA ANALYTICS • AUTOMATION
        </p>

        <h1 className="mt-6 text-5xl font-bold md:text-6xl">
          Hi, I'm{" "}
          <span className="bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
            Ashutosh Bangari
          </span>
        </h1>

        <p className="mt-8 text-zinc-400 max-w-2xl mx-auto">
          Supply Chain Analyst combining operational planning experience
          with data analytics to improve availability, cost, and performance. As a Masters in Data Analytics looking for a role as an Analyst or Engineer to optimize models.
          Skilled in Power BI, SQL, Excel automation, and forecasting models.
        </p>

        <div className="mt-10 flex justify-center gap-4">
          <a
            href="#projects"
            className="rounded-xl bg-gradient-to-r from-blue-500 to-purple-600 px-6 py-3 font-medium text-white transition hover:scale-105"
          >
            View Projects
          </a>

          <a
            href="#contact"
            className="rounded-xl border border-zinc-700 px-6 py-3 font-medium text-zinc-300 transition hover:bg-zinc-800"
          >
            Contact Me
          </a>
        </div>

      </section>
      <section id="projects" className="mt-32 max-w-5xl mx-auto">

  <h2 className="text-3xl font-bold text-center mb-12">
    Projects
  </h2>

  <div className="grid md:grid-cols-3 gap-6">
    <div className="bg-zinc-900 p-6 rounded-2xl border border-zinc-800 hover:border-blue-500/40 transition">
  <h3 className="text-xl font-semibold mb-3">
    Fake Review Detection (NLP)
  </h3>

  <p className="text-zinc-400 text-sm mb-4">
    Built GRU and DistilBERT+GRU models to classify Fake vs Genuine reviews. Best model achieved <b>86% test accuracy</b> with confusion matrix + training/validation analysis.
  </p>

  <a
    href="https://github.com/ashutoshbangariDS/Fake_ReviewsDetection"
    target="_blank"
    rel="noreferrer"
    className="text-blue-400 text-sm hover:underline"
  >
    View on GitHub →
  </a>
</div>

  <div className="bg-zinc-900 p-6 rounded-2xl border border-zinc-800 hover:border-blue-500/40 transition">

  <h3 className="text-xl font-semibold mb-3">
    Ecommerce Sales Dashboard
  </h3>

  <p className="text-zinc-400 text-sm mb-4">
    Power BI dashboard analysing sales KPIs, trends, and performance metrics.
  </p>

  <a
    href="https://github.com/ashutoshbangariDS/FutureIntern_DS_01"
    target="_blank"
    className="text-blue-400 text-sm hover:underline"
  >
    View on GitHub →
  </a>

</div>

<div className="bg-zinc-900 p-6 rounded-2xl border border-zinc-800 hover:border-blue-500/40 transition">

  <h3 className="text-xl font-semibold mb-3">
    Marketing Analysis Dashboard
  </h3>

  <p className="text-zinc-400 text-sm mb-4">
    Power BI dashboard analysing sales KPIs, trends, and performance metrics.
  </p>

  <a
    href="https://github.com/ashutoshbangariDS/Future_Intern_DS_02"
    target="_blank"
    className="text-blue-400 text-sm hover:underline"
  >
    View on GitHub →
  </a>

</div>

<div className="bg-zinc-900 p-6 rounded-2xl border border-zinc-800 hover:border-blue-500/40 transition">

  <h3 className="text-xl font-semibold mb-3">
    Sentiment Analysis
  </h3>

  <p className="text-zinc-400 text-sm mb-4">
    Power BI dashboard analysing sales KPIs, trends, and performance metrics.
  </p>

  <a
    href="https://github.com/ashutoshbangariDS/Future_Intern_DS_03"
    target="_blank"
    className="text-blue-400 text-sm hover:underline"
  >
    View on GitHub →
  </a>

</div>

  </div>

</section>
<section className="mt-32 max-w-5xl mx-auto text-center">

  <h2 className="text-3xl font-bold mb-12">
    Skills & Tools
  </h2>

  <div className="flex flex-wrap justify-center gap-4">

    {[
      "Power BI",
      "SQL",
      "Excel Automation",
      "Python",
      "SAP / ERP",
      "Forecasting",
      "KPI Dashboards",
      "Supply Chain Analytics"
    ].map((skill) => (
      <span
        key={skill}
        className="bg-zinc-900 border border-zinc-800 px-4 py-2 rounded-full text-sm hover:border-purple-500/40 transition"
      >
        {skill}
      </span>
    ))}

  </div>

<section className="mt-32 w-full max-w-screen-2xl mx-auto px-6 text-center">
  <h2 className="text-3xl font-bold mb-12">Certifications</h2>


  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 place-items-center">
    {certifications.map((c) => (
      <a
        key={c.title}
        href={c.link}
        target="_blank"
        rel="noreferrer"
          className="w-full max-w-[450px] bg-zinc-900 p-10 rounded-2xl border border-zinc-800
           min-h-[240px] flex flex-col justify-between
           hover:-translate-y-2
           hover:border-blue-500/40 
           hover:shadow-[0_0_25px_rgba(59,130,246,0.15)]
           transition duration-300"
      >
        <div>
          <h3 className="text-lg font-semibold leading-snug break-words">
            {c.title}
          </h3>
          <p className="text-zinc-400 text-sm mt-2">{c.issuer}</p>
        </div>

        <p className="text-blue-400 text-sm mt-6">View Credential →</p>
      </a>
    ))}
  </div>
</section>

</section>
<section id="contact" className="mt-32 max-w-5xl mx-auto text-center">
  <h2 className="text-3xl font-bold mb-6">Contact</h2>

  <p className="text-zinc-400 max-w-2xl mx-auto">
    I’m open to Supply Chain Analyst, Data Analyst, and hybrid roles. Feel free to reach out.
  </p>

  <div className="mt-10 flex flex-wrap justify-center gap-4">
    <a
      href="mailto:ashutoshbangari1@gmail.com"
      className="rounded-xl bg-gradient-to-r from-blue-500 to-purple-600 px-6 py-3 font-medium text-white transition hover:scale-105"
    >
      Email Me
    </a>

    <a
      href="https://linkedin.com/in/ashutosh-bangari-152761197"
      target="_blank"
      className="rounded-xl border border-zinc-700 px-6 py-3 font-medium text-zinc-300 transition hover:bg-zinc-800"
      rel="noreferrer"
    >
      LinkedIn
    </a>

    <a
      href="https://github.com/ashutoshbangariDS"
      target="_blank"
      className="rounded-xl border border-zinc-700 px-6 py-3 font-medium text-zinc-300 transition hover:bg-zinc-800"
      rel="noreferrer"
    >
      GitHub
    </a>
  </div>
</section>

<footer className="mt-32 py-10 text-center text-sm text-zinc-500">
  © {new Date().getFullYear()} Ashutosh Bangari. All rights reserved.
</footer>

    </main>
  );
}