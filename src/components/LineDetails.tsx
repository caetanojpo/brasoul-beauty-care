"use client";
import React from "react";
import {Flex, Text} from "@chakra-ui/react";
import {useLanguage} from "@/common/provider/language/languageProvider";
import {LineCopy} from "@/data/translations/lines/types";

interface LineDetailsProps {
  copy: LineCopy;
  /** How many paragraphs are already shown in the banner. */
  skip?: number;
}

/**
 * Text centered under the product cards: the paragraphs that didn't fit in the banner and the closing line.
 * Same type as the banner text (LineBanner). Each step's own text is inside its product card.
 */
export const LineDetails = ({copy, skip = 1}: LineDetailsProps) => {
  const {language} = useLanguage();
  const texts = [...copy.paragraphs.slice(skip), ...(copy.closing ? [copy.closing] : [])];

  return (
      <Flex dir={language === "ar" ? "rtl" : "ltr"} flexDir="column" gap="10px" textAlign="center">
        {texts.map((text) => (
            <Text
                key={text}
                textTransform={"uppercase"}
                fontSize={{base: "10px", md: "1rem", xl: "1.3rem"}}
                color="#a9abae"
            >
              {text}
            </Text>
        ))}
      </Flex>
  );
};
