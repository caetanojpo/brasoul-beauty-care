"use client";
import React, {useEffect, useId, useRef, useState} from "react";
import { Container } from "./Container";
import {
  Box,
  Collapse,
  Divider,
  Flex,
  Grid,
  GridItem,
  Heading,
  Text,
  useMediaQuery,
} from "@chakra-ui/react";
import Image from "next/image";
import { Button } from "./Button";
import { Link } from "./patterns/Link";
import { useLanguage } from "@/common/provider/language/languageProvider";
import {copywriting} from "@/data/copywriting";

interface IitemInfo {
  Src: any;
  Title: string;
  /** Short label under the title; "
" starts a new line. */
  Description: string;
  /** Longer text shown when the card is opened (above the WhatsApp button). */
  Detail?: string;
  WpLink?: string;
  Heigth?: string;
  Bottom?: string;
  Width?: string;
  HorizontalPorduct?: boolean;
}

const CARD_WIDTH = 300;
const TITLE_WIDTH = 190;
const MOBILE_CARD_WIDTH = 166;

// A single word this long (e.g. RECONSTRUCTION) can't wrap, so it gets a slightly smaller font on mobile.
const hasLongWord = (title: string) => title.split(" ").some((word) => word.length > 12);

interface ICardLabels {
  findOut: string;
  /** Button label while the card is open */
  close: string;
  /** WhatsApp button inside the open card */
  whatsapp: string;
}

interface IProduct {
  Products: IitemInfo[];
  className?: string;
  classButton?: string;
  /** Content shown centered under the cards. */
  footer?: React.ReactNode;
}

interface ICardProps {
  product: IitemInfo;
  mobile: boolean;
  labels: ICardLabels;
  className?: string;
  classButton?: string;
  dir: "ltr" | "rtl";
}

/** A product card. Its button opens it downwards to show the `Detail` (if any) and a WhatsApp button. */
const ProductCard = ({product, mobile, labels, className, classButton, dir}: ICardProps) => {
  const [open, setOpen] = useState(false);
  const panelId = useId();
  const toggle = () => setOpen(!open);
  // A label longer than its 40px box (e.g. a long translation) pushes the button and the card down by the overflow.
  const descriptionRef = useRef<HTMLParagraphElement>(null);
  const [overflow, setOverflow] = useState(0);
  useEffect(() => {
    const element = descriptionRef.current;
    if (!element) return;
    const measure = () => setOverflow(Math.max(0, element.scrollHeight - element.clientHeight));
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(element);
    return () => observer.disconnect();
  }, [product.Description, mobile]);
  const isFiberMask = product.Title === "FIBER MASK";

  const buttonLabel = (
    <Text
      position="relative"
      zIndex={99}
      textTransform={"uppercase"}
      fontSize={mobile ? "10px" : "15px"}
      w="100%"
      h="100%"
      color="#fefefe"
    >
      {open ? labels.close : labels.findOut}
    </Text>
  );
  const buttonPosition = mobile
    ? {left: "7px", top: `${14 + overflow}px`}
    : {top: `${15 + overflow}px`, right: "20px"};
  const button = (
    <Button
      className={classButton}
      {...buttonPosition}
      role="button"
      tabIndex={0}
      aria-expanded={open}
      aria-controls={panelId}
      onClick={toggle}
      onKeyDown={(event: React.KeyboardEvent) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          toggle();
        }
      }}
    >
      {buttonLabel}
    </Button>
  );

  return (
    <Flex
      flexDir="column"
      w={`${mobile ? MOBILE_CARD_WIDTH : CARD_WIDTH}px`}
      flexShrink={0}
      borderRadius="20px"
      bg="white"
      boxShadow="0px 0px 10px 0px rgba(0,0,0,0.4)"
    >
      {mobile ? (
        <Flex h={`${90 + overflow}px`} justifyContent="flex-end" position="relative">
          <Box
            w={"100px"}
            mr="0px"
            position="absolute"
            right={"120px"}
            left="3px"
            bottom={product.Bottom ? product.Bottom : "10px"}
          >
            <Image
              style={{
                right: product.HorizontalPorduct ? "15px" : "",
                position: "relative",
                width: product.Width ? product.Width : "50px",
                height: product.Heigth ? product.Heigth : "130px",
              }}
              src={product.Src}
              alt={product.Title}
              quality={100}
            />
          </Box>
          <Flex flexDir="column" mt="20px" w="130px">
            <Flex
              w="96px"
              flexDir="column"
              h="33px"
              position="relative"
              left="24px"
              justifyContent="center"
              alignItems="center"
              pt="10px"
              mb="10px"
            >
              <Heading
                textTransform={"uppercase"}
                as={"h3"}
                h="100%"
                fontStyle={"bold"}
                textAlign="center"
                className={className ? className : "fadeText"}
                fontSize={hasLongWord(product.Title) ? "9px" : "10px"}
                mb="5px"
                letterSpacing={1}
              >
                {product.Title}
              </Heading>
              <Text textTransform={"uppercase"} textAlign="center" fontSize={"9px"} h="40px" color="#a9abae" whiteSpace="pre-line" ref={descriptionRef}>
                {product.Description}
              </Text>
            </Flex>
            {button}
          </Flex>
        </Flex>
      ) : (
        <Flex h={`${140 + overflow}px`} justifyContent="flex-end" position="relative">
          <Box
            w={isFiberMask ? "150px" : "90px"}
            mr="70px"
            ml={"20px"}
            position="absolute"
            right={"120px"}
            bottom={product.Bottom ? product.Bottom : "10px"}
          >
            <Image
              style={{
                position: "relative",
                width: product.Width ? product.Width : "120px",
                height: product.Heigth ? product.Heigth : "250px",
              }}
              src={product.Src}
              alt={product.Title}
              quality={100}
            />
          </Box>
          <Flex flexDir="column" mt="20px" w="130px">
            <Flex
              w={`${TITLE_WIDTH}px`}
              flexDir="column"
              h="73px"
              position="relative"
              right={`${TITLE_WIDTH - 130 + 12}px`}
              justifyContent="center"
              alignItems="center"
              pt="10px"
              mb="10px"
            >
              <Heading
                textTransform={"uppercase"}
                as={"h3"}
                h="100%"
                fontStyle={"bold"}
                textAlign="center"
                className={className ? className : "fadeText"}
                fontSize={"16px"}
                mb="18px"
                letterSpacing={1.5}
              >
                {product.Title}
              </Heading>
              <Text textTransform={"uppercase"} textAlign="center" fontSize={"11px"} h="40px" color="#a9abae" whiteSpace="pre-line" ref={descriptionRef}>
                {product.Description}
              </Text>
            </Flex>
            {button}
          </Flex>
        </Flex>
      )}

      <Collapse in={open} animateOpacity id={panelId}>
          <Flex
            dir={dir}
            flexDir="column"
            alignItems="center"
            gap={mobile ? "12px" : "18px"}
            pt={mobile ? "32px" : "45px"}
            pb={mobile ? "14px" : "22px"}
            px={mobile ? "12px" : "24px"}
          >
            <Box w="40px" h="1px" bg="#b38e46" opacity={0.6} />
            {product.Detail && (
              <Text
                textAlign="center"
                fontSize={mobile ? "10px" : "13px"}
                lineHeight={1.7}
                color="#7d7d7d"
              >
                {product.Detail}
              </Text>
            )}
            <Link href={product.WpLink || ""} target="_blank" justify="center">
              {/* Same look and hover animation as the other buttons; auto width so the longer label fits on mobile. */}
              <Box className={`${classButton ? classButton : "newButton"} newButton-wide`} style={{width: "auto"}}>
                <Text
                  position="relative"
                  zIndex={99}
                  textTransform={"uppercase"}
                  fontSize={mobile ? "10px" : "15px"}
                  color="#fefefe"
                  whiteSpace={mobile ? "normal" : "nowrap"}
                >
                  {labels.whatsapp}
                </Text>
              </Box>
            </Link>
          </Flex>
      </Collapse>
    </Flex>
  );
};

export const ContainerItems = ({
  Products,
  className,
  classButton,
  footer,
}: IProduct) => {
  const [isLarge] = useMediaQuery("(min-width: 1900px)");
  const [isMobile] = useMediaQuery("(max-width: 800px)");
  const {language} = useLanguage()
  const { products, lines } = copywriting[language as keyof typeof copywriting] || copywriting["en"];
  const dir = language === "ar" ? "rtl" : "ltr";
  const cardLabels: ICardLabels = {findOut: products.findOut, close: lines.close, whatsapp: lines.whatsapp};

  const unique = Products.length < 2;
  // Every card fits on one row only above this width; below it they wrap into 2 columns instead of shrinking.
  const [singleRow] = useMediaQuery(
    `(min-width: ${Products.length * (CARD_WIDTH + 33) + (isLarge ? 400 : 100)}px)`,
  );
  const rowMaxWidth = singleRow ? "none" : `${2 * CARD_WIDTH + 60}px`;
  // The bottles stick out above the 140px cards; keep the tallest one clear of the banner above.
  const px = (value: string | undefined, fallback: number) => (value ? parseFloat(value) : fallback);
  const bottleOverflow = Math.max(
    ...Products.map((product) => px(product.Heigth, 250) + px(product.Bottom, 10) - 140),
  );
  const narrowTop = `${Math.max(120, bottleOverflow + 40)}px`;
  const desktopTop = `${Math.max(80, bottleOverflow + 40)}px`;

  return isMobile ? (
    <Container px="10px" pt="10px" pb="40px" flexDir="column">
      <Grid
        ml="auto"
        mr="auto"
        templateColumns={unique ? "repeat(1, 1fr)" : "repeat(2, 1fr)"}
        columnGap="16px"
        rowGap="30px"
        alignItems="start"
      >
        {Products.map((product) => (
          <GridItem key={product.Title} mt="60px">
            <ProductCard
              product={product}
              mobile
              labels={cardLabels}
              className={className}
              classButton={classButton}
              dir={dir}
            />
          </GridItem>
        ))}
      </Grid>
      {footer && (
        <Box w="100%" maxW={`${unique ? MOBILE_CARD_WIDTH : 2 * MOBILE_CARD_WIDTH + 16}px`} mx="auto" mt="50px">
          {footer}
        </Box>
      )}
    </Container>
  ) : (
    <Container
      minH={["auto", "auto", "auto", "400px"]}
      flexDir="column"
      alignItems="center"
      justifyContent="center"
      px={isLarge ? "200px" : "50px"}
      pt={[narrowTop, narrowTop, narrowTop, desktopTop]}
      pb={["120px", "120px", "120px", "80px"]}
    >
      <Flex
        w="100%"
        flexDirection="row"
        // When the cards don't fit on one row they go into a 2-column grid (an odd last card is centered).
        display={singleRow ? "flex" : "grid"}
        gridTemplateColumns={singleRow ? undefined : `repeat(2, ${CARD_WIDTH}px)`}
        // Cards open downwards, so they hang from the top of their row.
        alignItems="flex-start"
        justifyContent="space-evenly"
        columnGap={singleRow ? 0 : "60px"}
        // In the 2-column grid the next row's bottles stick up into the gap: leave room for them and the button.
        rowGap={singleRow ? 0 : `${Math.max(110, bottleOverflow + 70)}px`}
        maxW={rowMaxWidth}
        mx="auto"
      >
        {Products.map((product, index) => {
          const isFiberMask = product.Title === "FIBER MASK";
          const centeredAlone = !singleRow && Products.length % 2 === 1 && index === Products.length - 1;
          return (
            <React.Fragment key={product.Title}>
              <Box
                ml={isFiberMask && singleRow ? "40px" : ""}
                gridColumn={centeredAlone ? "1 / -1" : undefined}
                justifySelf={centeredAlone ? "center" : undefined}
              >
                <ProductCard
                  product={product}
                  mobile={false}
                  labels={cardLabels}
                  className={className}
                  classButton={classButton}
                  dir={dir}
                />
              </Box>
              {singleRow && index !== Products.length - 1 && (
                <Divider
                  orientation="vertical"
                  mx={4}
                  h="190px"
                  // Centered on the closed card (140px), so it doesn't move when a card opens.
                  alignSelf="flex-start"
                  mt="-25px"
                  color="black"
                  display={["none", "none", "none", "block"]}
                />
              )}
            </React.Fragment>
          );
        })}
      </Flex>
      {footer && (
        <Box w="100%" maxW="900px" mx="auto" mt="90px">
          {footer}
        </Box>
      )}
    </Container>
  );
};
