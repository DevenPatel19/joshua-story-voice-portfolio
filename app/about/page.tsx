import SiteLayout from "@/components/SiteLayout";

export default function AboutPage() {
  return (
    <SiteLayout>
      <section className="content-panel service-highlights">
        <h1>Service Highlights</h1>

        <p className="service-quote">
          &quot;Vibrant, Energetic, and Flexible with an articulate voice.
          He breathes life into the written word and is a talented
          character driven voice actor with explosive energy.&quot;
        </p>

        <div className="content-divider" />

        <section className="service-category">
          <h2>Ages</h2>
          <p>Middle Age, Young Adult, Teen, Child</p>
        </section>

        <section className="service-category">
          <h2>Accents</h2>
          <p>
            Australian, British, Canadian (Canadian Standard English),
            England - London (Cockney, Estuary, East End), Irish (Dublin,
            Northern), Maori, New Zealand, North American, Russian,
            Scottish (Standard Scottish English), US General American
            (GenAm), US New York (New Jersey, Bronx, Brooklyn), US South
            (Deep South, Dixie, Delta).
          </p>
        </section>

        <section className="service-category">
          <h2>Languages</h2>
          <p>English (North American), English</p>
        </section>

        <section className="service-category">
          <h2>Industry Niches</h2>
          <p>
            Audiobooks, Cartoons, Commercial, Educational, Internet
            Videos, Promos, Radio Adverts, Video Games
          </p>
        </section>

        <div className="content-divider" />

        <div className="about-assets">
          <a
            href="/documents/resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="about-asset-link"
          >
            <span className="asset-icon">📄</span>
            <span>Resume</span>
          </a>

          <a
            href="/images/headshot.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="about-asset-link"
          >
            <span className="asset-icon">📷</span>
            <span>Headshot</span>
          </a>
        </div>
      </section>
    </SiteLayout>
  );
}