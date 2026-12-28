// Catalogue de référence de la refonte, validé par Lélé le 28/12/2026.
// Sert uniquement de source à l'outil d'import admin ; la boutique publique
// lit les produits actifs directement dans Firestore (voir use-catalog.ts).
export type Condition = 'Scellé' | 'Venant' | '2ème main';
export interface CatalogVariant { label: string; price: number | null; }
export interface CatalogProduct {
  name: string; slug: string; category: 'iphone'|'samsung'|'pixel'|'accessoires';
  condition: Condition; variants: CatalogVariant[]; image: string; stockNote: string;
}
export const CATEGORY_LABELS: Record<CatalogProduct['category'], string> = {
  iphone: 'iPhone', samsung: 'Samsung', pixel: 'Google Pixel', accessoires: 'Accessoires Apple',
};
export const CATALOG: CatalogProduct[] = [
  {
    "name": "iPhone 18 Pro Max",
    "slug": "iphone-18-pro-max",
    "category": "iphone",
    "condition": "Scellé",
    "variants": [
      {
        "label": "eSIM · 256 Go",
        "price": 920000
      },
      {
        "label": "eSIM · 512 Go",
        "price": 1050000
      },
      {
        "label": "eSIM · 1 To",
        "price": 1150000
      },
      {
        "label": "eSIM · 2 To",
        "price": 1250000
      }
    ],
    "image": "https://res.cloudinary.com/dm6yuokre/image/upload/v1795978412/IMG_0314_fkjcl9.jpg",
    "stockNote": "En stock"
  },
  {
    "name": "iPhone 18 Pro",
    "slug": "iphone-18-pro",
    "category": "iphone",
    "condition": "Scellé",
    "variants": [
      {
        "label": "eSIM · 256 Go",
        "price": 850000
      },
      {
        "label": "eSIM · 512 Go",
        "price": 970000
      },
      {
        "label": "eSIM · 1 To",
        "price": 1070000
      }
    ],
    "image": "https://res.cloudinary.com/dm6yuokre/image/upload/v1795978281/IMG_0314_gybpmu.jpg",
    "stockNote": "En stock"
  },
  {
    "name": "iPhone Duo",
    "slug": "iphone-duo",
    "category": "iphone",
    "condition": "Scellé",
    "variants": [
      {
        "label": "eSIM · 256 Go",
        "price": 1800000
      },
      {
        "label": "eSIM · 512 Go",
        "price": 2000000
      }
    ],
    "image": "https://res.cloudinary.com/dm6yuokre/image/upload/v1795978412/IMG_0314_fkjcl9.jpg",
    "stockNote": "En stock"
  },
  {
    "name": "iPhone 17 Pro Max",
    "slug": "iphone-17-pro-max",
    "category": "iphone",
    "condition": "Scellé",
    "variants": [
      {
        "label": "eSIM · 256 Go",
        "price": 830000
      },
      {
        "label": "eSIM · 512 Go",
        "price": null
      }
    ],
    "image": "https://res.cloudinary.com/dm6yuokre/image/upload/v1795978141/IMG_8152_awmxxb.jpg",
    "stockNote": "En stock"
  },
  {
    "name": "iPhone 17 Pro",
    "slug": "iphone-17-pro",
    "category": "iphone",
    "condition": "Scellé",
    "variants": [
      {
        "label": "eSIM · 256 Go",
        "price": 700000
      }
    ],
    "image": "https://res.cloudinary.com/dm6yuokre/image/upload/v1795978198/d3402bc9-7fb7-489d-806e-2bf47af74943_aruy5t.jpg",
    "stockNote": "En stock"
  },
  {
    "name": "iPhone Air",
    "slug": "iphone-air",
    "category": "iphone",
    "condition": "Scellé",
    "variants": [
      {
        "label": "eSIM · 256 Go",
        "price": 550000
      },
      {
        "label": "eSIM · 512 Go",
        "price": 650000
      }
    ],
    "image": "https://res.cloudinary.com/dm6yuokre/image/upload/v1795978669/cf028cda-ccfe-471b-bcc9-576e6df3f413_bvakvm.jpg",
    "stockNote": "En stock"
  },
  {
    "name": "iPhone 17",
    "slug": "iphone-17",
    "category": "iphone",
    "condition": "Scellé",
    "variants": [
      {
        "label": "eSIM · 256 Go",
        "price": 520000
      },
      {
        "label": "eSIM · 512 Go",
        "price": 620000
      }
    ],
    "image": "https://res.cloudinary.com/dm6yuokre/image/upload/v1795978198/d3402bc9-7fb7-489d-806e-2bf47af74943_aruy5t.jpg",
    "stockNote": "En stock"
  },
  {
    "name": "iPhone 17 Pro Max",
    "slug": "iphone-17-pro-max-venant",
    "category": "iphone",
    "condition": "Venant",
    "variants": [
      {
        "label": "eSIM · 256 Go",
        "price": 720000
      },
      {
        "label": "SIM physique · 256 Go",
        "price": 740000
      },
      {
        "label": "SIM physique · 512 Go",
        "price": 830000
      }
    ],
    "image": "https://res.cloudinary.com/dm6yuokre/image/upload/v1795978141/IMG_8152_awmxxb.jpg",
    "stockNote": "En stock"
  },
  {
    "name": "iPhone 17 Pro",
    "slug": "iphone-17-pro-venant",
    "category": "iphone",
    "condition": "Venant",
    "variants": [
      {
        "label": "eSIM · 256 Go",
        "price": 630000
      },
      {
        "label": "SIM physique · 256 Go",
        "price": 650000
      },
      {
        "label": "SIM physique · 512 Go",
        "price": 740000
      }
    ],
    "image": "https://res.cloudinary.com/dm6yuokre/image/upload/v1795978198/d3402bc9-7fb7-489d-806e-2bf47af74943_aruy5t.jpg",
    "stockNote": "En stock"
  },
  {
    "name": "iPhone Air",
    "slug": "iphone-air-venant",
    "category": "iphone",
    "condition": "Venant",
    "variants": [
      {
        "label": "eSIM · 256 Go",
        "price": 500000
      },
      {
        "label": "eSIM · 512 Go",
        "price": 600000
      }
    ],
    "image": "https://res.cloudinary.com/dm6yuokre/image/upload/v1795978669/cf028cda-ccfe-471b-bcc9-576e6df3f413_bvakvm.jpg",
    "stockNote": "En stock"
  },
  {
    "name": "iPhone 17",
    "slug": "iphone-17-venant",
    "category": "iphone",
    "condition": "Venant",
    "variants": [
      {
        "label": "eSIM · 256 Go",
        "price": 480000
      },
      {
        "label": "SIM physique · 256 Go",
        "price": 500000
      },
      {
        "label": "SIM physique · 512 Go",
        "price": 600000
      }
    ],
    "image": "https://res.cloudinary.com/dm6yuokre/image/upload/v1795978198/d3402bc9-7fb7-489d-806e-2bf47af74943_aruy5t.jpg",
    "stockNote": "En stock"
  },
  {
    "name": "iPhone 16 Pro Max",
    "slug": "iphone-16-pro-max",
    "category": "iphone",
    "condition": "Venant",
    "variants": [
      {
        "label": "eSIM · 256 Go",
        "price": 480000
      },
      {
        "label": "SIM physique · 256 Go",
        "price": 540000
      },
      {
        "label": "SIM physique · 512 Go",
        "price": 620000
      }
    ],
    "image": "https://res.cloudinary.com/dm6yuokre/image/upload/v1778813152/iphones/cfba4w4fw0iv3khi68d1.png",
    "stockNote": "En stock"
  },
  {
    "name": "iPhone 16 Pro",
    "slug": "iphone-16-pro",
    "category": "iphone",
    "condition": "Venant",
    "variants": [
      {
        "label": "128 Go",
        "price": 470000
      },
      {
        "label": "256 Go",
        "price": 490000
      }
    ],
    "image": "https://res.cloudinary.com/dm6yuokre/image/upload/v1778813150/iphones/yovgjmwgbytxs6opvner.png",
    "stockNote": "En stock"
  },
  {
    "name": "iPhone 16",
    "slug": "iphone-16",
    "category": "iphone",
    "condition": "Venant",
    "variants": [
      {
        "label": "128 Go",
        "price": 370000
      },
      {
        "label": "256 Go",
        "price": 400000
      }
    ],
    "image": "https://res.cloudinary.com/dm6yuokre/image/upload/v1785018396/16_plus_zpmx6q_dp8ra6.png",
    "stockNote": "En stock"
  },
  {
    "name": "iPhone 15 Pro Max",
    "slug": "iphone-15-pro-max",
    "category": "iphone",
    "condition": "Venant",
    "variants": [
      {
        "label": "256 Go",
        "price": 420000
      }
    ],
    "image": "https://res.cloudinary.com/dm6yuokre/image/upload/v1795978833/c72c5795-e44c-45bb-9685-eb79f2025cbb_pojjnv.jpg",
    "stockNote": "En stock"
  },
  {
    "name": "iPhone 15 Pro",
    "slug": "iphone-15-pro",
    "category": "iphone",
    "condition": "Venant",
    "variants": [
      {
        "label": "128 Go",
        "price": 370000
      },
      {
        "label": "256 Go",
        "price": 390000
      }
    ],
    "image": "https://res.cloudinary.com/dm6yuokre/image/upload/v1795979254/c6e583e4-ca65-4bce-852b-0835d3f17811_skw8la.jpg",
    "stockNote": "En stock"
  },
  {
    "name": "iPhone 15",
    "slug": "iphone-15",
    "category": "iphone",
    "condition": "Venant",
    "variants": [
      {
        "label": "128 Go",
        "price": 270000
      },
      {
        "label": "256 Go",
        "price": 290000
      }
    ],
    "image": "https://res.cloudinary.com/dm6yuokre/image/upload/v1795979320/22b5d780-3667-4a54-89c6-e85281547721_ag62tm.jpg",
    "stockNote": "En stock"
  },
  {
    "name": "iPhone 14 Pro Max",
    "slug": "iphone-14-pro-max",
    "category": "iphone",
    "condition": "Venant",
    "variants": [
      {
        "label": "128 Go",
        "price": 320000
      },
      {
        "label": "256 Go",
        "price": 350000
      }
    ],
    "image": "https://res.cloudinary.com/dm6yuokre/image/upload/v1778813137/iphones/nhg56qmvsj8i1ibvmbap.png",
    "stockNote": "En stock"
  },
  {
    "name": "iPhone 14 Pro",
    "slug": "iphone-14-pro",
    "category": "iphone",
    "condition": "Venant",
    "variants": [
      {
        "label": "128 Go",
        "price": 285000
      },
      {
        "label": "256 Go",
        "price": 300000
      }
    ],
    "image": "https://res.cloudinary.com/dm6yuokre/image/upload/v1785018637/14_pro_Max_tu0lux_nuk3qo.png",
    "stockNote": "En stock"
  },
  {
    "name": "iPhone 14 Plus",
    "slug": "iphone-14-plus",
    "category": "iphone",
    "condition": "Venant",
    "variants": [
      {
        "label": "128 Go",
        "price": 270000
      },
      {
        "label": "256 Go",
        "price": 290000
      }
    ],
    "image": "https://res.cloudinary.com/dm6yuokre/image/upload/v1785018903/copy_of_14_plus_ao9j0s_nyywup.png",
    "stockNote": "En stock"
  },
  {
    "name": "iPhone 14",
    "slug": "iphone-14",
    "category": "iphone",
    "condition": "Venant",
    "variants": [
      {
        "label": "128 Go",
        "price": 200000
      },
      {
        "label": "256 Go",
        "price": 220000
      }
    ],
    "image": "https://res.cloudinary.com/dm6yuokre/image/upload/v1785018903/copy_of_14_plus_ao9j0s_nyywup.png",
    "stockNote": "En stock"
  },
  {
    "name": "iPhone 13 Pro Max",
    "slug": "iphone-13-pro-max",
    "category": "iphone",
    "condition": "Venant",
    "variants": [
      {
        "label": "128 Go",
        "price": 270000
      },
      {
        "label": "256 Go",
        "price": 290000
      }
    ],
    "image": "https://res.cloudinary.com/dm6yuokre/image/upload/v1778813133/iphones/lwitssgyxapf0obab3er.jpg",
    "stockNote": "En stock"
  },
  {
    "name": "iPhone 13 Pro",
    "slug": "iphone-13-pro",
    "category": "iphone",
    "condition": "Venant",
    "variants": [
      {
        "label": "128 Go",
        "price": 235000
      },
      {
        "label": "256 Go",
        "price": 250000
      }
    ],
    "image": "https://res.cloudinary.com/dm6yuokre/image/upload/v1778813132/iphones/j3xj3tpjmkxdrpwgualo.jpg",
    "stockNote": "En stock"
  },
  {
    "name": "iPhone 13",
    "slug": "iphone-13",
    "category": "iphone",
    "condition": "Venant",
    "variants": [
      {
        "label": "128 Go",
        "price": 170000
      },
      {
        "label": "256 Go",
        "price": 195000
      }
    ],
    "image": "https://res.cloudinary.com/dm6yuokre/image/upload/v1795978251/IMG_7204_bsq5hf.jpg",
    "stockNote": "En stock"
  },
  {
    "name": "iPhone 12 Pro Max",
    "slug": "iphone-12-pro-max",
    "category": "iphone",
    "condition": "Venant",
    "variants": [
      {
        "label": "128 Go",
        "price": 200000
      },
      {
        "label": "256 Go",
        "price": 220000
      }
    ],
    "image": "https://res.cloudinary.com/dm6yuokre/image/upload/v1778813127/iphones/asxaa9i4w7n6ubwonlai.webp",
    "stockNote": "En stock"
  },
  {
    "name": "iPhone 12 Pro",
    "slug": "iphone-12-pro",
    "category": "iphone",
    "condition": "Venant",
    "variants": [
      {
        "label": "128 Go",
        "price": 165000
      },
      {
        "label": "256 Go",
        "price": 185000
      }
    ],
    "image": "https://res.cloudinary.com/dm6yuokre/image/upload/v1795978590/IMG_9873_tmo4yi.jpg",
    "stockNote": "En stock"
  },
  {
    "name": "iPhone 12",
    "slug": "iphone-12",
    "category": "iphone",
    "condition": "Venant",
    "variants": [
      {
        "label": "64 Go",
        "price": 125000
      },
      {
        "label": "128 Go",
        "price": 140000
      }
    ],
    "image": "https://res.cloudinary.com/dm6yuokre/image/upload/v1795978720/97959ae7-0830-4dab-aad2-bb5e23bfa1d3_cyblur.jpg",
    "stockNote": "En stock"
  },
  {
    "name": "iPhone 11 Pro Max",
    "slug": "iphone-11-pro-max",
    "category": "iphone",
    "condition": "Venant",
    "variants": [
      {
        "label": "64 Go",
        "price": 140000
      },
      {
        "label": "256 Go",
        "price": 160000
      }
    ],
    "image": "https://res.cloudinary.com/dm6yuokre/image/upload/v1785021903/12bleu-600x600-removebg-preview_mtqzfb.png",
    "stockNote": "En stock"
  },
  {
    "name": "iPhone 11 Pro",
    "slug": "iphone-11-pro",
    "category": "iphone",
    "condition": "Venant",
    "variants": [
      {
        "label": "64 Go",
        "price": 135000
      },
      {
        "label": "256 Go",
        "price": 150000
      }
    ],
    "image": "https://res.cloudinary.com/dm6yuokre/image/upload/v1785020817/08BhEUzdAdQQEMNeS1Xr9YgMfULglmT6gzBJEBll-removebg-preview_jqqywp.png",
    "stockNote": "En stock"
  },
  {
    "name": "iPhone 11",
    "slug": "iphone-11",
    "category": "iphone",
    "condition": "Venant",
    "variants": [
      {
        "label": "64 Go",
        "price": 110000
      },
      {
        "label": "128 Go",
        "price": 120000
      }
    ],
    "image": "https://res.cloudinary.com/dm6yuokre/image/upload/v1795978786/71f324e6-111c-48c5-9c63-500ecef5699f_morvaa.jpg",
    "stockNote": "En stock"
  },
  {
    "name": "iPhone XR",
    "slug": "iphone-xr",
    "category": "iphone",
    "condition": "Venant",
    "variants": [
      {
        "label": "64 Go",
        "price": 85000
      },
      {
        "label": "128 Go",
        "price": 95000
      }
    ],
    "image": "https://res.cloudinary.com/dm6yuokre/image/upload/v1795978555/841145b2-1ad6-49a3-8073-2137f2ad0c91_cjgs4g.jpg",
    "stockNote": "En stock"
  },
  {
    "name": "Galaxy S26 Ultra",
    "slug": "galaxy-s26-ultra",
    "category": "samsung",
    "condition": "Scellé",
    "variants": [
      {
        "label": "256 Go",
        "price": 670000
      }
    ],
    "image": "https://res.cloudinary.com/dm6yuokre/image/upload/v1798492118/01-galaxy-s26-ultra_c2aybd.png",
    "stockNote": "En stock"
  },
  {
    "name": "Galaxy Z Fold 7",
    "slug": "galaxy-z-fold-7",
    "category": "samsung",
    "condition": "Scellé",
    "variants": [
      {
        "label": "256 Go",
        "price": 750000
      }
    ],
    "image": "https://res.cloudinary.com/dm6yuokre/image/upload/v1798492119/02-galaxy-z-fold-7_qkhky6.jpg",
    "stockNote": "En stock"
  },
  {
    "name": "Galaxy Z Fold 4",
    "slug": "galaxy-z-fold-4",
    "category": "samsung",
    "condition": "Venant",
    "variants": [
      {
        "label": "256 Go",
        "price": 300000
      }
    ],
    "image": "https://res.cloudinary.com/dm6yuokre/image/upload/v1798492120/03-galaxy-z-fold-4_dpgton.jpg",
    "stockNote": "En stock"
  },
  {
    "name": "Galaxy S25 Ultra",
    "slug": "galaxy-s25-ultra",
    "category": "samsung",
    "condition": "Venant",
    "variants": [
      {
        "label": "256 Go",
        "price": 550000
      }
    ],
    "image": "https://res.cloudinary.com/dm6yuokre/image/upload/v1798492122/04-galaxy-s25-ultra_ouqqfk.png",
    "stockNote": "En stock"
  },
  {
    "name": "Galaxy S22 Ultra",
    "slug": "galaxy-s22-ultra",
    "category": "samsung",
    "condition": "Venant",
    "variants": [
      {
        "label": "128 Go",
        "price": 230000
      },
      {
        "label": "256 Go",
        "price": 250000
      },
      {
        "label": "512 Go",
        "price": 285000
      }
    ],
    "image": "https://res.cloudinary.com/dm6yuokre/image/upload/v1798492124/05-galaxy-s22-ultra_d0u99t.png",
    "stockNote": "En stock"
  },
  {
    "name": "Pixel 10 Pro",
    "slug": "pixel-10-pro",
    "category": "pixel",
    "condition": "Venant",
    "variants": [
      {
        "label": "256 Go",
        "price": 450000
      }
    ],
    "image": "https://res.cloudinary.com/dm6yuokre/image/upload/v1798492125/06-pixel-10-pro_pyjsid.png",
    "stockNote": "Plus que 2"
  },
  {
    "name": "AirPods Pro 2",
    "slug": "airpods-pro-2",
    "category": "accessoires",
    "condition": "Scellé",
    "variants": [
      {
        "label": "Standard",
        "price": 120000
      }
    ],
    "image": "https://res.cloudinary.com/dm6yuokre/image/upload/v1798492127/07-airpods-pro-2_uhfwlt.jpg",
    "stockNote": "En stock"
  },
  {
    "name": "AirPods 4",
    "slug": "airpods-4",
    "category": "accessoires",
    "condition": "Scellé",
    "variants": [
      {
        "label": "Standard",
        "price": 85000
      }
    ],
    "image": "https://res.cloudinary.com/dm6yuokre/image/upload/v1798492128/08-airpods-4_uyywcm.jpg",
    "stockNote": "En stock"
  },
  {
    "name": "Apple Watch Series 8",
    "slug": "apple-watch-series-8",
    "category": "accessoires",
    "condition": "Venant",
    "variants": [
      {
        "label": "41 mm",
        "price": 110000
      },
      {
        "label": "45 mm",
        "price": 125000
      }
    ],
    "image": "https://res.cloudinary.com/dm6yuokre/image/upload/v1798492129/09-apple-watch-series-8_zzdjc6.jpg",
    "stockNote": "Plus que 2"
  }
];
export const minPrice = (p: CatalogProduct) => Math.min(...p.variants.filter(v=>v.price).map(v=>v.price as number));
export const formatFCFA = (n: number) => n.toLocaleString('fr-FR') + ' FCFA';
export const WHATSAPP_NUMBER = '221781395893';
