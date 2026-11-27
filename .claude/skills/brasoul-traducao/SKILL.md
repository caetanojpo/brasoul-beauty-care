---
name: brasoul-traducao
description: Use ao criar, alterar ou traduzir qualquer texto do site Brasoul Beauty Care (PT, EN, ES, FR, AR) — banners, cards de produto, textos das linhas, CTAs e mensagens de WhatsApp. Garante tradução técnica de haircare, nunca literal, e que os 5 idiomas sejam atualizados juntos.
---

# Tradução de textos — Brasoul Beauty Care

Orientação do cliente: a tradução precisa ser **técnica e fazer sentido no idioma**. A IA costuma traduzir ao pé da letra ou com vocabulário comum, e o resultado fica sem sentido técnico. Use sempre o vocabulário que marcas profissionais de haircare e cabeleireiros usam em cada idioma.

## Onde ficam os textos

| O quê | Arquivos |
|---|---|
| Textos gerais e das linhas antigas (Radiant, Sublime, Daily Glow) | `src/data/translations/{portuguesBr,englishUSA,spanish,french,arabicKSA}.ts` |
| Linhas novas (Regener, Renew, Cure, Booster) | `src/data/translations/lines/{pt,en,es,fr,ar}.ts` (tipos em `lines/types.ts`) |
| Mapa idioma → arquivo | `src/data/copywriting.ts` (`br`, `en`, `es`, `fr`, `ar`) |

Nenhum texto visível deve ficar fixo no componente. Se encontrar um (por exemplo, `Description: "..."` em `src/features/**`), mova para os arquivos de tradução.

## Regras

1. **Sempre os 5 idiomas juntos.** Toda mudança de texto em PT vale para EN, ES, FR e AR na mesma alteração. Rode `npx tsc --noEmit -p .`: as chaves de `lines/` são tipadas, e uma chave faltando quebra o typecheck.
2. **Termo técnico, não literal.** Antes de traduzir um termo de haircare, pense em como uma marca profissional daquele idioma escreve no rótulo. Veja o glossário abaixo e mantenha a consistência com ele.
3. **Nomes de produto e de tratamento não se traduzem:** Inner Smooth, Inner Blonde, Revitalizing Shampoo, Porosity Sealer, Infuse Healer, Ultimate Luxe Oil, Detox Shampoo, pH Balancer, Therapy Mask, Grow Tonic, Absolute Smooth, BB Cream, Btx Organic, Aminoplastia (inclusive "Aminoplastia Express"), nomes das linhas.
4. **Ingredientes** seguem o nome usado em cosméticos no idioma (ex.: manteiga de karité → shea butter / manteca de karité / beurre de karité / زبدة الشيا). Ativos amazônicos mantêm o nome (cupuaçu, patauá, açaí).
5. **Números:** decimal com vírgula em PT/ES/FR (`pH 4,5–6`) e com ponto em EN/AR (`pH 4.5–6`). Use o travessão curto `–` em faixas.
6. **Árabe (KSA):** texto RTL. Os componentes das linhas novas já aplicam `dir="rtl"`, e quem cria um componente novo deve fazer o mesmo. Nomes de produto e marcas ficam em caracteres latinos.
7. **Quebra de linha num rótulo curto** (cards): use `\n` dentro da string. O card renderiza com `white-space: pre-line`.
8. **CTAs de WhatsApp:** sigam os modelos `ctaLine` e `ctaProduct` de `lines/*.ts` ("Olá! Estou interessado(a) no produto {product}, da linha {line}.").
9. **Na dúvida, sinalize.** Se um termo não tem equivalente técnico claro num idioma, escolha o mais usado no mercado e avise o usuário na resposta, para revisão com o cliente.

## Glossário (mantenha consistente)

| PT | EN | ES | FR | AR |
|---|---|---|---|---|
| fios / fibra capilar | hair / hair fiber | cabello / fibra capilar | cheveux / fibre capillaire | الشعر / ألياف الشعر |
| frizz / antifrizz | frizz / anti-frizz | frizz / antifrizz | frisottis / anti-frisottis | الهيشان / مضاد للهيشان |
| cutículas (selar) | cuticle (seal) | cutícula (sellar) | cuticules (refermer) | طبقة الكيوتيكل (إغلاق) |
| porosidade / poroso | porosity / porous | porosidad / poroso | porosité / poreux | المسامية / مسامي |
| elasticidade excessiva | over-elasticity / excessive elasticity | elasticidad excesiva | élasticité excessive | مرونة مفرطة |
| alinhamento térmico | thermal smoothing | alisado térmico | lissage thermique | فرد حراري |
| acidificante | acidifier / acidifying sealer | acidificante | acidifiant | محمّض |
| reposição de massa / lipídios | replenish hair mass / lipids | reponer masa capilar / lípidos | reconstituer la masse capillaire / les lipides | تعويض كتلة الشعر / الدهون |
| couro cabeludo | scalp | cuero cabelludo | cuir chevelu | فروة الرأس |
| hidratação / nutrição / reconstrução | hydration / nutrition / reconstruction | hidratación / nutrición / reconstrucción | hydratation / nutrition / reconstruction | الترطيب / التغذية / إعادة البناء |
| cabelos loiros | blonde hair | cabello rubio | cheveux blonds | الشعر الأشقر |
| quebra (resistência à) | breakage (resistance to) | quiebre (resistencia al) | casse (résistance à la) | التقصف (مقاومة) |
| máscara líquida | liquid mask | mascarilla líquida | masque liquide | ماسك سائل |
| tônico capilar | scalp tonic | tónico capilar | tonique capillaire | تونيك لفروة الرأس |

Erros a evitar: "fios" → "threads"; "hairs" no plural em inglês (use "hair"); "mascara" sem acento em ES (é "mascarilla"); "anti-frizz" em francês (o termo é "anti-frisottis").

## Checklist ao terminar

- [ ] A mudança está nos 5 idiomas.
- [ ] Os termos batem com o glossário. Adicione aqui os termos novos que surgirem.
- [ ] O typecheck passa.
- [ ] Conferiu no navegador ao menos PT e o idioma mais longo (FR), porque o texto pode não caber em cards e banners.
- [ ] Avisou o usuário sobre os termos que ficaram em dúvida.
