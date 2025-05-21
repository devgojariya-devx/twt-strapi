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

export interface ElementsKeyValue extends Struct.ComponentSchema {
  collectionName: 'components_elements_key_values';
  info: {
    description: '';
    displayName: 'Key-Value';
  };
  attributes: {
    key: Schema.Attribute.Text;
    value: Schema.Attribute.Text;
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

export interface HeaderExternalLinks extends Struct.ComponentSchema {
  collectionName: 'components_header_external_links';
  info: {
    displayName: 'External Links';
  };
  attributes: {};
}

export interface HeaderHeaderMenu extends Struct.ComponentSchema {
  collectionName: 'components_header_header_menus';
  info: {
    description: '';
    displayName: 'Header Menu';
  };
  attributes: {
    action_link: Schema.Attribute.Text;
    bg_color: Schema.Attribute.String &
      Schema.Attribute.CustomField<'plugin::color-picker.color'>;
    image: Schema.Attribute.Component<'media.image', false>;
    menu_items: Schema.Attribute.Component<'header.menu-items', true>;
    tag: Schema.Attribute.Text;
    title: Schema.Attribute.Text & Schema.Attribute.Required;
  };
}

export interface HeaderMenuItems extends Struct.ComponentSchema {
  collectionName: 'components_header_menu_items';
  info: {
    displayName: 'Menu Items';
  };
  attributes: {
    action_link: Schema.Attribute.Text;
    image: Schema.Attribute.Component<'media.image', false>;
    title: Schema.Attribute.Text;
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

export interface MediaImage extends Struct.ComponentSchema {
  collectionName: 'components_media_images';
  info: {
    description: '';
    displayName: 'Image';
  };
  attributes: {
    mobile: Schema.Attribute.Media<'images' | 'files'>;
    web: Schema.Attribute.Media<'images' | 'files'>;
  };
}

export interface PdpTemplatesBasicInformationTemplate
  extends Struct.ComponentSchema {
  collectionName: 'components_pdp_templates_basic_information_templates';
  info: {
    description: '';
    displayName: 'Basic Information Template';
  };
  attributes: {};
}

export interface PdpTemplatesGotAQuestionTemplate
  extends Struct.ComponentSchema {
  collectionName: 'components_pdp_templates_got_a_question_templates';
  info: {
    description: '';
    displayName: 'Got A Question Template';
  };
  attributes: {};
}

export interface PdpTemplatesIngredientDetailsTemplate
  extends Struct.ComponentSchema {
  collectionName: 'components_pdp_templates_ingredient_details_templates';
  info: {
    description: '';
    displayName: 'Ingredient Details Template';
  };
  attributes: {};
}

export interface PdpTemplatesNutritionalFactsTemplate
  extends Struct.ComponentSchema {
  collectionName: 'components_pdp_templates_nutritional_facts_templates';
  info: {
    description: '';
    displayName: 'Nutritional Facts Template';
  };
  attributes: {};
}

export interface PdpTemplatesProductAdditionalDescriptionTemplate
  extends Struct.ComponentSchema {
  collectionName: 'components_pdp_templates_product_additional_description_templates';
  info: {
    description: '';
    displayName: 'Product Additional Description Template';
  };
  attributes: {};
}

export interface PdpTemplatesProductDetailsExtraTemplate
  extends Struct.ComponentSchema {
  collectionName: 'components_pdp_templates_product_details_extra_templates';
  info: {
    description: '';
    displayName: 'Product Details Extra Template';
  };
  attributes: {};
}

export interface PdpTemplatesReviewNavigationTemplate
  extends Struct.ComponentSchema {
  collectionName: 'components_pdp_templates_review_navigation_templates';
  info: {
    description: '';
    displayName: 'Review Navigation Template';
  };
  attributes: {};
}

export interface PdpTemplatesReviewTemplate extends Struct.ComponentSchema {
  collectionName: 'components_pdp_templates_review_templates';
  info: {
    description: '';
    displayName: 'Review Template';
  };
  attributes: {};
}

export interface PdpTemplatesWhatsInsideTemplate
  extends Struct.ComponentSchema {
  collectionName: 'components_pdp_templates_whats_inside_templates';
  info: {
    description: '';
    displayName: 'Whats Inside Template';
  };
  attributes: {};
}

export interface PdpDeliveryOptions extends Struct.ComponentSchema {
  collectionName: 'components_pdp_delivery_options';
  info: {
    description: '';
    displayName: 'Delivery Options';
  };
  attributes: {
    show_component: Schema.Attribute.Boolean &
      Schema.Attribute.Required &
      Schema.Attribute.DefaultTo<true>;
    title: Schema.Attribute.Text;
  };
}

export interface PdpIngredientDetails extends Struct.ComponentSchema {
  collectionName: 'components_pdp_ingredient_details';
  info: {
    description: '';
    displayName: 'Ingredient Details';
  };
  attributes: {
    description: Schema.Attribute.String;
    show_component: Schema.Attribute.Boolean &
      Schema.Attribute.Required &
      Schema.Attribute.DefaultTo<true>;
  };
}

export interface PdpNavigationChips extends Struct.ComponentSchema {
  collectionName: 'components_pdp_navigation_chips';
  info: {
    displayName: 'Navigation Chips';
  };
  attributes: {
    show_component: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<true>;
  };
}

export interface PdpNutritionalFactDetails extends Struct.ComponentSchema {
  collectionName: 'components_pdp_nutritional_fact_details';
  info: {
    description: '';
    displayName: 'Nutritional Fact Details';
  };
  attributes: {
    nutritional_fact_items: Schema.Attribute.Component<
      'pdp.nutritional-fact-items',
      true
    >;
  };
}

export interface PdpNutritionalFactItems extends Struct.ComponentSchema {
  collectionName: 'components_pdp_nutritional_fact_items';
  info: {
    description: '';
    displayName: 'nutritional_fact_items';
  };
  attributes: {
    key: Schema.Attribute.Text;
    nutritional_fact_sub_items: Schema.Attribute.Component<
      'pdp.nutritional-fact-sub-items',
      true
    >;
    value: Schema.Attribute.Text;
  };
}

export interface PdpNutritionalFactSubItems extends Struct.ComponentSchema {
  collectionName: 'components_pdp_nutritional_fact_sub_items';
  info: {
    description: '';
    displayName: 'Nutritional Fact Sub Items';
  };
  attributes: {
    key: Schema.Attribute.Text;
    value: Schema.Attribute.Text;
  };
}

export interface PdpNutritionalFacts extends Struct.ComponentSchema {
  collectionName: 'components_pdp_nutritional_facts';
  info: {
    description: '';
    displayName: 'Nutritional Facts';
  };
  attributes: {
    description: Schema.Attribute.Text;
    nutritional_fact_details: Schema.Attribute.Component<
      'pdp.nutritional-fact-details',
      true
    >;
    show_component: Schema.Attribute.Boolean;
  };
}

export interface PdpProductAdditionalDescription
  extends Struct.ComponentSchema {
  collectionName: 'components_pdp_product_additional_descriptions';
  info: {
    displayName: 'Product Additional Description';
  };
  attributes: {
    show_component: Schema.Attribute.Boolean;
  };
}

export interface PdpReviewNavigation extends Struct.ComponentSchema {
  collectionName: 'components_pdp_review_navigations';
  info: {
    displayName: 'Review Navigation';
  };
  attributes: {
    show_component: Schema.Attribute.Boolean &
      Schema.Attribute.Required &
      Schema.Attribute.DefaultTo<true>;
  };
}

export interface PdpWhatsInside extends Struct.ComponentSchema {
  collectionName: 'components_pdp_whats_insides';
  info: {
    description: '';
    displayName: 'Whats Inside';
  };
  attributes: {
    show_component: Schema.Attribute.Boolean;
    title: Schema.Attribute.Text;
    whats_inside_details: Schema.Attribute.Component<
      'pdp.whats-inside-details',
      true
    >;
  };
}

export interface PdpWhatsInsideDetails extends Struct.ComponentSchema {
  collectionName: 'components_pdp_whats_inside_details';
  info: {
    description: '';
    displayName: 'Whats Inside Details';
  };
  attributes: {
    details: Schema.Attribute.Component<'elements.key-value', true>;
    image: Schema.Attribute.Component<'media.image', false>;
    title: Schema.Attribute.Text;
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
      'elements.key-value': ElementsKeyValue;
      'elements.link-text': ElementsLinkText;
      'elements.title': ElementsTitle;
      'header.external-links': HeaderExternalLinks;
      'header.header-menu': HeaderHeaderMenu;
      'header.menu-items': HeaderMenuItems;
      'layout.footer-menu': LayoutFooterMenu;
      'media.image': MediaImage;
      'pdp-templates.basic-information-template': PdpTemplatesBasicInformationTemplate;
      'pdp-templates.got-a-question-template': PdpTemplatesGotAQuestionTemplate;
      'pdp-templates.ingredient-details-template': PdpTemplatesIngredientDetailsTemplate;
      'pdp-templates.nutritional-facts-template': PdpTemplatesNutritionalFactsTemplate;
      'pdp-templates.product-additional-description-template': PdpTemplatesProductAdditionalDescriptionTemplate;
      'pdp-templates.product-details-extra-template': PdpTemplatesProductDetailsExtraTemplate;
      'pdp-templates.review-navigation-template': PdpTemplatesReviewNavigationTemplate;
      'pdp-templates.review-template': PdpTemplatesReviewTemplate;
      'pdp-templates.whats-inside-template': PdpTemplatesWhatsInsideTemplate;
      'pdp.delivery-options': PdpDeliveryOptions;
      'pdp.ingredient-details': PdpIngredientDetails;
      'pdp.navigation-chips': PdpNavigationChips;
      'pdp.nutritional-fact-details': PdpNutritionalFactDetails;
      'pdp.nutritional-fact-items': PdpNutritionalFactItems;
      'pdp.nutritional-fact-sub-items': PdpNutritionalFactSubItems;
      'pdp.nutritional-facts': PdpNutritionalFacts;
      'pdp.product-additional-description': PdpProductAdditionalDescription;
      'pdp.review-navigation': PdpReviewNavigation;
      'pdp.whats-inside': PdpWhatsInside;
      'pdp.whats-inside-details': PdpWhatsInsideDetails;
    }
  }
}
