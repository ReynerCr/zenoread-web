import { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { PlayIcon, PauseIcon, ArrowCounterClockwiseIcon, CircleIcon } from "@phosphor-icons/react";
import { Button } from "@/components/ui/button";
import { Tooltip, TooltipTrigger, TooltipContent } from "@/components/ui/tooltip";

// 200 WPM shows one word every 300ms; the reader topline displays the WPM too.
const WPM = 200;
const WORD_INTERVAL_MS = 60_000 / WPM;
const AUTOPLAY_DELAY_MS = 2_000;
const FULL_VISIBILITY_RATIO = 0.98;
// IntersectionObserver rootMargin cannot read CSS vars, so these mirror
// --header-height and --scroll-pad-top (header + 12px) from styles.css.
const HEADER_FALLBACK_PX = 77;
const SCROLL_PAD_EXTRA_PX = 12;
const BOTTOM_CLEARANCE_PX = 24;

function orpIndex(word: string) {
  const length = word.replace(/[^\p{L}\p{N}]/gu, "").length;
  return length <= 1 ? 0 : length <= 5 ? 1 : length <= 9 ? 2 : 3;
}

export function RsvpDemo() {
  const { t } = useTranslation();
  const sample = t("sample");
  const ref = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [finished, setFinished] = useState(false);
  const [started, setStarted] = useState(false);
  const words = sample.split(/\s+/);
  useEffect(() => {
    setIndex(0);
    setFinished(false);
    setPlaying(false);
    setStarted(false);
  }, [sample]);
  useEffect(() => {
    const element = ref.current;
    if (!element || started) return;
    let timer: number | undefined;
    const clear = () => {
      window.clearTimeout(timer);
      timer = undefined;
    };
    const header =
      document.querySelector("header")?.getBoundingClientRect().height ?? HEADER_FALLBACK_PX;
    const observer = new IntersectionObserver(
      ([entry]) => {
        clear();
        if (entry?.isIntersecting && entry.intersectionRatio >= FULL_VISIBILITY_RATIO) {
          timer = window.setTimeout(() => {
            setStarted(true);
            setPlaying(true);
          }, AUTOPLAY_DELAY_MS);
        }
      },
      {
        threshold: [0, FULL_VISIBILITY_RATIO],
        rootMargin: `-${header + SCROLL_PAD_EXTRA_PX}px 0px -${BOTTOM_CLEARANCE_PX}px 0px`,
      },
    );
    observer.observe(element);
    return () => {
      clear();
      observer.disconnect();
    };
  }, [started, sample]);
  useEffect(() => {
    if (!playing) return;
    const timer = window.setTimeout(() => {
      if (index >= words.length - 1) {
        setPlaying(false);
        setFinished(true);
      } else setIndex(index + 1);
    }, WORD_INTERVAL_MS);
    return () => window.clearTimeout(timer);
  }, [playing, index, words.length]);
  const word = words[index] ?? "";
  const focal = orpIndex(word);
  const progress = ((index + 1) / words.length) * 100;
  return (
    <div ref={ref} className="reader-frame" data-testid="rsvp-demo">
      <div className="reader-topline">
        <span className="flex items-center gap-2">
          <span className="status-dot" /> ZenoRead <span className="reader-divider">/</span> RSVP
        </span>
        <span className="font-mono text-xs text-muted-foreground">
          {WPM} <span className="text-muted-foreground/60">WPM</span>
        </span>
      </div>
      <div className="reader-stage">
        <span className="focal-tick focal-tick-top" />
        <div className="reader-word" aria-label={word} data-word={word}>
          <span className="word-before">{word.slice(0, focal)}</span>
          <span className="word-focus">{word[focal]}</span>
          <span className="word-after">{word.slice(focal + 1)}</span>
        </div>
        <span className="focal-tick focal-tick-bottom" />
        <span className="reader-status">
          <CircleIcon size={7} weight="fill" />
          {finished ? t("complete") : playing ? t("reading") : started ? t("paused") : t("ready")}
        </span>
      </div>
      <div
        className="reader-progress"
        role="progressbar"
        aria-label={t("demo")}
        aria-valuenow={Math.round(progress)}
        aria-valuemin={0}
        aria-valuemax={100}
      >
        <span style={{ width: `${progress}%` }} />
      </div>
      <div className="reader-controls">
        <span className="text-xs text-muted-foreground font-mono">
          {String(index + 1).padStart(2, "0")}{" "}
          <span className="text-muted-foreground/50">
            / {words.length} {t("words")}
          </span>
        </span>
        <div className="flex gap-2">
          <Tooltip>
            <TooltipTrigger asChild>
              <Button
                size="icon"
                variant="secondary"
                aria-label={playing ? t("pause") : t("play")}
                disabled={finished}
                onClick={() => {
                  setStarted(true);
                  setPlaying(!playing);
                }}
              >
                {playing ? <PauseIcon weight="fill" /> : <PlayIcon weight="fill" />}
              </Button>
            </TooltipTrigger>
            <TooltipContent>{playing ? t("pause") : t("play")}</TooltipContent>
          </Tooltip>
          <Tooltip>
            <TooltipTrigger asChild>
              <Button
                size="icon"
                variant="ghost"
                aria-label={t("restart")}
                onClick={() => {
                  setIndex(0);
                  setFinished(false);
                  setStarted(true);
                  setPlaying(false);
                }}
              >
                <ArrowCounterClockwiseIcon size={18} />
              </Button>
            </TooltipTrigger>
            <TooltipContent>{t("restart")}</TooltipContent>
          </Tooltip>
        </div>
        <span className="text-xs text-muted-foreground hidden sm:block">{t("fixed")}</span>
      </div>
    </div>
  );
}
