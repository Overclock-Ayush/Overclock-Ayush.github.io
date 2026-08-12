import SectionHeading from '../components/SectionHeading.jsx';
import CertificationCard from '../components/CertificationCard.jsx';
import { certifications } from '../data/profile.js';

export default function Certifications() {
  return (
    <section id="certifications" className="section-shell py-24 sm:py-28">
      <SectionHeading eyebrow="// certifications" title="Certifications" />

      <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {certifications.map((cert, i) => (
          <CertificationCard key={cert.id} cert={cert} delay={(i % 3) * 0.08} />
        ))}
      </div>
    </section>
  );
}
