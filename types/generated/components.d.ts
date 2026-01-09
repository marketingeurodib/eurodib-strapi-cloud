import type { Schema, Struct } from '@strapi/strapi';

export interface BulletsFeatureBullet extends Struct.ComponentSchema {
  collectionName: 'components_bullets_feature_bullets';
  info: {
    displayName: 'FeatureBullet';
  };
  attributes: {
    text: Schema.Attribute.String;
  };
}

export interface HomeAboutSection extends Struct.ComponentSchema {
  collectionName: 'components_home_about_sections';
  info: {
    displayName: 'aboutSection';
  };
  attributes: {
    image: Schema.Attribute.Media<'images' | 'files' | 'videos' | 'audios'>;
    imageAlt: Schema.Attribute.String;
    linkLabel: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'Read more >'>;
    linkUrl: Schema.Attribute.String;
    logo: Schema.Attribute.Media<'images' | 'files' | 'videos' | 'audios'>;
    text: Schema.Attribute.Text;
    title: Schema.Attribute.String;
  };
}

export interface HomeBrandItem extends Struct.ComponentSchema {
  collectionName: 'components_home_brand_items';
  info: {
    displayName: 'brandItem';
  };
  attributes: {
    isPrimary: Schema.Attribute.Boolean;
    logo: Schema.Attribute.Media<'images' | 'files' | 'videos' | 'audios'>;
    name: Schema.Attribute.String;
    slug: Schema.Attribute.String;
    sortOrder: Schema.Attribute.Integer;
  };
}

export interface HomeCategoryCard extends Struct.ComponentSchema {
  collectionName: 'components_home_category_cards';
  info: {
    displayName: 'categoryCard';
  };
  attributes: {
    image: Schema.Attribute.Media<'images' | 'files' | 'videos' | 'audios'>;
    imageAlt: Schema.Attribute.String;
    linkUrl: Schema.Attribute.String;
    title: Schema.Attribute.String;
  };
}

export interface HomeEssentialsItem extends Struct.ComponentSchema {
  collectionName: 'components_home_essentials_items';
  info: {
    displayName: 'EssentialsItem';
  };
  attributes: {
    image: Schema.Attribute.Media<'images' | 'files' | 'videos' | 'audios'>;
    imageAlt: Schema.Attribute.String;
    linkUrl: Schema.Attribute.String;
    sortOrder: Schema.Attribute.Integer;
    subtitle: Schema.Attribute.String;
    title: Schema.Attribute.String;
  };
}

export interface HomeFeatureBox extends Struct.ComponentSchema {
  collectionName: 'components_home_feature_boxes';
  info: {
    displayName: 'featureBox';
  };
  attributes: {
    ctaLabel: Schema.Attribute.String;
    ctaUrl: Schema.Attribute.String;
    icon: Schema.Attribute.Media<'images' | 'files' | 'videos' | 'audios'>;
    title: Schema.Attribute.String;
  };
}

export interface HomeHeroSlide extends Struct.ComponentSchema {
  collectionName: 'components_home_hero_slides';
  info: {
    displayName: 'heroSlide';
  };
  attributes: {
    badge: Schema.Attribute.String;
    ctaLabel: Schema.Attribute.String;
    ctaUrl: Schema.Attribute.String;
    image: Schema.Attribute.Media<'images' | 'files' | 'videos' | 'audios'>;
    imageAlt: Schema.Attribute.String;
    sortOrder: Schema.Attribute.Integer;
    subtitle: Schema.Attribute.String;
    title: Schema.Attribute.String;
  };
}

export interface SharedBrandCard extends Struct.ComponentSchema {
  collectionName: 'components_shared_brand_cards';
  info: {
    displayName: 'brandCard';
  };
  attributes: {
    buttonText: Schema.Attribute.String &
      Schema.Attribute.DefaultTo<'View Products >'>;
    description: Schema.Attribute.Text;
    link: Schema.Attribute.String;
    logo: Schema.Attribute.Media<'images' | 'files' | 'videos' | 'audios'>;
    title: Schema.Attribute.String;
  };
}

export interface SharedContactLine extends Struct.ComponentSchema {
  collectionName: 'components_shared_contact_lines';
  info: {
    displayName: 'contactLine';
  };
  attributes: {
    text: Schema.Attribute.Text;
    title: Schema.Attribute.String;
  };
}

export interface SharedSelectOption extends Struct.ComponentSchema {
  collectionName: 'components_shared_select_options';
  info: {
    displayName: 'selectOption';
  };
  attributes: {
    label: Schema.Attribute.String;
    value: Schema.Attribute.String;
  };
}

export interface SharedSeo extends Struct.ComponentSchema {
  collectionName: 'components_shared_seos';
  info: {
    displayName: 'seo';
  };
  attributes: {
    description: Schema.Attribute.Text;
    ogImage: Schema.Attribute.Media<'images' | 'files' | 'videos' | 'audios'>;
    title: Schema.Attribute.String;
  };
}

export interface SharedStatItem extends Struct.ComponentSchema {
  collectionName: 'components_shared_stat_items';
  info: {
    displayName: 'statItem';
  };
  attributes: {
    label: Schema.Attribute.String;
    value: Schema.Attribute.String;
  };
}

export interface SharedTextBlock extends Struct.ComponentSchema {
  collectionName: 'components_shared_text_blocks';
  info: {
    displayName: 'textBlock';
  };
  attributes: {
    text: Schema.Attribute.Text;
    title: Schema.Attribute.String;
  };
}

declare module '@strapi/strapi' {
  export module Public {
    export interface ComponentSchemas {
      'bullets.feature-bullet': BulletsFeatureBullet;
      'home.about-section': HomeAboutSection;
      'home.brand-item': HomeBrandItem;
      'home.category-card': HomeCategoryCard;
      'home.essentials-item': HomeEssentialsItem;
      'home.feature-box': HomeFeatureBox;
      'home.hero-slide': HomeHeroSlide;
      'shared.brand-card': SharedBrandCard;
      'shared.contact-line': SharedContactLine;
      'shared.select-option': SharedSelectOption;
      'shared.seo': SharedSeo;
      'shared.stat-item': SharedStatItem;
      'shared.text-block': SharedTextBlock;
    }
  }
}
