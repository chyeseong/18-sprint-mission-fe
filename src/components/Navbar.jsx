function Navbar() {
  return (
    <header>
      <nav className="gnb">
        <div className="gnb-inner">
          <div className="gnb-left">
            <a href="/main.html">
              <picture>
                <source
                  media="(max-width: 743px)"
                  srcSet="/img/logo_mobile.svg"
                />
                <img src="/img/Group 19.svg" alt="판다마켓" />
              </picture>
            </a>
            <span className="gnb-menu">자유게시판</span>
            <a className="gnb-menu" href="/">
              중고마켓
            </a>
          </div>
          <a href="/html/login.html">로그인</a>
        </div>
      </nav>
    </header>
  );
}

export default Navbar;
