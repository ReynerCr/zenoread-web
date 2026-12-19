import { memo, useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { AnimatePresence, motion } from "motion/react";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { ArrowUpIcon } from "@phosphor-icons/react";
import { Button } from "@/components/ui/button";

export const BackToTop = memo(function BackToTop({
  reducedMotion,
  onTop,
}: {
  reducedMotion: boolean | null;
  onTop: () => void;
}) {
  const { t } = useTranslation();
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const hero = document.querySelector(".hero-section");
    if (!hero) return;
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry) setVisible(!entry.isIntersecting);
      },
      { threshold: 0 },
    );
    observer.observe(hero);
    return () => observer.disconnect();
  }, []);
  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="back-top"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 12 }}
          transition={{ duration: reducedMotion ? 0 : 0.2 }}
        >
          <Tooltip>
            <TooltipTrigger asChild>
              <Button variant="outline" size="icon" onClick={onTop} aria-label={t("top")}>
                <ArrowUpIcon size={20} />
              </Button>
            </TooltipTrigger>
            <TooltipContent side="left">{t("top")}</TooltipContent>
          </Tooltip>
        </motion.div>
      )}
    </AnimatePresence>
  );
});
