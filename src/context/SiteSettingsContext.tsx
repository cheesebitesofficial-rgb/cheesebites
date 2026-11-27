import React, { createContext, useContext, useState, useEffect } from 'react';
import { RESTAURANT_INFO } from '../data/menuData';

export interface BrandSettings {
  logoUrl: string;
  brandName: string;
  brandHighlight: string;
  tagline: string;
}

export interface AnnouncementSettings {
  enabled: boolean;
  text: string;
  badge: string;
  linkText?: string;
  linkUrl?: string;
}

export interface HeroSettings {
  badge: string;
  headline1: string;
  headline2: string;
  subtitle: string;
  btn1Text: string;
  btn1Link: string;
  btn2Text: string;
  btn2Link: string;
  pizzaImage: string;
  pizzaTag: string;
}

export interface CampaignSettings {
  badge: string;
  title1: string;
  title2: string;
  desc: string;
  ctaText: string;
  ctaLink: string;
}

export interface AboutSettings {
  badge: string;
  heading1: string;
  heading2: string;
  desc: string;
  heroImage: string;
  heroTag: string;
  storyBadge: string;
  storyHeading: string;
  storyText1: string;
  storyText2: string;
  stat1Value: string;
  stat1Label: string;
  stat2Value: string;
  stat2Label: string;
  stat3Value: string;
  stat3Label: string;
}

export interface FooterSettings {
  desc: string;
  copyrightText: string;
  instagram: string;
  facebook: string;
  tiktok: string;
  youtube: string;
}

export interface StoreInfoSettings {
  isOpen: boolean;
  closedNotice: string;
  phone: string;
  whatsapp: string;
  hours: string;
  address: string;
  deliveryFee: number;
  freeDeliveryThreshold: number;
  minOrder: number;
}

export interface FullSiteSettings {
  brand: BrandSettings;
  announcement: AnnouncementSettings;
  hero: HeroSettings;
  campaign: CampaignSettings;
  about: AboutSettings;
  footer: FooterSettings;
  storeInfo: StoreInfoSettings;
}

interface SiteSettingsContextType {
  brand: BrandSettings;
  announcement: AnnouncementSettings;
  hero: HeroSettings;
  campaign: CampaignSettings;
  about: AboutSettings;
  footer: FooterSettings;
  storeInfo: StoreInfoSettings;
  updateBrand: (partial: Partial<BrandSettings>) => void;
  updateAnnouncement: (partial: Partial<AnnouncementSettings>) => void;
  updateHero: (partial: Partial<HeroSettings>) => void;
  updateCampaign: (partial: Partial<CampaignSettings>) => void;
  updateAbout: (partial: Partial<AboutSettings>) => void;
  updateFooter: (partial: Partial<FooterSettings>) => void;
  updateStoreInfo: (partial: Partial<StoreInfoSettings>) => void;
  updateAllSettings: (full: Partial<FullSiteSettings>) => void;
  resetSiteSettings: () => void;
}

const normalizeWebpPath = (url?: string) =>
  url && url.startsWith('/') ? url.replace(/\.(png|jpe?g)$/i, '.webp') : url;

const SETTINGS_KEY = 'cheese_bites_full_cms_settings_v3';

export const DEFAULT_BRAND: BrandSettings = {
  logoUrl: '/logo.webp',
  brandName: 'CHEESE',
  brandHighlight: 'BITES',
  tagline: 'تازہ۔ پنیری۔ لذیذ۔',
};

export const DEFAULT_ANNOUNCEMENT: AnnouncementSettings = {
  enabled: true,
  badge: 'خصوصی آفر',
  text: '2,000 روپے سے زائد کے آرڈر پر مفت ڈیلیوری! گرما گرم تازہ بیک شدہ، اضافی چیز۔',
  linkText: 'مینو دیکھیں',
  linkUrl: '/menu',
};

export const DEFAULT_HERO: HeroSettings = {
  badge: '🔥 تازہ اور گرما گرم اوون سے',
  headline1: 'اصل چیز کی طلب ہے؟',
  headline2: 'شاندار پیزا کا مزہ لیں',
  subtitle: '100% اصل موزاریلا چیز، روزانہ تازہ گوندھا ہوا آٹا، اور اسلام آباد کے پیزا لورز کے لیے زبردست ذائقے۔',
  btn1Text: 'ابھی آرڈر کریں',
  btn1Link: '/menu',
  btn2Text: 'مینو دیکھیں',
  btn2Link: '/menu',
  pizzaImage: '/images/hero-pizza-user.webp',
  pizzaTag: 'کراؤن کرسٹ پیزا',
};

export const DEFAULT_CAMPAIGN: CampaignSettings = {
  badge: 'خصوصی مہم ڈیل',
  title1: 'دی بِگ',
  title2: 'فلیکس',
  desc: 'ہماری شاندار فیملی ڈیل کے ساتھ خوشیاں دوبالا کریں — بڑے پیزا، کرسپی سائیڈز اور کولڈ ڈرنکس۔',
  ctaText: 'دی بِگ فلیکس لیں',
  ctaLink: '/deals',
};

export const DEFAULT_ABOUT: AboutSettings = {
  badge: 'CHEESE BITES کے بارے میں',
  heading1: 'عمدہ کھانا۔ بہترین ذائقہ۔',
  heading2: 'ناقابل فراموش مزہ۔',
  desc: 'Cheese Bites میں ہر لقمہ لذیذ ذائقوں، معیاری اجزاء اور بہترین کھانے کے جذبے کا سنگم ہے۔',
  heroImage: '/images/about/about-pizza.webp',
  heroTag: 'خاص پنیری پیزا',
  storyBadge: 'ہماری کہانی',
  storyHeading: 'ہم ہر کھانا خلوص اور اصل اجزاء سے تیار کرتے ہیں',
  storyText1: 'ہمارے خاص ٹماٹر ساس اور اٹالین جڑی بوٹیوں سے لے کر، آہستہ خمیر کیے گئے آٹے اور 100% خالص موزاریلا چیز تک — ہم معیار پر کوئی سمجھوتہ نہیں کرتے۔',
  storyText2: 'ہر پیزا، برگر اور کرسپی چکن آپ کے آرڈر پر کچن میں تازہ تیار کیا جاتا ہے تاکہ آپ کو وہی سنہری کرسٹ اور گرم چیز پل ملے جو آپ چاہتے ہیں۔',
  stat1Value: '100%',
  stat1Label: 'خالص موزاریلا',
  stat2Value: '25+',
  stat2Label: 'خاص پکوان',
  stat3Value: '15k+',
  stat3Label: 'مطمئن گاہک',
};

export const DEFAULT_FOOTER: FooterSettings = {
  desc: 'گرما گرم پنیری پیزا، کرسپی زنگر برگر، سٹفڈ کرسٹ اور شاندار فیملی ڈیلز کے لیے اسلام آباد کا سب سے پسندیدہ مقام۔',
  copyrightText: '© 2026 Cheese Bites اسلام آباد۔ جملہ حقوق محفوظ ہیں۔',
  instagram: 'https://www.instagram.com/cheesebites_official?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==',
  facebook: 'https://www.facebook.com/profile.php?id=61595736367068',
  tiktok: 'https://tiktok.com/@cheesebites.pk',
  youtube: 'https://youtube.com/@cheesebites',
};

export const DEFAULT_STORE_INFO: StoreInfoSettings = {
  isOpen: true,
  closedNotice: 'کچن فی الحال تیاری کے لیے بند ہے۔ ہم جلد ہی آرڈر لینا شروع کریں گے!',
  phone: RESTAURANT_INFO.phone || '0337-1500150',
  whatsapp: RESTAURANT_INFO.whatsapp || 'https://wa.me/923371500150',
  hours: RESTAURANT_INFO.hours || 'صبح 11:00 بجے تا رات 4:00 بجے',
  address: RESTAURANT_INFO.address || '17 میل سٹاپ، جاپان ڈیم روڈ، اسلام آباد',
  deliveryFee: RESTAURANT_INFO.deliveryFee || 150,
  freeDeliveryThreshold: RESTAURANT_INFO.freeDeliveryThreshold || 2000,
  minOrder: RESTAURANT_INFO.minOrder || 300,
};

const SiteSettingsContext = createContext<SiteSettingsContextType | undefined>(undefined);

export const SiteSettingsProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [brand, setBrand] = useState<BrandSettings>(() => {
    try {
      const s = localStorage.getItem(SETTINGS_KEY);
      if (s) {
        const p = JSON.parse(s);
        if (p?.brand) return { ...DEFAULT_BRAND, ...p.brand, logoUrl: normalizeWebpPath(p.brand.logoUrl) || DEFAULT_BRAND.logoUrl };
      }
    } catch (e) {
      console.error(e);
    }
    return DEFAULT_BRAND;
  });

  const [announcement, setAnnouncement] = useState<AnnouncementSettings>(() => {
    try {
      const s = localStorage.getItem(SETTINGS_KEY);
      if (s) {
        const p = JSON.parse(s);
        if (p?.announcement) return { ...DEFAULT_ANNOUNCEMENT, ...p.announcement };
      }
    } catch (e) {
      console.error(e);
    }
    return DEFAULT_ANNOUNCEMENT;
  });

  const [hero, setHero] = useState<HeroSettings>(() => {
    try {
      const s = localStorage.getItem(SETTINGS_KEY);
      if (s) {
        const p = JSON.parse(s);
        if (p?.hero) return { ...DEFAULT_HERO, ...p.hero, pizzaImage: normalizeWebpPath(p.hero.pizzaImage) || DEFAULT_HERO.pizzaImage };
      }
    } catch (e) {
      console.error(e);
    }
    return DEFAULT_HERO;
  });

  const [campaign, setCampaign] = useState<CampaignSettings>(() => {
    try {
      const s = localStorage.getItem(SETTINGS_KEY);
      if (s) {
        const p = JSON.parse(s);
        if (p?.campaign) return { ...DEFAULT_CAMPAIGN, ...p.campaign };
      }
    } catch (e) {
      console.error(e);
    }
    return DEFAULT_CAMPAIGN;
  });

  const [about, setAbout] = useState<AboutSettings>(() => {
    try {
      const s = localStorage.getItem(SETTINGS_KEY);
      if (s) {
        const p = JSON.parse(s);
        if (p?.about) return { ...DEFAULT_ABOUT, ...p.about, heroImage: normalizeWebpPath(p.about.heroImage) || DEFAULT_ABOUT.heroImage };
      }
    } catch (e) {
      console.error(e);
    }
    return DEFAULT_ABOUT;
  });

  const [footer, setFooter] = useState<FooterSettings>(() => {
    try {
      const s = localStorage.getItem(SETTINGS_KEY);
      if (s) {
        const p = JSON.parse(s);
        if (p?.footer) return { ...DEFAULT_FOOTER, ...p.footer };
      }
    } catch (e) {
      console.error(e);
    }
    return DEFAULT_FOOTER;
  });

  const [storeInfo, setStoreInfo] = useState<StoreInfoSettings>(() => {
    try {
      const s = localStorage.getItem(SETTINGS_KEY);
      if (s) {
        const p = JSON.parse(s);
        if (p?.storeInfo) return { ...DEFAULT_STORE_INFO, ...p.storeInfo };
      }
    } catch (e) {
      console.error(e);
    }
    return DEFAULT_STORE_INFO;
  });

  // Sync to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(
        SETTINGS_KEY,
        JSON.stringify({
          brand,
          announcement,
          hero,
          campaign,
          about,
          footer,
          storeInfo,
        })
      );
    } catch (e) {
      console.error(e);
    }
  }, [brand, announcement, hero, campaign, about, footer, storeInfo]);

  const updateBrand = (partial: Partial<BrandSettings>) => {
    setBrand(prev => ({ ...prev, ...partial }));
  };

  const updateAnnouncement = (partial: Partial<AnnouncementSettings>) => {
    setAnnouncement(prev => ({ ...prev, ...partial }));
  };

  const updateHero = (partial: Partial<HeroSettings>) => {
    setHero(prev => ({ ...prev, ...partial }));
  };

  const updateCampaign = (partial: Partial<CampaignSettings>) => {
    setCampaign(prev => ({ ...prev, ...partial }));
  };

  const updateAbout = (partial: Partial<AboutSettings>) => {
    setAbout(prev => ({ ...prev, ...partial }));
  };

  const updateFooter = (partial: Partial<FooterSettings>) => {
    setFooter(prev => ({ ...prev, ...partial }));
  };

  const updateStoreInfo = (partial: Partial<StoreInfoSettings>) => {
    setStoreInfo(prev => ({ ...prev, ...partial }));
  };

  const updateAllSettings = (full: Partial<FullSiteSettings>) => {
    if (full.brand) setBrand(prev => ({ ...prev, ...full.brand }));
    if (full.announcement) setAnnouncement(prev => ({ ...prev, ...full.announcement }));
    if (full.hero) setHero(prev => ({ ...prev, ...full.hero }));
    if (full.campaign) setCampaign(prev => ({ ...prev, ...full.campaign }));
    if (full.about) setAbout(prev => ({ ...prev, ...full.about }));
    if (full.footer) setFooter(prev => ({ ...prev, ...full.footer }));
    if (full.storeInfo) setStoreInfo(prev => ({ ...prev, ...full.storeInfo }));
  };

  const resetSiteSettings = () => {
    setBrand(DEFAULT_BRAND);
    setAnnouncement(DEFAULT_ANNOUNCEMENT);
    setHero(DEFAULT_HERO);
    setCampaign(DEFAULT_CAMPAIGN);
    setAbout(DEFAULT_ABOUT);
    setFooter(DEFAULT_FOOTER);
    setStoreInfo(DEFAULT_STORE_INFO);
    try {
      localStorage.removeItem(SETTINGS_KEY);
    } catch (e) {
      console.error(e);
    }
  };

  return (
    <SiteSettingsContext.Provider
      value={{
        brand,
        announcement,
        hero,
        campaign,
        about,
        footer,
        storeInfo,
        updateBrand,
        updateAnnouncement,
        updateHero,
        updateCampaign,
        updateAbout,
        updateFooter,
        updateStoreInfo,
        updateAllSettings,
        resetSiteSettings,
      }}
    >
      {children}
    </SiteSettingsContext.Provider>
  );
};

export const useSiteSettings = () => {
  const context = useContext(SiteSettingsContext);
  if (!context) {
    throw new Error('useSiteSettings must be used within a SiteSettingsProvider');
  }
  return context;
};
