const quickLinks = ["About", "Contact", "Privacy Policy", "Terms & Conditions"];
const communityLinks = ["Blog", "Forums", "Events", "Support"];
const socialLinks = ["Facebook", "Twitter", "LinkedIn", "Instagram"];

const footerLinks = [
  { title: "Quick Links", links: quickLinks },
  { title: "Community", links: communityLinks },
  { title: "Social Media", links: socialLinks },
];

const Footer = () => {
  return (
    <div className="footer">
      <div className="line" />

      <div className="footer-content">
        <div className="flex-col">
          <h2>SECA RMS</h2>
          <p style={{ color: "rgba(255, 255, 255, 0.7)" }}>
            Copyright &copy; 2026 Susan Jati. All rights reserved.
          </p>
        </div>

        <div className="footer-links">
          {footerLinks.map((item) => (
            <div key={item.title}>
              <p className="footer-title">{item.title}</p>
              <ul className="flex-col">
                {item.links.map((link, index) => (
                  <li key={index} className="footer-link">
                    {link}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Footer;
