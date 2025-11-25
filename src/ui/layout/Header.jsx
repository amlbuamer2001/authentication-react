import { useEffect, useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { setLanguage } from "../../redux/slices/languageSlice";
import i18next from "i18next";
import { useCookies } from "react-cookie";

export default function Header() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
const [cookies] = useCookies(["token"]);

  const { lang } = useSelector((state) => state.language);

  const [openMenu, setOpenMenu] = useState(false);

  const handleLanguageChange = () => {
    const newLang = lang === "ar" ? "en" : "ar";
    dispatch(setLanguage(newLang));
    localStorage.setItem("lang", newLang);
    i18next.changeLanguage(newLang);

    const bodyElement = document.querySelector("body");
    if (bodyElement) {
      bodyElement.classList.toggle("en", newLang === "en");
    }
  };

  useEffect(() => {
    const header = document.querySelector(".header");
    const nav = header?.querySelector("nav");

    const handleScroll = () => {
      const isSticky = window.scrollY > 0;
      header.classList.toggle("sticky", isSticky);
      nav?.classList.toggle("scrolled", isSticky);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleOutsideClick = (e) => {
      const menu = document.querySelector(".nav_links");
      const toggleMenu = document.querySelector(".toggle_menu");
      if (
        !menu.contains(e.target) &&
        !toggleMenu.contains(e.target) &&
        !e.target.closest(".nav_links a")
      ) {
        setOpenMenu(false);
      }
    };

    window.addEventListener("click", handleOutsideClick);
    return () => window.removeEventListener("click", handleOutsideClick);
  }, []);

  const handleToggleMenu = () => setOpenMenu(!openMenu);

  const handleNavLinkClick = (e) => {
    setOpenMenu(false);
    navigate(e.target.getAttribute("to"));
  };

  return (
    <header className="header">
      <nav className="container">
        <div className={`layer ${openMenu ? "open" : ""}`}></div>

        <Link to="/" className="logo">
          <span>Grintax</span>
        </Link>

        <div className={`nav_links ${openMenu ? "open" : ""}`}>

          <NavLink to="/" onClick={handleNavLinkClick}>
            {lang === "ar" ? "الرئيسية" : "Home"}
          </NavLink>
          <NavLink to="/about" onClick={handleNavLinkClick}>
            {lang === "ar" ? "من نحن" : "About"}
          </NavLink>
          <NavLink to="/services" onClick={handleNavLinkClick}>
            {lang === "ar" ? "الخدمات" : "Services"}
          </NavLink>
          <NavLink to="/contact" onClick={handleNavLinkClick}>
            {lang === "ar" ? "تواصل معنا" : "Contact"}
          </NavLink>
        </div>

      <div className="actions">

  {cookies.token ? (
    <Link to="/profile" className="profile-btn">
      <i className="fa-regular fa-user"></i>
      {lang === "ar" ? "الملف الشخصي" : "Profile"}
    </Link>
  ) : (
    <>
      <Link to="/signin" className="login">
        {lang === "ar" ? "تسجيل الدخول" : "Login"}
      </Link>

      <Link to="/signup" className="register">
        {lang === "ar" ? "إنشاء حساب" : "Register"}
      </Link>
    </>
  )}

  <button onClick={handleLanguageChange}>
    <i className="fa-regular fa-globe"></i>
    {lang === "ar" ? "EN" : "AR"}
  </button>

  <button className="toggle_menu" onClick={handleToggleMenu}>
    <i className="fa-regular fa-bars"></i>
  </button>
</div>

      </nav>
    </header>
  );
}
