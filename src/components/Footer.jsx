function Footer() {
  return (
    <footer>
      <div className="footer-inner">
        <p>©codeit - 2024</p>
        <div className="footer-links">
          <a href="/html/privacy.html">Privacy Policy</a>
          <a href="/html/faq.html">FAQ</a>
        </div>
        <div className="footer-sns">
          <a href="https://www.facebook.com/" target="_blank">
            <img src="/img/ic_facebook.svg" alt="Facebook" />
          </a>
          <a href="https://twitter.com/" target="_blank">
            <img src="/img/Vector.svg" alt="Twitter" />
          </a>
          <a href="https://www.youtube.com/" target="_blank">
            <img src="/img/ic_youtube.svg" alt="YouTube" />
          </a>
          <a href="https://www.instagram.com/" target="_blank">
            <img src="/img/ic_instagram.svg" alt="Instagram" />
          </a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
