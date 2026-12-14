
import Image from "next/image";

const socialLinks = [
  {
    name: "Facebook",
    image: "/images/meta.svg",
    url: "https://www.facebook.com/Joshua-Story-Behind-the-Mic-144435469506522/",
  },
  {
    name: "Instagram",
    image: "/images/instagram.svg",
    url: "https://www.instagram.com/joshuastoryvo/",
  },
  {
    name: "Twitter",
    image: "/images/twitter.svg",
    url: "https://twitter.com/JoshuaStoryVo",
  },
  {
    name: "IMDb",
    image: "/images/IMDB_Logo_2016.svg",
    url: "http://www.imdb.com/name/nm4387675/?ref_=fn_al_nm_1",
    className: "imdb-icon",
  },
];

export default function Header() {
  return (
    <header className="site-header">
      <div className="header-banner">
        <Image
          src="/images/Banner.png"
          alt="Joshua Story Voice Actor"
          width={579}
          height={122}
          priority
          className="banner-image"
        />
      </div>

      <div className="social-links">
        {socialLinks.map((social) => (
          <a
            key={social.name}
            href={social.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={social.name}
          >
            <Image
              src={social.image}
              alt=""
              width={social.name === "IMDb" ? 52 : 36}
              height={social.name === "IMDb" ? 52 : 36}
              className={social.className || ""}
            />
          </a>
        ))}
      </div>
    </header>
  );
}
