export const whatsappLink = (telephone: string, message: string) =>
    `https://api.whatsapp.com/send?phone=${telephone}&text=${encodeURIComponent(message)}`;

export const fillTemplate = (template: string, values: Record<string, string>) =>
    Object.entries(values).reduce((text, [key, value]) => text.split(`{${key}}`).join(value), template);
