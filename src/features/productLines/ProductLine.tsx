"use client";
import React from "react";
import {useMediaQuery} from "@chakra-ui/react";
import {StaticImageData} from "next/image";
import {useLanguage} from "@/common/provider/language/languageProvider";
import {copywriting} from "@/data/copywriting";
import {LinesCopy} from "@/data/translations/lines/types";
import {ACCENT_STYLES, LineAccent, LineBanner} from "@/components/LineBanner";
import {LineDetails} from "@/components/LineDetails";
import {ContainerItems} from "@/components/ContainerItems";
import {fillTemplate, whatsappLink} from "@/common/utils/whatsapp";

type LineKey = "regener" | "renew" | "cure" | "booster";

export interface LineProduct {
  title: string;
  /** key in the line's `cards` translation */
  card: string;
  src: StaticImageData;
  /** [mobile, desktop] sizes in px; defaults suit a tall bottle */
  width?: [string, string];
  height?: [string, string];
  horizontal?: boolean;
}

interface ProductLineProps {
  lineKey: LineKey;
  name: string;
  banner: StaticImageData;
  mobileBanner: StaticImageData;
  /** In the same order as the line's `steps`: each step's text goes under its product. */
  products: LineProduct[];
  accent: LineAccent;
  /** Paragraphs to put inside the banner when there is room (mobile always has room: the text sits under the image). */
  bannerParagraphs?: number;
}

export const ProductLine = ({lineKey, name, banner, mobileBanner, products, accent, bannerParagraphs = 1}: ProductLineProps) => {
  const [isMobile] = useMediaQuery("(max-width: 800px)");
  const [roomyBanner] = useMediaQuery("(min-width: 1200px)");
  const {language} = useLanguage();
  const {telephone, lines} = (copywriting[language as keyof typeof copywriting] || copywriting["en"]) as {
    telephone: string;
    lines: LinesCopy;
  };
  const copy = lines[lineKey];
  const inBanner = isMobile || roomyBanner ? bannerParagraphs : 1;
  const hasFooter = copy.paragraphs.length > inBanner || !!copy.closing;
  const pick = (size?: [string, string]) => (size ? size[isMobile ? 0 : 1] : undefined);

  const items = products.map((product, index) => ({
    Title: product.title,
    Src: product.src,
    Description: copy.cards[product.card],
    Detail: copy.steps?.[index]?.text,
    Width: pick(product.width),
    Heigth: pick(product.height),
    HorizontalPorduct: product.horizontal,
    WpLink: whatsappLink(telephone, fillTemplate(lines.ctaProduct, {product: product.title, line: name})),
  }));

  return (
      <>
        <LineBanner
            image={banner}
            mobileImage={mobileBanner}
            name={name}
            texts={copy.paragraphs.slice(0, inBanner)}
            learn={lines.learn}
            accent={accent}
            ctaHref={whatsappLink(telephone, fillTemplate(lines.ctaLine, {line: name.toUpperCase()}))}
        />
        <ContainerItems
            classButton={ACCENT_STYLES[accent].button}
            className="btx-dailyTxt"
            Products={items}
            footer={hasFooter ? <LineDetails copy={copy} skip={inBanner}/> : undefined}
        />
      </>
  );
};
