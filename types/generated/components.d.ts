import type { Schema, Struct } from '@strapi/strapi';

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

export interface PdpBasicInformation extends Struct.ComponentSchema {
  collectionName: 'components_pdp_basic_informations';
  info: {
    displayName: 'Basic Information';
  };
  attributes: {
    show_component: Schema.Attribute.Boolean &
      Schema.Attribute.Required &
      Schema.Attribute.DefaultTo<true>;
  };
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
      'elements.key-value': ElementsKeyValue;
      'media.image': MediaImage;
      'pdp.basic-information': PdpBasicInformation;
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
