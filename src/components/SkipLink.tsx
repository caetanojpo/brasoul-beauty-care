"use client";
import {useLanguage} from "@/common/provider/language/languageProvider";
import {copywriting} from "@/data/copywriting";

/** Hidden until focused with the keyboard: lets keyboard and screen reader users jump past the menu. */
export default function SkipLink() {
  const {language} = useLanguage();
  const {a11y} = copywriting[language as keyof typeof copywriting] || copywriting["en"];
  return (
      <a href="#conteudo" className="skip-link">
        {a11y.skipToContent}
      </a>
  );
}
