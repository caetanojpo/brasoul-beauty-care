"use client";
import {ProductLine} from "./ProductLine";

import regenerBanner from "/src/assets/images/banners/regenerLine.png";
import regenerBannerMobile from "/src/assets/images/banners/regenerLine-mobile.png";
import renewBanner from "/src/assets/images/banners/renewLine.png";
import renewBannerMobile from "/src/assets/images/banners/renewLine-mobile.png";
import cureBanner from "/src/assets/images/banners/cureLine.png";
import cureBannerMobile from "/src/assets/images/banners/cureLine-mobile.png";
import boosterBanner from "/src/assets/images/banners/boosterLine.png";
import boosterBannerMobile from "/src/assets/images/banners/boosterLine-mobile.png";

import innerSmooth from "/src/assets/images/products/regener/innerSmooth.png";
import innerBlonde from "/src/assets/images/products/regener/innerBlonde.png";

import revitalizingShampoo from "/src/assets/images/products/renew/revitalizingShampoo.png";
import porositySealer from "/src/assets/images/products/renew/porositySealer.png";
import infuseHealer from "/src/assets/images/products/renew/infuseHealer.png";
import ultimateLuxeOil from "/src/assets/images/products/renew/ultimateLuxeOil.png";

import detoxShampoo from "/src/assets/images/products/cure/detoxShampoo.png";
import phBalancer from "/src/assets/images/products/cure/phBalancer.png";
import therapyMask from "/src/assets/images/products/cure/therapyMask.png";
import growTonic from "/src/assets/images/products/cure/growTonic.png";

import hydration from "/src/assets/images/products/booster/hydration.png";
import nutrition from "/src/assets/images/products/booster/nutrition.png";
import reconstruction from "/src/assets/images/products/booster/reconstruction.png";

// Sizes keep each photo's aspect ratio: [mobile, desktop]
const BOTTLE = {width: ["40px", "65px"], height: ["130px", "250px"]} as const;
const SLIM = {width: ["45px", "80px"], height: ["130px", "250px"]} as const;
const REGENER = {width: ["38px", "74px"], height: ["130px", "250px"]} as const;

export const RegenerLine = () => (
    <ProductLine
        lineKey="regener"
        name="Regener"
        accent="gold"
        bannerParagraphs={2}
        banner={regenerBanner}
        mobileBanner={regenerBannerMobile}
        products={[
          {title: "INNER SMOOTH", card: "innerSmooth", src: innerSmooth, ...copy(REGENER)},
          {title: "INNER BLONDE", card: "innerBlonde", src: innerBlonde, ...copy(REGENER)},
        ]}
    />
);

export const RenewLine = () => (
    <ProductLine
        lineKey="renew"
        name="Renew"
        accent="pink"
        banner={renewBanner}
        mobileBanner={renewBannerMobile}
        products={[
          {title: "REVITALIZING SHAMPOO", card: "shampoo", src: revitalizingShampoo, ...copy(BOTTLE)},
          {title: "POROSITY SEALER", card: "sealer", src: porositySealer, ...copy(BOTTLE)},
          {title: "INFUSE HEALER", card: "healer", src: infuseHealer, ...copy(BOTTLE)},
          {title: "ULTIMATE LUXE OIL", card: "oil", src: ultimateLuxeOil, width: ["40px", "70px"], height: ["120px", "210px"]},
        ]}
    />
);

export const CureLine = () => (
    <ProductLine
        lineKey="cure"
        name="Cure"
        accent="gold"
        banner={cureBanner}
        mobileBanner={cureBannerMobile}
        products={[
          {title: "DETOX SHAMPOO", card: "shampoo", src: detoxShampoo, ...copy(BOTTLE)},
          {title: "PH BALANCER", card: "balancer", src: phBalancer, ...copy(BOTTLE)},
          {
            title: "THERAPY MASK",
            card: "mask",
            src: therapyMask,
            width: ["72px", "160px"],
            height: ["54px", "119px"],
            horizontal: true,
          },
          {title: "GROW TONIC", card: "tonic", src: growTonic, width: ["40px", "60px"], height: ["117px", "175px"]},
        ]}
    />
);

export const BoosterLine = () => (
    <ProductLine
        lineKey="booster"
        name="Booster"
        accent="pink"
        banner={boosterBanner}
        mobileBanner={boosterBannerMobile}
        products={[
          {title: "HYDRATION", card: "hydration", src: hydration, ...copy(SLIM)},
          {title: "NUTRITION", card: "nutrition", src: nutrition, ...copy(SLIM)},
          {title: "RECONSTRUCTION", card: "reconstruction", src: reconstruction, ...copy(SLIM)},
        ]}
    />
);

function copy(size: { readonly width: readonly [string, string]; readonly height: readonly [string, string] }) {
  return {width: [...size.width] as [string, string], height: [...size.height] as [string, string]};
}
