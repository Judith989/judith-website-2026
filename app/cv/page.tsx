import type { Metadata } from "next";
import { Download, ExternalLink } from "lucide-react";
import { PageHero } from "../site-chrome";
import { sitePath } from "../site-paths";

export const metadata: Metadata = { title: "Curriculum Vitae | Judith Njoku-Vowels, PhD" };

const education = [
  ["August 22, 2025", "PhD, IT Convergence Engineering", "Kumoh National Institute of Technology"],
  ["August 20, 2021", "MSc, Electronics Engineering", "Kumoh National Institute of Technology"],
  ["Dec 12, 2014", "BEng, Petroleum Engineering", "Federal University of Technology, Owerri"],
];

const appointments = [
  ["Aug 2025 to Present", "Distinguished Postdoctoral Fellow", "Secure Sensing and Learning Research Lab and Center for Rural Community Resilience and Innovation", "University of Wyoming"],
  ["Jan to Feb 2024", "Visiting Research Scholar", "Climate Smart Decision Support Systems Laboratory", "Michigan State University"],
  ["Aug 2022 to Jul 2024", "Research Specialist and Supervisor", "Climate Smart Decision Support Systems Laboratory (CLIMDES), AI-enabled sensing, digital agriculture, explainable machine learning, and international workforce development", "Kyungpook National University, Daegu, South Korea and Michigan State University, East Lansing, Michigan"],
  ["Sep 2022 to Aug 2025", "Graduate Research Assistant", "Networked Systems Laboratory", "Kumoh National Institute of Technology"],
  ["Jan to Aug 2022", "Post-Masters Researcher", "ICT Convergence Research Center", "Kumoh National Institute of Technology"],
  ["Sep 2019 to Aug 2021", "Graduate Research and Teaching Assistant", "Future Communications Systems Laboratory", "Kumoh National Institute of Technology"],
  ["Apr 2017 to Jul 2019", "Customer Experience Management Personnel and IT Buddy", "Customer experience, branch technology support, and ATM operations", "Sterling Bank PLC, Lagos, Nigeria"],
  ["Nov 2015 to Oct 2016", "National Youth Service Corps Intern", "Energy-sector administration and public service", "Ministry of Energy, Alausa, Ikeja, Lagos, Nigeria"],
];

const conferenceReview = ["IEEE/CVF Conference on Computer Vision and Pattern Recognition (CVPR)", "IEEE/CVF Winter Conference on Applications of Computer Vision (WACV)", "International Conference on Machine Learning (ICML)", "Conference on Neural Information Processing Systems (NeurIPS)", "AAAI Conference on Artificial Intelligence (AAAI)", "International Conference on Computer Vision and Image Processing (CVIP)", "IEEE Wireless Communications and Networking Conference (WCNC)"];

const journalReview = ["IEEE Transactions on Industrial Informatics", "IEEE Internet of Things Journal", "IEEE Access", "IEEE Communications Letters", "IET Communications", "Engineering Applications of Artificial Intelligence", "Journal of Retailing and Consumer Services", "Electronics (MDPI)", "Sensors (MDPI)", "Algorithms (MDPI)", "Cogent Arts & Humanities"];

export default function CvPage() {
  return (
    <main>
      <PageHero title="Curriculum vitae" />
      <section className="page-section cv-actions">
        <a className="button button-primary" href={sitePath("/Judith_Njoku_Academic_CV.pdf")} download><Download size={17} /> Download academic CV</a>
        <a className="button button-secondary" href="https://scholar.google.com/citations?user=Ag2gYzIAAAAJ" target="_blank" rel="noreferrer">Google Scholar <ExternalLink size={16} /></a>
      </section>
      <section className="page-section cv-layout">
        <div className="cv-main">
          <div className="cv-block"><p className="kicker">Appointments</p>{appointments.map(([date, role, lab, institution]) => <article key={role}><span>{date}</span><div><h2>{role}</h2><p><strong>{lab}</strong><br />{institution}</p></div></article>)}</div>
          <div className="cv-block"><p className="kicker">Education</p>{education.map(([date, degree, institution]) => <article key={degree}><span>{date}</span><div><h2>{degree}</h2><p>{institution}</p></div></article>)}</div>
          <div className="cv-block"><p className="kicker">Teaching and mentorship</p>
            <article><span>2026 to Present</span><div><h2>Research mentor</h2><p>Mentoring six interdisciplinary teams across graduate, undergraduate, and high-school levels at the University of Wyoming.</p></div></article>
              <article><span>Mar to May 2026</span><div><h2>Project research mentor, <em>Machine Learning</em> (COSC 4555/5555)</h2><p>Guided student projects in model implementation, evaluation, and interpretation at the University of Wyoming.</p></div></article>
              <article><span>2019 to 2025</span><div><h2>Teaching and course materials</h2><p>Supported <em>Introduction to Probability</em> and <em>Real-Time Systems</em> instruction; developed hardware-in-the-loop simulation materials with MATLAB and graduate research-writing guidance.</p></div></article>
            <article><span>Teaching areas</span><div><h2>Systems engineering and AI</h2><p>Prepared to teach data analytics, simulation, cyber-physical systems, digital twins, and explainable AI for safety-critical systems.</p></div></article>
            <article><span>2022 to 2024</span><div><h2>International internship supervisor</h2><p>Recruited and supervised two research cohorts of more than 15 students through projects, feedback, and publication development with Kyungpook National University and Michigan State University.</p></div></article>
          </div>
          <div className="cv-block"><p className="kicker">Selected research leadership</p>
            <article><span>2023 to 2024</span><div><h2>Automotive retail predictive analytics</h2><p>Research team lead on a $100,000 industry-supported project with Metamonkey AI and Kumoh National Institute of Technology.</p></div></article>
            <article><span>2022 to 2024</span><div><h2>Battery digital twins</h2><p>Research team lead on a $50,000 institutional ICT project integrating battery management with digital-twin research.</p></div></article>
          </div>
        </div>
        <aside className="cv-sidebar">
          <div><strong>1,550+</strong><span>citations</span></div><div><strong>15</strong><span>h-index</span></div><div><strong>22</strong><span>i10-index</span></div><div><strong>$150K</strong><span>projects led</span></div>
          <h3>Research areas</h3><p>Digital twins, trustworthy AI, computer vision, cyber-physical systems, simulation, and intelligent infrastructure.</p>
          <h3>Professional community</h3><p>IEEE Member, WomenTech Network Global Ambassador, Women in Machine Learning member and mentor, Toastmasters International Level 4, National Postdoctoral Association member and volunteer Content Developer, and mentor with Femme Alliance Network and the <a href="https://globalmentorship.org/be-a-mentor/" target="_blank" rel="noreferrer">Global Mentorship Initiative</a>.</p>
        </aside>
      </section>
      <section className="page-section professional-service">
        <div className="gallery-lead"><h2>Leadership and professional service</h2></div>
        <div className="service-grid">
          <article>
            <h3>Technical program committees</h3>
            <div className="service-entry"><span>2024</span><p><strong>TPC Member, Track 4: Emerging Technologies</strong><br />IEEE WCNC 2025, Milan, Italy</p></div>
            <div className="service-entry"><span>2023</span><p><strong>TPC Member, Track 4: Emerging Technologies</strong><br />IEEE WCNC 2024, Dubai, UAE</p></div>
          </article>
          <article><h3>Conference peer review</h3><ul>{conferenceReview.map((venue) => <li key={venue}>{venue}</li>)}</ul></article>
          <article><h3>Journal peer review</h3><ul>{journalReview.map((journal) => <li key={journal}>{journal}</li>)}</ul></article>
          <article>
            <h3>Memberships and community leadership</h3>
            <div className="service-entry"><span>2019 to Present</span><p><strong>IEEE Member</strong></p></div>
            <div className="service-entry"><span>May 2020</span><p><strong>Joined WomenTech Network</strong></p></div>
            <div className="service-entry"><span>Jun 2020 to Present</span><p><strong>WomenTech Network Global Ambassador</strong></p></div>
            <div className="service-entry"><span>Sep 2024 to Present</span><p><strong>Women in Machine Learning</strong><br />Member since September 10; mentorship-program mentor since October 1, 2024</p></div>
            <div className="service-entry"><span>Jul 2020 to Present</span><p><strong>Toastmasters International</strong><br />Level 4 in communication and leadership</p></div>
            <div className="service-entry"><span>May 2026 to Present</span><p><strong>Global Mentorship Initiative</strong><br />Mentor since May 28, 2026</p></div>
            <div className="service-entry"><span>Jun 2026 to Present</span><p><strong>Femme Alliance Network</strong><br />Mentor since June 8, 2026</p></div>
            <div className="service-entry"><span>Mar 20, 2026 to Present</span><p><strong>National Postdoctoral Association (NPA)</strong><br />Member</p></div>
            <div className="service-entry"><span>Volunteer</span><p><strong>NPA Content Developer</strong></p></div>
          </article>
        </div>
      </section>
    </main>
  );
}
