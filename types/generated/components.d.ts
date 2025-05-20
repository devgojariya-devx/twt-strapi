import type { Schema, Struct } from '@strapi/strapi';

export interface BannerBannerCarousel extends Struct.ComponentSchema {
  collectionName: 'components_banner_banner_carousels';
  info: {
    description: '';
    displayName: 'Banner Carousel';
  };
  attributes: {
    images: Schema.Attribute.Component<'elements.image', true> &
      Schema.Attribute.Required;
  };
}

export interface BannerSingleBanner extends Struct.ComponentSchema {
  collectionName: 'components_banner_single_banners';
  info: {
    displayName: 'Single Banner';
  };
  attributes: {
    image: Schema.Attribute.Component<'elements.image', false> &
      Schema.Attribute.Required;
  };
}

export interface CommonFlippableCard extends Struct.ComponentSchema {
  collectionName: 'components_common_flippable_cards';
  info: {
    description: '';
    displayName: 'Flippable Card';
  };
  attributes: {
    card_item_back: Schema.Attribute.Component<'elements.image', false> &
      Schema.Attribute.Required;
    card_item_front: Schema.Attribute.Component<'elements.image', false> &
      Schema.Attribute.Required;
  };
}

export interface CommonFlippableCardCarousel extends Struct.ComponentSchema {
  collectionName: 'components_common_flippable_card_carousels';
  info: {
    description: '';
    displayName: 'Flippable Card Carousel';
  };
  attributes: {
    flippable_card_item: Schema.Attribute.Component<
      'common.flippable-card',
      true
    > &
      Schema.Attribute.Required;
    header: Schema.Attribute.Component<'elements.title', false>;
  };
}

export interface CommonMarquee extends Struct.ComponentSchema {
  collectionName: 'components_common_marquees';
  info: {
    displayName: 'Marquee';
  };
  attributes: {
    titles: Schema.Attribute.Component<'common.titles', true>;
  };
}

export interface CommonMenu extends Struct.ComponentSchema {
  collectionName: 'components_common_menus';
  info: {
    description: '';
    displayName: 'Menu';
  };
  attributes: {
    items: Schema.Attribute.Component<'layout.footer-menu', true>;
  };
}

export interface CommonSocialMedia extends Struct.ComponentSchema {
  collectionName: 'components_common_social_medias';
  info: {
    description: '';
    displayName: 'Social Media';
  };
  attributes: {
    action_link: Schema.Attribute.String;
    image: Schema.Attribute.Media<'images' | 'files' | 'videos' | 'audios'>;
  };
}

export interface CommonTitles extends Struct.ComponentSchema {
  collectionName: 'components_common_titles';
  info: {
    displayName: 'titles';
  };
  attributes: {
    title: Schema.Attribute.String;
  };
}

export interface ElementsImage extends Struct.ComponentSchema {
  collectionName: 'components_elements_images';
  info: {
    displayName: 'Image';
  };
  attributes: {
    mweb_image: Schema.Attribute.Media<
      'images' | 'files' | 'videos' | 'audios'
    >;
    web_image: Schema.Attribute.Media<
      'images' | 'files' | 'videos' | 'audios'
    > &
      Schema.Attribute.Required;
  };
}

export interface ElementsLinkText extends Struct.ComponentSchema {
  collectionName: 'components_elements_link_texts';
  info: {
    displayName: 'Link Text';
  };
  attributes: {
    link: Schema.Attribute.String;
    text: Schema.Attribute.String;
  };
}

export interface ElementsTitle extends Struct.ComponentSchema {
  collectionName: 'components_elements_titles';
  info: {
    description: '';
    displayName: 'Seaction Heading';
  };
  attributes: {
    color: Schema.Attribute.String &
      Schema.Attribute.CustomField<'plugin::color-picker.color'>;
    icon: Schema.Attribute.Media<'images' | 'files' | 'videos' | 'audios'>;
    iconColor: Schema.Attribute.String &
      Schema.Attribute.CustomField<'plugin::color-picker.color'>;
    iconPosition: Schema.Attribute.Enumeration<['left', 'right', 'top']>;
    title: Schema.Attribute.String;
  };
}

export interface LayoutFooterMenu extends Struct.ComponentSchema {
  collectionName: 'components_layout_footer_menus';
  info: {
    description: '';
    displayName: 'Footer Menu';
  };
  attributes: {
    menu_items: Schema.Attribute.Component<'elements.link-text', true>;
  };
}

declare module '@strapi/strapi' {
  export module Public {
    export interface ComponentSchemas {
      'banner.banner-carousel': BannerBannerCarousel;
      'banner.single-banner': BannerSingleBanner;
      'common.flippable-card': CommonFlippableCard;
      'common.flippable-card-carousel': CommonFlippableCardCarousel;
      'common.marquee': CommonMarquee;
      'common.menu': CommonMenu;
      'common.social-media': CommonSocialMedia;
      'common.titles': CommonTitles;
      'elements.image': ElementsImage;
      'elements.link-text': ElementsLinkText;
      'elements.title': ElementsTitle;
      'layout.footer-menu': LayoutFooterMenu;
    }
  }
}
