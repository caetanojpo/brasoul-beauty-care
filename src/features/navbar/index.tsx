"use client";
import React from "react";
import {
    Box,
    Drawer,
    DrawerBody,
    DrawerContent,
    DrawerHeader,
    DrawerOverlay,
    Flex,
    List,
    ListItem,
    Text,
    useDisclosure,
} from "@chakra-ui/react";
import fingerPrint from "@/assets/images/icons/fingerprint-map-digital.png";
import Image from "next/image";
import {Link} from "../../components/patterns/Link";
import {Icon} from "@iconify/react";
import NavLinks from "./components/navLinks/index";
import GradientText from "@/components/typography/GradientText/indext";
import {Container} from "@/components/Container";
import {useLanguage} from "@/common/provider/language/languageProvider";
import LanguageSwitcher from "@/components/LanguageSwitcher";
import {copywriting} from "@/data/copywriting";

type TNavLinks = {
    title: string;
    link: string;
    divider: boolean;
};

export const Navbar = () => {
    const {isOpen, onOpen, onClose} = useDisclosure();
    const {language, setLanguage} = useLanguage();
    const { navbar, a11y } = copywriting[language as keyof typeof copywriting] || copywriting["en"];


    const navLinks: TNavLinks[] = [
        {title: navbar.home, link: "#inicio", divider: true},
        {title: navbar.about, link: "#about", divider: true},
        {
            title: navbar.products,
            link: "#products",
            divider: true,
        },
        {
            title: navbar.contact,
            link: "#contact",
            divider: false,
        },
    ];

    return (
        <Container position={"fixed"} zIndex="900">
            <Flex
                as="header"
                w="100%"
                h="10vh"
                align="center"
                justify="space-between"
                padding="2rem"
                bg="white"
            >
                <Flex h="100%" w="20%" justify="space-evenly" align="center" ml={{base: '0rem', lg: '0px'}}>
                    <Flex display={{base: 'flex', xl: 'flex'}} h="80%" align="center" justify="center"
                          position="relative">
                        <Image
                            width={40}
                            src={fingerPrint}
                            alt="Imagem do mapa do Brasil, na cor dourada. O mapa é marcado por uma digital de dedo"
                        />
                    </Flex>
                    <Flex display={{base: 'none', lg: 'flex'}}>
                        <GradientText as={"p"} title="BRASOUL"/>

                    </Flex>
                </Flex>
                <Flex
                    display={{base: `none`, xl: `flex`}}
                    as={"nav"}
                    w={{lg: "55%", '2xl': '50%'}}
                    paddingTop={`2rem`}
                >
                    <List
                        display={{base: isOpen ? "flex" : "none", xl: "flex"}}
                        w={{base: isOpen ? "90%" : "", lg: "90%"}}
                        justifyContent={"space-around"}
                        alignItems={"flex-end"}
                    >
                        {navLinks.map((link, id) => (
                            <Link key={id} href={link.link}>
                                <ListItem
                                    w="100%"
                                    borderRight={link.divider ? "1px solid" : ""}
                                    borderColor={"lineLight"}
                                    lineHeight={"1"}
                                    transition={"ease-in-out 0.1s"}
                                    _hover={{color: "textHighlight", fontWeight: "bold"}}
                                >
                                    <Text textTransform={"uppercase"} fontSize={"1.4rem"}>
                                        {link.title}
                                    </Text>
                                </ListItem>
                            </Link>
                        ))}
                        <ListItem w={{xl:"18%", '2xl':"12%"}}>
                            <LanguageSwitcher />
                        </ListItem>
                    </List>
                </Flex>
                <Flex
                    display={{base: "flex", xl: "none"}}
                    w={{base: "20%", lg: "100%"}}
                    zIndex={50}
                    fontSize={"2em"}
                    justifyContent={"flex-end"}
                    _hover={{textColor: "textHighlight"}}
                >
                    <Box
                        as="button"
                        type="button"
                        display="flex"
                        cursor={"pointer"}
                        aria-label={a11y.openMenu}
                        aria-expanded={isOpen}
                        onClick={onOpen}
                    >
                        <Icon icon={isOpen ? "tabler:x" : "ion:menu"} aria-hidden="true"/>
                    </Box>
                </Flex>
            </Flex>
            <Drawer placement={`left`} onClose={onClose} isOpen={isOpen}>
                <DrawerOverlay/>
                <DrawerContent>
                    <DrawerHeader borderBottomWidth="1px">
                        {" "}
                        <Flex display={{base: "flex"}} w="100%" justify={"center"}>
                            <GradientText as={"p"} title="BRASOUL"/>
                        </Flex>
                    </DrawerHeader>
                    <DrawerBody>
                        <NavLinks isOpen={isOpen} links={navLinks}/>
                    </DrawerBody>
                </DrawerContent>
            </Drawer>
        </Container>
    );
};
