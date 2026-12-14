
export default function Sidebar() {
  return (
    <aside className="sidebar">

      {/* Voice Services */}
      <section className="sidebar-panel">
        <h2>Voice Services</h2>

        <ul>
          <li>Animation &amp; Cartoons</li>
          <li>Audiobooks</li>
          <li>Commercial</li>
          <li>Educational</li>
          <li>Internet</li>
          <li>Promos</li>
          <li>Radio</li>
          <li>Video Games</li>
        </ul>
      </section>

      {/* Studio */}
      <section className="sidebar-panel">
        <h2>Studio</h2>

        <ul>
          <li>Zoom / Google / Discord</li>
          <li>Source Connect</li>
          <li>Recording Booth</li>
          <li>Audio-Technica AT2035 Mic</li>
          <li>MacBook Pro M2 / Reaper</li>
          <li>Focusrite Scarlett 4i4 Interface</li>
        </ul>
      </section>

      {/* Contact */}
      <section className="sidebar-panel contact-panel" id="contact">
        <h2>Contact Details</h2>

        <a href="mailto:JSWAYWARD@GMAIL.COM">
          JSWAYWARD@GMAIL.COM
        </a>
      </section>

    </aside>
  );
}
