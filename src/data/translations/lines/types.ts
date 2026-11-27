export interface LineStep {
    name: string;
    role?: string;
    text: string;
}

export interface LineCopy {
    subtitle: string;
    paragraphs: string[];
    steps?: LineStep[];
    closing?: string;
    cards: Record<string, string>;
}

export interface LinesCopy {
    learn: string;
    /** WhatsApp message; {line} is replaced by the line name */
    ctaLine: string;
    /** WhatsApp message; {product} and {line} are replaced */
    ctaProduct: string;
    /** Label of the button that closes an open product card */
    close: string;
    /** Label of the WhatsApp button inside an open product card */
    whatsapp: string;
    regener: LineCopy;
    renew: LineCopy;
    cure: LineCopy;
    booster: LineCopy;
}
