"use client";
import React from "react";
import {Box, Flex, Text, useMediaQuery} from "@chakra-ui/react";
import Image, {StaticImageData} from "next/image";
import {Container} from "@/components/Container";
import {Button} from "@/components/Button";
import {Link} from "@/components/patterns/Link";

/** Lines alternate down the page between the gold look (like Radiant) and the pink one (like Sublime). */
export type LineAccent = "gold" | "pink";

export const ACCENT_STYLES: Record<LineAccent, { name: string; line: string; button: string }> = {
  gold: {name: "fadeText", line: "#70605A", button: "newButton"},
  pink: {name: "sublimeLineText", line: "#f7abaa", button: "newButton newButton-sublime"},
};

interface LineBannerProps {
  image: StaticImageData;
  mobileImage?: StaticImageData;
  name: string;
  /** Paragraphs shown in the banner; more than one widens the text block. */
  texts: string[];
  learn: string;
  ctaHref: string;
  accent: LineAccent;
}

const LineButton = ({href, label, fontSize, className, justify = "start"}: { href: string; label: string; fontSize: string; className: string; justify?: string }) => (
    <Link href={href} target="_blank" justify={justify}>
      <Button w="200px" className={className}>
        <Text
            position="relative"
            zIndex={99}
            textTransform={"uppercase"}
            fontSize={fontSize}
            w="100%"
            h="100%"
            color="#fefefe"
        >
          {label}
        </Text>
      </Button>
    </Link>
);

export const LineBanner = ({image, mobileImage, name, texts, learn, ctaHref, accent}: LineBannerProps) => {
  const style = ACCENT_STYLES[accent];
  const [isMobile] = useMediaQuery("(max-width: 800px)");
  const alt = `Produtos da linha ${name} da Brasoul`;
  const wide = texts.length > 1;

  if (isMobile) {
    return (
        <Container>
          <Box w="100%" display="flex" alignItems="center" flexDir="column" pb="40px">
            <Image style={{display: "flex"}} src={mobileImage ?? image} alt={alt} quality={100}/>
            <Flex mt="10px" flexDir="row" alignItems="flex-end" justifyContent="center">
              <Text
                  as="h2"
                  className={style.name}
                  color={"black"}
                  fontFamily="Photograph"
                  fontSize={["25px", "4em"]}
                  transform={"rotate(-5deg)"}
                  letterSpacing={[3, 5]}
              >
                {name}
              </Text>
              <Text textTransform={"uppercase"} fontSize={["16px", "2.3em"]} color={style.line} ml="6px">
                Line
              </Text>
            </Flex>
            <Flex flexDir="column" gap="8px" px="30px" mt="10px" mb="10px">
              {texts.map((text) => (
                  <Text key={text} textTransform={"uppercase"} fontSize={["10px", "1.3rem"]} textAlign="left" color="#a9abae">
                    {text}
                  </Text>
              ))}
            </Flex>
            <LineButton href={ctaHref} label={learn} fontSize="10px" className={style.button} justify="center"/>
          </Box>
        </Container>
    );
  }

  return (
      <Container>
        <Box w="100%" display="flex" alignItems="center" position="relative">
          <Image style={{display: "flex"}} src={image} alt={alt} quality={100}/>
          <Box position="absolute" zIndex="9" display="flex" flexDir="column" right={3}>
            <Flex flexDir="column" alignItems="flex-end" mr="auto">
              <Text
                  as="h2"
                  className={style.name}
                  color={"black"}
                  fontFamily="Photograph"
                  fontSize={{base: "15px", md: "3.5em", xl: "5em"}}
                  letterSpacing={{base: 3, xl: 5}}
                  transform={"rotate(-5deg)"}
                  paddingX={"30px"}
              >
                {name}
              </Text>
              <Text
                  mt={{md: "-28px", xl: "-38px"}}
                  mr="15px"
                  textTransform={"uppercase"}
                  fontSize={{base: "10px", md: "1.6em", xl: "2.1em"}}
                  color={style.line}
                  mb="12px"
              >
                Line
              </Text>
            </Flex>
            <Flex flexDir="column" gap="10px" maxW={wide ? {md: "460px", xl: "660px"} : {md: "320px", xl: "490px"}}>
              {texts.map((text) => (
                  <Text
                      key={text}
                      textTransform={"uppercase"}
                      fontSize={{base: "10px", md: "1rem", xl: "1.3rem"}}
                      textAlign="left"
                      color="#a9abae"
                  >
                    {text}
                  </Text>
              ))}
            </Flex>
            <LineButton href={ctaHref} label={learn} fontSize="15px" className={style.button}/>
          </Box>
        </Box>
      </Container>
  );
};
