import { useEffect, useState } from "react";
import { useBreakpoint } from "../../../hooks/useBreakpoint";
import { useScrollReveal } from "../../../hooks/useScrollReveal";
import { Text } from "../../atoms/display/Text/Text";
import { HorizontalLayout } from "../../atoms/layouts/HorizontalLayout/HorizontalLayout";
import { Spacer } from "../../atoms/layouts/Spacer/Spacer";
import { VerticalLayout } from "../../atoms/layouts/VerticalLayout/VerticalLayout";
import styles from "./TestimonialsSection.module.css";

const TESTIMONIALS = [
  {
    id: "goodstats",
    label: "GoodStats",
    roleLabel: "EDITORIAL TEAM · GOODSTATS INDONESIA",
    quote:
      "“Dilla turns dense BPS and economic datasets into crisp, human-first stories that readers actually finish—earning her Top 3 Best Intern.”",
    author: "Editorial Desk · GoodStats Indonesia",
    contextLabel: "COLLABORATION CONTEXT",
    contextText:
      "80 published data journalism articles reaching 70K+ organic readers with 14K peak article views.",
    kpi: "80 Articles · 70K+ Readers",
  },
  {
    id: "hooapyn",
    label: "Hooapyn F&B",
    roleLabel: "BRAND FOUNDER · HOOAPYN! KAWANTAWA",
    quote:
      "“Her hooks felt effortlessly relatable to campus audiences. Within two weeks our Reels and brand story finally clicked with new customers.”",
    author: "Founder · Hooapyn! Kawantawa",
    contextLabel: "COLLABORATION CONTEXT",
    contextText:
      "Social copywriting, short-form Reels hooks, and brand intro carousel driving 23.3K engagements in 14 days.",
    kpi: "23.3K Engagements · 14 Days",
  },
  {
    id: "ima-sc",
    label: "IMA Sc Telkom",
    roleLabel: "ORGANIZATION BOARD · IMA SC TELKOM UNIV.",
    quote:
      "“Structured, thorough, and easy to work with. The quarterly KPI system she built gave all 6 divisions clear visibility and fair evaluation.”",
    author: "Executive Board · IMA Sc Telkom University",
    contextLabel: "COLLABORATION CONTEXT",
    contextText:
      "Designed and maintained the 2025 quarterly KPI dashboard covering 40 staff members across 6 divisions.",
    kpi: "40 Staff · 6 Divisions",
  },
];

function useTypewriter(text: string, active: boolean, speedMs = 20) {
  const [state, setState] = useState<{ text: string; len: number }>({
    text,
    len: 0,
  });

  useEffect(() => {
    if (!active) return;
    let idx = 0;
    const timer = window.setInterval(() => {
      idx += 1;
      setState({ text, len: idx });
      if (idx >= text.length) {
        window.clearInterval(timer);
      }
    }, speedMs);

    return () => window.clearInterval(timer);
  }, [text, active, speedMs]);

  if (!active) return text;
  const visibleLen = state.text === text ? state.len : 0;
  return text.slice(0, visibleLen);
}

export function TestimonialsSection() {
  const { isMobile } = useBreakpoint();
  const { ref, isVisible } = useScrollReveal<HTMLElement>();
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [flippedToContext, setFlippedToContext] = useState(false);

  const active = TESTIMONIALS[selectedIdx];
  const typedQuote = useTypewriter(
    active.quote,
    isVisible && !flippedToContext,
    16
  );
  const typedContext = useTypewriter(
    active.contextText,
    isVisible && flippedToContext,
    16
  );

  return (
    <section
      id="testimonials"
      ref={ref}
      style={{
        backgroundColor: "var(--cream)",
        padding: isMobile ? "84px 20px" : "136px 36px",
        color: "var(--dark)",
      }}
    >
      <div
        className={`reveal-block ${isVisible ? "is-visible" : ""}`}
        style={{ maxWidth: 1120, margin: "0 auto" }}
      >
        <HorizontalLayout
          justify="space-between"
          align="center"
          wrap
          gap={12}
          mainAxisSize="max"
        >
          <Text
            size="overline"
            color="primary"
            letterSpacing="0.24em"
            style={{ textTransform: "uppercase" }}
          >
            05 / TESTIMONIALS
          </Text>
          <Text size="caption" fontFamily="sans" color="neutral_600">
            Words from collaborators &amp; teams
          </Text>
        </HorizontalLayout>

        <Spacer height={isMobile ? 36 : 56} />

        <div
          style={{
            display: "grid",
            gridTemplateColumns: isMobile ? "1fr" : "0.9fr 1.1fr",
            gap: isMobile ? 32 : 64,
            alignItems: "center",
          }}
        >
          <div
            className="reveal-left"
            style={{ ["--reveal-delay" as string]: "80ms" }}
          >
            <VerticalLayout gap={20}>
              <Text
                size="h1"
                fontFamily="serif"
                weight="bold"
                color="dark"
                letterSpacing="0.02em"
                style={{ textTransform: "uppercase" }}
              >
                Words that{" "}
                <span style={{ color: "#4a000d" }}>stay with them.</span>
              </Text>

              <HorizontalLayout gap={10} wrap>
                {TESTIMONIALS.map((item, idx) => {
                  const isSelected = idx === selectedIdx;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      data-cursor="SWITCH"
                      className={`${styles.pillBtn} ${
                        isSelected ? styles.pillBtnActive : ""
                      }`}
                      onClick={() => {
                        setSelectedIdx(idx);
                        setFlippedToContext(false);
                      }}
                    >
                      {item.label}
                    </button>
                  );
                })}
              </HorizontalLayout>
            </VerticalLayout>
          </div>

          {/* 3D Flip Card with Typewriter Effect */}
          <div
            className={`reveal-right ${styles.cardPerspective}`}
            style={{ ["--reveal-delay" as string]: "200ms" }}
          >
            <div
              data-cursor="FLIP"
              onClick={() => setFlippedToContext((prev) => !prev)}
              className={`${styles.cardFlipper} ${
                flippedToContext ? styles.cardFlipperFlipped : ""
              }`}
            >
              {/* FRONT FACE: TESTIMONIAL QUOTE */}
              <div className={`${styles.cardFace} ${styles.cardFront}`}>
                <HorizontalLayout
                  justify="space-between"
                  align="center"
                  mainAxisSize="max"
                  gap={12}
                  wrap
                >
                  <Text
                    size="overline"
                    color="primary"
                    letterSpacing="0.2em"
                    style={{ textTransform: "uppercase" }}
                  >
                    {active.roleLabel}
                  </Text>

                  <button
                    type="button"
                    className={styles.flipToggleBtn}
                    onClick={(e) => {
                      e.stopPropagation();
                      setFlippedToContext(true);
                    }}
                  >
                    Flip Card · See Context ↺
                  </button>
                </HorizontalLayout>

                <Spacer height={22} />

                <Text
                  size="h3"
                  fontFamily="sans"
                  weight="semibold"
                  color="dark"
                  style={{ lineHeight: "1.45", minHeight: isMobile ? 104 : 112 }}
                >
                  {typedQuote}
                  <span className={styles.typeCaret}>|</span>
                </Text>

                <Spacer height={24} />

                <HorizontalLayout
                  justify="space-between"
                  align="center"
                  wrap
                  gap={8}
                  mainAxisSize="max"
                >
                  <Text size="caption" weight="semibold" color="primary">
                    — {active.author}
                  </Text>
                  <Text size="caption" fontFamily="sans" color="neutral_600">
                    Click card to flip ↻
                  </Text>
                </HorizontalLayout>
              </div>

              {/* BACK FACE: COLLABORATION CONTEXT */}
              <div className={`${styles.cardFace} ${styles.cardBack}`}>
                <HorizontalLayout
                  justify="space-between"
                  align="center"
                  mainAxisSize="max"
                  gap={12}
                  wrap
                >
                  <Text
                    size="overline"
                    color="gold"
                    letterSpacing="0.2em"
                    style={{ textTransform: "uppercase" }}
                  >
                    {active.contextLabel}
                  </Text>

                  <button
                    type="button"
                    className={styles.flipToggleBtn}
                    onClick={(e) => {
                      e.stopPropagation();
                      setFlippedToContext(false);
                    }}
                  >
                    Flip Card · See Quote ↻
                  </button>
                </HorizontalLayout>

                <Spacer height={22} />

                <Text
                  size="h3"
                  fontFamily="sans"
                  weight="medium"
                  color="cream"
                  style={{ lineHeight: "1.45", minHeight: isMobile ? 104 : 112 }}
                >
                  {typedContext}
                  <span className={styles.typeCaretGold}>|</span>
                </Text>

                <Spacer height={24} />

                <HorizontalLayout
                  justify="space-between"
                  align="center"
                  wrap
                  gap={8}
                  mainAxisSize="max"
                >
                  <Text size="caption" weight="semibold" color="gold">
                    {active.kpi}
                  </Text>
                  <Text size="caption" fontFamily="sans" color="neutral_300">
                    Click card to flip back ↻
                  </Text>
                </HorizontalLayout>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
