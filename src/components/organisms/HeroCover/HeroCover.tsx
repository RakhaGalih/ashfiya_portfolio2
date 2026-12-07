import { useEffect, useRef, useState } from "react";
import { ASSETS, PROFILE } from "../../../data/portfolioData";
import { useBreakpoint } from "../../../hooks/useBreakpoint";
import { ClickableText } from "../../atoms/controls/ClickableText/ClickableText";
import { Icon } from "../../atoms/display/Icon/Icon";
import { Image } from "../../atoms/display/Image/Image";
import { Text } from "../../atoms/display/Text/Text";
import { HorizontalLayout } from "../../atoms/layouts/HorizontalLayout/HorizontalLayout";
import { Stack } from "../../atoms/layouts/Stack/Stack";
import { VerticalLayout } from "../../atoms/layouts/VerticalLayout/VerticalLayout";
import { IconButton } from "../../molecules/IconButton/IconButton";
import styles from "./HeroCover.module.css";

const NAV_ITEMS = [
  { label: "About", href: "#about" },
  { label: "Works", href: "#works" },
  { label: "Contact", href: "#contact" },
];

const ROTATING_ROLES = ["Copywriter", "Storyteller", "Researcher"];

const MARQUEE_TOKENS = [
  "Cum Laude Graduate",
  "Copywriting",
  "Data Storytelling",
  "Consumer Research",
  "Brand Narrative",
  "Social Campaigns",
  "Editorial Strategy",
];

export function HeroCover({ revealed = true }: { revealed?: boolean }) {
  const { isMobile } = useBreakpoint();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [roleIndex, setRoleIndex] = useState(0);
  const [navVisible, setNavVisible] = useState(true);
  const [navScrolled, setNavScrolled] = useState(false);
  const lastScrollY = useRef(0);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % ROTATING_ROLES.length);
    }, 2600);
    return () => window.clearInterval(interval);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      const currentY = window.scrollY;
      setNavScrolled(currentY > 40);

      if (currentY <= 40) {
        setNavVisible(true);
      } else if (currentY > lastScrollY.current + 6 && currentY > 80) {
        setNavVisible(false);
        setMobileMenuOpen(false);
      } else if (currentY < lastScrollY.current - 4) {
        setNavVisible(true);
      }

      lastScrollY.current = currentY;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (href: string) => {
    setMobileMenuOpen(false);
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (isMobile) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    setTilt({ x: nx * 10, y: ny * 8 });
  };

  return (
    <header
      className={styles.heroWrapper}
      id="top"
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setTilt({ x: 0, y: 0 })}
    >
      <div className={styles.heroGrain} />

      {/* SMART STICKY NAVIGATION (Hides on scroll down, reveals on scroll up) */}
      <nav
        className={`${styles.navBar} ${
          navScrolled ? styles.navBarScrolled : ""
        } ${!navVisible ? styles.navBarHidden : ""}`}
        aria-label="Primary navigation"
      >
        <div className={styles.navInner}>
          <HorizontalLayout
            justify={isMobile ? "flex-end" : "center"}
            align="center"
            mainAxisSize="max"
            gap={16}
          >
            {!isMobile ? (
              <HorizontalLayout gap={44} align="center">
                {NAV_ITEMS.map((item) => (
                  <ClickableText
                    key={item.href}
                    size="caption"
                    fontFamily="sans"
                    weight="semibold"
                    color="cream"
                    className={styles.navLink}
                    onClick={() => scrollToSection(item.href)}
                  >
                    {item.label}
                  </ClickableText>
                ))}
              </HorizontalLayout>
            ) : (
              <IconButton
                icon={mobileMenuOpen ? "close" : "menu"}
                color="cream"
                size={18}
                padding="sm"
                aria-label="Toggle navigation menu"
                onClick={() => setMobileMenuOpen((prev) => !prev)}
                style={{
                  backgroundColor: "rgba(250, 246, 240, 0.1)",
                  border: "1px solid rgba(250, 246, 240, 0.25)",
                }}
              />
            )}
          </HorizontalLayout>

          {isMobile && mobileMenuOpen && (
            <div className={styles.mobileMenuPanel}>
              <VerticalLayout gap={12} align="center">
                {NAV_ITEMS.map((item) => (
                  <ClickableText
                    key={item.href}
                    size="body"
                    fontFamily="sans"
                    weight="semibold"
                    color="cream"
                    className={styles.navLink}
                    onClick={() => scrollToSection(item.href)}
                  >
                    {item.label}
                  </ClickableText>
                ))}
              </VerticalLayout>
            </div>
          )}
        </div>
      </nav>

      <div className={styles.inner}>

        {/* EDITORIAL MAGAZINE COVER STAGE */}
        <div className={styles.coverStage}>
          <HorizontalLayout
            justify="center"
            align="center"
            mainAxisSize="max"
            style={{ maxWidth: 940, marginBottom: 18 }}
          >
            <Text
              size="overline"
              color="neutral_300"
              letterSpacing="0.18em"
              style={{ textTransform: "uppercase" }}
            >
              {PROFILE.fullName}
            </Text>
          </HorizontalLayout>

          <Stack
            style={{
              width: "100%",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
            }}
          >
            <div style={{ position: "relative", zIndex: 4, width: "100%" }}>
              <h1
                className={`${styles.scriptTitle} ${
                  revealed ? styles.scriptTitleVisible : ""
                }`}
              >
                {PROFILE.brandTitle}
              </h1>
            </div>

            <div
              className={styles.portraitWrap}
              style={{
                transform: `translate3d(${tilt.x * 0.45}px, ${tilt.y * 0.45}px, 0)`,
              }}
            >
              {/* Rotating Circular Magazine Stamp (Lower Right) */}
              <div
                className={styles.circularSeal}
                data-cursor="SCROLL"
                onClick={() => scrollToSection("#works")}
                style={{
                  transform: `translate3d(${tilt.x * 0.8}px, ${tilt.y * 0.8}px, 0)`,
                }}
              >
                <svg viewBox="0 0 140 140" className={styles.circularSvg}>
                  <defs>
                    <path
                      id="sealCircle"
                      d="M 70, 70 m -50, 0 a 50,50 0 1,1 100,0 a 50,50 0 1,1 -100,0"
                    />
                  </defs>
                  <text
                    fill="#c99b56"
                    fontSize="10.5"
                    fontWeight="600"
                    letterSpacing="3.1"
                  >
                    <textPath href="#sealCircle">
                      • COPYWRITER • RESEARCH • STORYTELLING
                    </textPath>
                  </text>
                </svg>
                <div className={styles.circularSealCenter}>
                  <Icon icon="ArrowDown" size={20} color="cream" />
                </div>
              </div>

              {/* Portrait Arch Frame */}
              <div
                className={`${styles.portraitArch} ${
                  revealed ? styles.portraitArchVisible : ""
                }`}
              >
                <div className={styles.portraitCrop}>
                  <Image
                    src={ASSETS.portrait}
                    alt="Portrait of Dilla Agustin Nurul Ashfiya, Copywriter"
                    width="100%"
                    height="100%"
                    fit="cover"
                    objectPosition="center center"
                    skeleton={false}
                  />
                </div>
                <div className={styles.portraitVignette} />
              </div>

              {/* Rotating Role Subtitle beside Portrait (under "Portfolio") */}
              <div className={styles.roleSide} aria-live="polite">
                <span className={styles.rolePrefix}>A</span>
                <span
                  key={ROTATING_ROLES[roleIndex]}
                  className={styles.roleWord}
                >
                  {ROTATING_ROLES[roleIndex]}
                </span>
              </div>
            </div>
          </Stack>
        </div>
      </div>

      {/* KINETIC MARQUEE RIBBON — Continuously Moving */}
      <div className={styles.marqueeStrip} data-cursor="EXPLORE">
        <div className={styles.marqueeTrack}>
          {[
            ...MARQUEE_TOKENS,
            ...MARQUEE_TOKENS,
            ...MARQUEE_TOKENS,
            ...MARQUEE_TOKENS,
          ].map((token, idx) => (
            <span key={`${token}-${idx}`} className={styles.marqueeItem}>
              <span>{token}</span>
              <span style={{ color: "#c99b56" }}>✦</span>
            </span>
          ))}
        </div>
      </div>
    </header>
  );
}
