import type { Schema, Struct } from '@strapi/strapi';

export interface BannerBannerCarousel extends Struct.ComponentSchema {
  collectionName: 'components_banner_banner_carousels';
  info: {
    description: '';
    displayName: 'Banner Carousel';
  };
  attributes: {
    images: Schema.Attribute.Component<'banner.single-banner', true>;
  };
}

export interface BannerBannerWithTitle extends Struct.ComponentSchema {
  collectionName: 'components_banner_banner_with_titles';
  info: {
    description: '';
    displayName: 'Banner with Title';
  };
  attributes: {
    bg_color: Schema.Attribute.String &
      Schema.Attribute.CustomField<'plugin::color-picker.color'>;
    bg_image: Schema.Attribute.Media<'images'>;
    image: Schema.Attribute.Component<'banner.single-banner', false>;
    max_width: Schema.Attribute.Integer;
    show_on: Schema.Attribute.Enumeration<['WEB', 'MOBILE', 'BOTH']> &
      Schema.Attribute.DefaultTo<'BOTH'>;
    subtitle: Schema.Attribute.Text;
    subtitle_color: Schema.Attribute.String &
      Schema.Attribute.CustomField<'plugin::color-picker.color'>;
    title: Schema.Attribute.Text;
    title_color: Schema.Attribute.String &
      Schema.Attribute.CustomField<'plugin::color-picker.color'>;
  };
}

export interface BannerProteinBanner extends Struct.ComponentSchema {
  collectionName: 'components_banner_protein_banners';
  info: {
    description: '';
    displayName: 'Protein Banner';
  };
  attributes: {
    bg_image: Schema.Attribute.Component<'media.image', false>;
    image: Schema.Attribute.Component<'media.image', false>;
    subtitle: Schema.Attribute.Text;
    title: Schema.Attribute.Text;
  };
}

export interface BannerSingleBanner extends Struct.ComponentSchema {
  collectionName: 'components_banner_single_banners';
  info: {
    description: '';
    displayName: 'Single Banner';
  };
  attributes: {
    action_link: Schema.Attribute.Text;
    is_external: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    mobile: Schema.Attribute.Media<'images' | 'files' | 'videos'>;
    mobile_ratio: Schema.Attribute.Relation<
      'oneToOne',
      'api::banners-aspect-ratio.banners-aspect-ratio'
    >;
    web: Schema.Attribute.Media<'images' | 'files' | 'videos'>;
    web_ratio: Schema.Attribute.Relation<
      'oneToOne',
      'api::banners-aspect-ratio.banners-aspect-ratio'
    >;
  };
}

export interface CareerEmployeeImages extends Struct.ComponentSchema {
  collectionName: 'components_career_employee_images';
  info: {
    displayName: 'Employee Images';
  };
  attributes: {
    image: Schema.Attribute.Media<'images'>;
  };
}

export interface CareerEmployeePhotoGrid extends Struct.ComponentSchema {
  collectionName: 'components_career_employee_photo_grids';
  info: {
    description: '';
    displayName: 'Employee Photo Grid';
  };
  attributes: {
    bg_color: Schema.Attribute.String &
      Schema.Attribute.CustomField<'plugin::color-picker.color'>;
    description: Schema.Attribute.Text;
    images: Schema.Attribute.Component<'career.employee-images', true>;
    title: Schema.Attribute.String;
  };
}

export interface CareerHiringProcess extends Struct.ComponentSchema {
  collectionName: 'components_career_hiring_processes';
  info: {
    description: '';
    displayName: 'Hiring Process';
  };
  attributes: {
    bg_color: Schema.Attribute.String &
      Schema.Attribute.CustomField<'plugin::color-picker.color'>;
    image: Schema.Attribute.Component<'media.image', false>;
    title: Schema.Attribute.Text;
  };
}

export interface CareerJobPositions extends Struct.ComponentSchema {
  collectionName: 'components_career_job_positions';
  info: {
    description: '';
    displayName: 'Job Positions';
  };
  attributes: {};
}

export interface CareerPeopleLivingValueItems extends Struct.ComponentSchema {
  collectionName: 'components_career_people_living_value_items';
  info: {
    description: '';
    displayName: 'People Living Value Items';
  };
  attributes: {
    description: Schema.Attribute.Text;
    footer_icon: Schema.Attribute.Media<'images'>;
    footer_text: Schema.Attribute.RichText &
      Schema.Attribute.CustomField<
        'plugin::ckeditor5.CKEditor',
        {
          preset: 'defaultHtml';
        }
      >;
    name: Schema.Attribute.Text;
    people_image: Schema.Attribute.Media<'images'>;
  };
}

export interface CareerPeopleLivingValues extends Struct.ComponentSchema {
  collectionName: 'components_career_people_living_values';
  info: {
    description: '';
    displayName: 'People Living Values';
  };
  attributes: {
    bg_color: Schema.Attribute.String &
      Schema.Attribute.CustomField<'plugin::color-picker.color'>;
    people_value_items: Schema.Attribute.Component<
      'career.people-living-value-items',
      true
    >;
    title: Schema.Attribute.Text;
    title_color: Schema.Attribute.String &
      Schema.Attribute.CustomField<'plugin::color-picker.color'>;
  };
}

export interface CareerStopTheLies extends Struct.ComponentSchema {
  collectionName: 'components_career_stop_the_lies';
  info: {
    displayName: 'Stop the Lies';
  };
  attributes: {
    media_images: Schema.Attribute.Component<'media.icon', true>;
    title: Schema.Attribute.RichText &
      Schema.Attribute.CustomField<
        'plugin::ckeditor5.CKEditor',
        {
          preset: 'defaultHtml';
        }
      >;
  };
}

export interface CareerValueItems extends Struct.ComponentSchema {
  collectionName: 'components_career_value_items';
  info: {
    description: '';
    displayName: 'Value Items';
  };
  attributes: {
    bg_color: Schema.Attribute.String &
      Schema.Attribute.CustomField<'plugin::color-picker.color'>;
    description: Schema.Attribute.Text;
    footer_icon: Schema.Attribute.Media<'images'>;
    footer_text: Schema.Attribute.RichText &
      Schema.Attribute.CustomField<
        'plugin::ckeditor5.CKEditor',
        {
          preset: 'defaultHtml';
        }
      >;
    image: Schema.Attribute.Media<'images'>;
    primary_color: Schema.Attribute.String &
      Schema.Attribute.CustomField<'plugin::color-picker.color'>;
  };
}

export interface CareerValues extends Struct.ComponentSchema {
  collectionName: 'components_career_values';
  info: {
    description: '';
    displayName: 'Values';
  };
  attributes: {
    bg_color: Schema.Attribute.String &
      Schema.Attribute.CustomField<'plugin::color-picker.color'>;
    subtitle: Schema.Attribute.Text;
    subtitle_color: Schema.Attribute.String &
      Schema.Attribute.CustomField<'plugin::color-picker.color'>;
    title: Schema.Attribute.Text;
    title_color: Schema.Attribute.String &
      Schema.Attribute.CustomField<'plugin::color-picker.color'>;
    value_items: Schema.Attribute.Component<'career.value-items', true>;
  };
}

export interface CareerWholeGang extends Struct.ComponentSchema {
  collectionName: 'components_career_whole_gangs';
  info: {
    description: '';
    displayName: 'Whole Gang';
  };
  attributes: {
    bg_color: Schema.Attribute.String &
      Schema.Attribute.CustomField<'plugin::color-picker.color'>;
    items: Schema.Attribute.Component<'common.flippable-card-items', true>;
    title: Schema.Attribute.RichText &
      Schema.Attribute.CustomField<
        'plugin::ckeditor5.CKEditor',
        {
          preset: 'defaultHtml';
        }
      >;
  };
}

export interface CareerYoutubeBanner extends Struct.ComponentSchema {
  collectionName: 'components_career_youtube_banners';
  info: {
    description: '';
    displayName: 'Youtube Banner';
  };
  attributes: {
    auto_play: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<true>;
    bg_image: Schema.Attribute.Component<'media.image', false>;
    button_text: Schema.Attribute.String;
    description: Schema.Attribute.Text;
    thumbnail_video: Schema.Attribute.Component<
      'media.video-web-and-mobile',
      false
    >;
    title: Schema.Attribute.Text;
    youtube_link: Schema.Attribute.Text;
  };
}

export interface CartCartAnnouncementBar extends Struct.ComponentSchema {
  collectionName: 'components_cart_cart_announcement_bars';
  info: {
    displayName: 'Cart Announcement Bar';
  };
  attributes: {
    bg_color: Schema.Attribute.String &
      Schema.Attribute.CustomField<'plugin::color-picker.color'>;
    icon: Schema.Attribute.Component<'media.icon', false>;
    title: Schema.Attribute.Text;
    title_color: Schema.Attribute.String &
      Schema.Attribute.CustomField<'plugin::color-picker.color'>;
  };
}

export interface CartDiscountProgressTracker extends Struct.ComponentSchema {
  collectionName: 'components_cart_discount_progress_trackers';
  info: {
    displayName: 'Discount Progress Tracker';
  };
  attributes: {
    coupon_code: Schema.Attribute.Text;
  };
}

export interface CertificatesCertificateItems extends Struct.ComponentSchema {
  collectionName: 'components_certificates_certificate_items';
  info: {
    description: '';
    displayName: 'Certificate Items';
  };
  attributes: {
    image: Schema.Attribute.Component<'media.image', false>;
    redirect_link: Schema.Attribute.Text;
  };
}

export interface CertificatesCertificateManager extends Struct.ComponentSchema {
  collectionName: 'components_certificates_certificate_managers';
  info: {
    description: '';
    displayName: 'Certificate Manager';
  };
  attributes: {
    bg_image: Schema.Attribute.Component<'media.image', false>;
    certificate_items: Schema.Attribute.Component<'banner.single-banner', true>;
  };
}

export interface CommonAnnouncementBar extends Struct.ComponentSchema {
  collectionName: 'components_common_announcement_bars';
  info: {
    displayName: 'Announcement Bar';
  };
  attributes: {
    bg_color: Schema.Attribute.String &
      Schema.Attribute.CustomField<'plugin::color-picker.color'>;
    titles: Schema.Attribute.Component<'elements.link-text', true>;
  };
}

export interface CommonBottomNavBar extends Struct.ComponentSchema {
  collectionName: 'components_common_bottom_nav_bars';
  info: {
    displayName: 'Bottom Nav Bar';
  };
  attributes: {
    hide_on_scroll: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<true>;
    show: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<true>;
  };
}

export interface CommonCashback extends Struct.ComponentSchema {
  collectionName: 'components_common_cashbacks';
  info: {
    description: '';
    displayName: 'Cashback';
  };
  attributes: {
    description: Schema.Attribute.Text;
    tooltip: Schema.Attribute.Text;
  };
}

export interface CommonFlippableCard extends Struct.ComponentSchema {
  collectionName: 'components_common_flippable_cards';
  info: {
    description: '';
    displayName: 'Flippable Card';
  };
  attributes: {
    flippable_card_items: Schema.Attribute.Component<
      'common.flippable-card-items',
      true
    >;
  };
}

export interface CommonFlippableCardItems extends Struct.ComponentSchema {
  collectionName: 'components_common_flippable_card_items';
  info: {
    displayName: 'Flippable Card Items';
  };
  attributes: {
    back: Schema.Attribute.Component<'media.image', false>;
    front: Schema.Attribute.Component<'media.image', false>;
  };
}

export interface CommonMarquee extends Struct.ComponentSchema {
  collectionName: 'components_common_marquees';
  info: {
    description: '';
    displayName: 'Marquee';
  };
  attributes: {
    bg_color: Schema.Attribute.String &
      Schema.Attribute.CustomField<'plugin::color-picker.color'>;
    separator: Schema.Attribute.String;
    title_color: Schema.Attribute.String &
      Schema.Attribute.CustomField<'plugin::color-picker.color'>;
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
    menu_items: Schema.Attribute.Component<'layout.footer-menu', true>;
  };
}

export interface CommonPressLogoMarquee extends Struct.ComponentSchema {
  collectionName: 'components_common_press_logo_marquees';
  info: {
    displayName: 'Press Logo Marquee';
  };
  attributes: {
    images: Schema.Attribute.Component<'media.icon', true>;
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

export interface CommonWhatsappIcon extends Struct.ComponentSchema {
  collectionName: 'components_common_whatsapp_icons';
  info: {
    displayName: 'Whatsapp Icon';
  };
  attributes: {
    show_whatsapp_icon: Schema.Attribute.Boolean &
      Schema.Attribute.DefaultTo<true>;
  };
}

export interface ContactUsChatButton extends Struct.ComponentSchema {
  collectionName: 'components_contact_us_chat_buttons';
  info: {
    displayName: 'Chat Button';
  };
  attributes: {
    icon: Schema.Attribute.Media<'images'>;
    link: Schema.Attribute.Text;
    text: Schema.Attribute.String;
  };
}

export interface ContactUsContactInfo extends Struct.ComponentSchema {
  collectionName: 'components_contact_us_contact_infos';
  info: {
    displayName: 'Contact Info';
  };
  attributes: {
    contact_info_items: Schema.Attribute.Component<
      'contact-us.contact-info-items',
      true
    >;
  };
}

export interface ContactUsContactInfoItems extends Struct.ComponentSchema {
  collectionName: 'components_contact_us_contact_info_items';
  info: {
    displayName: 'Contact Info Items';
  };
  attributes: {
    description: Schema.Attribute.RichText &
      Schema.Attribute.CustomField<
        'plugin::ckeditor5.CKEditor',
        {
          preset: 'defaultHtml';
        }
      >;
    icon: Schema.Attribute.Media<'images'>;
  };
}

export interface ContactUsContactUs extends Struct.ComponentSchema {
  collectionName: 'components_contact_us_contact_uses';
  info: {
    description: '';
    displayName: 'Contact Us';
  };
  attributes: {
    bg_color: Schema.Attribute.String &
      Schema.Attribute.CustomField<'plugin::color-picker.color'>;
    bg_icon: Schema.Attribute.Media<'images'>;
    chat_button: Schema.Attribute.Component<'contact-us.chat-button', false>;
    description: Schema.Attribute.Text;
    primary_color: Schema.Attribute.String &
      Schema.Attribute.CustomField<'plugin::color-picker.color'>;
    title: Schema.Attribute.Text;
  };
}

export interface ContactUsContactUsPage extends Struct.ComponentSchema {
  collectionName: 'components_contact_us_contact_us_pages';
  info: {
    description: '';
    displayName: 'Contact Us Page';
  };
  attributes: {
    contact_us: Schema.Attribute.Component<'contact-us.contact-us', false>;
    faqs: Schema.Attribute.Component<'contact-us.fa-qs', false>;
  };
}

export interface ContactUsFaQs extends Struct.ComponentSchema {
  collectionName: 'components_contact_us_fa_qs';
  info: {
    description: '';
    displayName: 'FAQs';
  };
  attributes: {
    contact_info: Schema.Attribute.Component<'contact-us.contact-info', false>;
    description: Schema.Attribute.RichText &
      Schema.Attribute.CustomField<
        'plugin::ckeditor5.CKEditor',
        {
          preset: 'defaultHtml';
        }
      >;
    faq_section: Schema.Attribute.Component<'contact-us.faq-section', false>;
    title: Schema.Attribute.Text;
    working_hours: Schema.Attribute.Component<
      'contact-us.working-hours',
      false
    >;
  };
}

export interface ContactUsFaqSection extends Struct.ComponentSchema {
  collectionName: 'components_contact_us_faq_sections';
  info: {
    description: '';
    displayName: 'FAQ Section';
  };
  attributes: {
    faq_section_items: Schema.Attribute.Component<
      'contact-us.faq-section-items',
      true
    >;
  };
}

export interface ContactUsFaqSectionItems extends Struct.ComponentSchema {
  collectionName: 'components_contact_us_faq_section_items';
  info: {
    description: '';
    displayName: 'FAQ Section Items';
  };
  attributes: {
    faq_items: Schema.Attribute.Component<'faqs.faq-items', true>;
    header: Schema.Attribute.String;
  };
}

export interface ContactUsWorkingHours extends Struct.ComponentSchema {
  collectionName: 'components_contact_us_working_hours';
  info: {
    description: '';
    displayName: 'Working Hours';
  };
  attributes: {
    comment: Schema.Attribute.Text;
    description: Schema.Attribute.Text;
    title: Schema.Attribute.String;
  };
}

export interface ElementsButton extends Struct.ComponentSchema {
  collectionName: 'components_elements_buttons';
  info: {
    description: '';
    displayName: 'Button';
  };
  attributes: {
    action_link: Schema.Attribute.Text;
    bg_color: Schema.Attribute.String &
      Schema.Attribute.CustomField<'plugin::color-picker.color'>;
    title: Schema.Attribute.Text;
    title_color: Schema.Attribute.String &
      Schema.Attribute.CustomField<'plugin::color-picker.color'>;
  };
}

export interface ElementsHeader extends Struct.ComponentSchema {
  collectionName: 'components_elements_headers';
  info: {
    displayName: 'Header';
  };
  attributes: {
    title: Schema.Attribute.Text;
  };
}

export interface ElementsHtmlEditor extends Struct.ComponentSchema {
  collectionName: 'components_elements_html_editors';
  info: {
    displayName: 'HTML Editor';
  };
  attributes: {
    html_editor: Schema.Attribute.RichText &
      Schema.Attribute.CustomField<
        'plugin::ckeditor5.CKEditor',
        {
          preset: 'defaultHtml';
        }
      >;
  };
}

export interface ElementsIconTitle extends Struct.ComponentSchema {
  collectionName: 'components_elements_icon_titles';
  info: {
    displayName: 'Icon Title';
  };
  attributes: {
    icon: Schema.Attribute.Media<'images'>;
    redirect_link: Schema.Attribute.Text;
  };
}

export interface ElementsImage extends Struct.ComponentSchema {
  collectionName: 'components_elements_images';
  info: {
    displayName: 'Image';
  };
  attributes: {
    image: Schema.Attribute.Media<'images'>;
  };
}

export interface ElementsImageLink extends Struct.ComponentSchema {
  collectionName: 'components_elements_image_links';
  info: {
    displayName: 'Image Link';
  };
  attributes: {
    image: Schema.Attribute.Media<'images'>;
    link: Schema.Attribute.String;
  };
}

export interface ElementsImageTitle extends Struct.ComponentSchema {
  collectionName: 'components_elements_image_titles';
  info: {
    displayName: 'Image Title';
  };
  attributes: {
    image: Schema.Attribute.Media<'images'>;
    title: Schema.Attribute.String;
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
    description: '';
    displayName: 'Link Text';
  };
  attributes: {
    action_link: Schema.Attribute.String;
    text: Schema.Attribute.Text;
  };
}

export interface ElementsTitle extends Struct.ComponentSchema {
  collectionName: 'components_elements_titles';
  info: {
    description: '';
    displayName: 'Section Heading';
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

export interface FaqsFaqItems extends Struct.ComponentSchema {
  collectionName: 'components_fa_qs_faq_items';
  info: {
    displayName: 'FAQ Items';
  };
  attributes: {
    answer: Schema.Attribute.Text;
    question: Schema.Attribute.Text;
  };
}

export interface FaqsFaqTemplate extends Struct.ComponentSchema {
  collectionName: 'components_fa_qs_faq_templates';
  info: {
    description: '';
    displayName: 'FAQ Template';
  };
  attributes: {};
}

export interface FaqsFaqs extends Struct.ComponentSchema {
  collectionName: 'components_fa_qs_fa_qs';
  info: {
    description: '';
    displayName: 'FAQs';
  };
  attributes: {
    faq_items: Schema.Attribute.Component<'faqs.faq-items', true>;
    show_component: Schema.Attribute.Boolean &
      Schema.Attribute.Required &
      Schema.Attribute.DefaultTo<true>;
    subtitle: Schema.Attribute.Text;
    title: Schema.Attribute.Text;
  };
}

export interface HeaderExternalLinks extends Struct.ComponentSchema {
  collectionName: 'components_header_external_links';
  info: {
    description: '';
    displayName: 'External Links';
  };
  attributes: {
    external_link_items: Schema.Attribute.Component<'elements.link-text', true>;
  };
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

export interface HomepageBarkhanaTabs extends Struct.ComponentSchema {
  collectionName: 'components_homepage_barkhana_tabs';
  info: {
    displayName: 'Barkhana Tabs';
  };
  attributes: {
    barkhana_thumbnail: Schema.Attribute.Component<
      'banner.single-banner',
      false
    >;
    tab_title: Schema.Attribute.Text;
  };
}

export interface HomepageBigFoodDidItem extends Struct.ComponentSchema {
  collectionName: 'components_homepage_big_food_did_items';
  info: {
    description: '';
    displayName: 'Big Food Did Item';
  };
  attributes: {
    lottie_file: Schema.Attribute.Component<'media.lottie-file', false>;
    subtitle: Schema.Attribute.Text;
    title: Schema.Attribute.Text;
    youtube_link: Schema.Attribute.Component<
      'media.external-media-embed',
      false
    >;
  };
}

export interface HomepageFixingFood extends Struct.ComponentSchema {
  collectionName: 'components_homepage_fixing_foods';
  info: {
    description: '';
    displayName: 'Fixing Food';
  };
  attributes: {
    description: Schema.Attribute.Text;
    lottie_file: Schema.Attribute.Component<'media.lottie-file', false>;
    title: Schema.Attribute.Text;
  };
}

export interface HomepageFlawedVideoItems extends Struct.ComponentSchema {
  collectionName: 'components_homepage_flawed_video_items';
  info: {
    description: '';
    displayName: 'Flawed Video Items';
  };
  attributes: {
    thumbnail_video: Schema.Attribute.Media<'videos'>;
    video: Schema.Attribute.Media<'videos'>;
  };
}

export interface HomepageGoTruthSeekers extends Struct.ComponentSchema {
  collectionName: 'components_homepage_go_truth_seekers';
  info: {
    description: '';
    displayName: 'Go Truth Seekers';
  };
  attributes: {
    instagram_community: Schema.Attribute.Component<'elements.button', false>;
    linkedin_community: Schema.Attribute.Component<'elements.button', false>;
    title: Schema.Attribute.Text;
    title_image: Schema.Attribute.Component<'media.image-or-video', false>;
    video: Schema.Attribute.Component<'media.image-or-video', false>;
    youtube_community: Schema.Attribute.Component<'elements.button', false>;
  };
}

export interface HomepageHeadToInfiniteLove extends Struct.ComponentSchema {
  collectionName: 'components_homepage_head_to_infinite_loves';
  info: {
    description: '';
    displayName: 'Head to Infinite Love';
  };
  attributes: {
    infinite_love_button_text: Schema.Attribute.Component<
      'elements.button',
      false
    >;
    lottie_file: Schema.Attribute.Component<'media.lottie-file', false>;
  };
}

export interface HomepagePressQuoteItems extends Struct.ComponentSchema {
  collectionName: 'components_homepage_press_quote_items';
  info: {
    description: '';
    displayName: 'Press Quote Items';
  };
  attributes: {
    bg_color: Schema.Attribute.String &
      Schema.Attribute.CustomField<'plugin::color-picker.color'>;
    press_logo: Schema.Attribute.Component<'media.icon', false>;
    press_name: Schema.Attribute.String;
    quote: Schema.Attribute.Text;
    redirect_link: Schema.Attribute.Text;
    subtitle: Schema.Attribute.String;
  };
}

export interface HomepageRealFood extends Struct.ComponentSchema {
  collectionName: 'components_homepage_real_foods';
  info: {
    description: '';
    displayName: 'Real Food';
  };
  attributes: {
    long_description: Schema.Attribute.Text;
    secret_ingredient: Schema.Attribute.Component<
      'homepage.big-food-did-item',
      false
    >;
    short_description: Schema.Attribute.Text;
    virtual_barkhana: Schema.Attribute.Component<
      'homepage.virtual-barkhana',
      false
    >;
  };
}

export interface HomepageRealFoodCategories extends Struct.ComponentSchema {
  collectionName: 'components_homepage_real_food_categories';
  info: {
    description: '';
    displayName: 'Real Food Categories';
  };
  attributes: {
    multi_category_items: Schema.Attribute.Component<
      'plp.multi-category-items',
      true
    >;
    title: Schema.Attribute.Text;
  };
}

export interface HomepageRealFoodIsFlawed extends Struct.ComponentSchema {
  collectionName: 'components_homepage_real_food_is_flaweds';
  info: {
    description: '';
    displayName: 'Real Food is Flawed';
  };
  attributes: {
    description: Schema.Attribute.RichText &
      Schema.Attribute.CustomField<
        'plugin::ckeditor5.CKEditor',
        {
          preset: 'defaultHtml';
        }
      >;
    videos: Schema.Attribute.Component<'homepage.flawed-video-items', true>;
  };
}

export interface HomepageRealPeopleLove extends Struct.ComponentSchema {
  collectionName: 'components_homepage_real_people_loves';
  info: {
    description: '';
    displayName: 'Real People Love';
  };
  attributes: {
    likes_lottie: Schema.Attribute.Component<'media.lottie-file', false>;
    real_people_comments: Schema.Attribute.Component<
      'common.flippable-card-items',
      true
    >;
    subtitle: Schema.Attribute.Text;
    title: Schema.Attribute.Text;
  };
}

export interface HomepageRebuildingTheTrust extends Struct.ComponentSchema {
  collectionName: 'components_homepage_rebuilding_the_trusts';
  info: {
    description: '';
    displayName: 'Rebuilding the Trust';
  };
  attributes: {
    description: Schema.Attribute.Text;
    food_items: Schema.Attribute.Component<'media.lottie-file', false>;
    short_story_button_text: Schema.Attribute.Text;
    short_story_description: Schema.Attribute.RichText &
      Schema.Attribute.CustomField<
        'plugin::ckeditor5.CKEditor',
        {
          preset: 'defaultHtml';
        }
      >;
    title: Schema.Attribute.Text;
  };
}

export interface HomepageStarsLoveUs extends Struct.ComponentSchema {
  collectionName: 'components_homepage_stars_love_uses';
  info: {
    description: '';
    displayName: 'Stars Love Us';
  };
  attributes: {
    image: Schema.Attribute.Component<'media.image-or-video', false>;
    star_comments: Schema.Attribute.Component<'reviews.stars', true>;
    subtitle: Schema.Attribute.Text;
  };
}

export interface HomepageStopThePress extends Struct.ComponentSchema {
  collectionName: 'components_homepage_stop_the_presses';
  info: {
    description: '';
    displayName: 'Stop The Press';
  };
  attributes: {
    press_quote_items: Schema.Attribute.Component<
      'homepage.press-quote-items',
      true
    >;
    title_image: Schema.Attribute.Component<'media.image-or-video', false>;
  };
}

export interface HomepageTrustBuildingFoodItems extends Struct.ComponentSchema {
  collectionName: 'components_homepage_trust_building_food_items';
  info: {
    displayName: 'Trust Building Food Items';
  };
  attributes: {
    category: Schema.Attribute.Enumeration<
      ['POWDER', 'CHOCOLATE', 'BAR', 'PEANUT BUTTER']
    > &
      Schema.Attribute.Required;
    primary_image: Schema.Attribute.Media<'images'>;
    secondary_image: Schema.Attribute.Media<'images'>;
  };
}

export interface HomepageVirtualBarkhana extends Struct.ComponentSchema {
  collectionName: 'components_homepage_virtual_barkhanas';
  info: {
    displayName: 'Virtual Barkhana';
  };
  attributes: {
    barkhana_tabs: Schema.Attribute.Component<'homepage.barkhana-tabs', true>;
    bg_color: Schema.Attribute.String &
      Schema.Attribute.CustomField<'plugin::color-picker.color'>;
    cta_text: Schema.Attribute.String;
    heading: Schema.Attribute.String;
    sub_heading: Schema.Attribute.String;
  };
}

export interface HomepageWhoBrokeTrust extends Struct.ComponentSchema {
  collectionName: 'components_homepage_who_broke_trusts';
  info: {
    description: '';
    displayName: 'Who Broke Trust';
  };
  attributes: {
    big_food_did: Schema.Attribute.Component<
      'homepage.big-food-did-item',
      false
    >;
    read_story_button: Schema.Attribute.Component<'elements.button', false>;
    who_is_this_guy: Schema.Attribute.Component<'media.lottie-file', false>;
  };
}

export interface KitchenDelivery extends Struct.ComponentSchema {
  collectionName: 'components_kitchen_delivery_s';
  info: {
    description: '';
    displayName: 'Delivery ';
  };
  attributes: {
    comment: Schema.Attribute.Text;
    image: Schema.Attribute.Component<'media.icon', false>;
    title: Schema.Attribute.Text;
  };
}

export interface KitchenExperiment extends Struct.ComponentSchema {
  collectionName: 'components_kitchen_experiments';
  info: {
    displayName: 'Experiment';
  };
  attributes: {
    button: Schema.Attribute.Component<'elements.button', false>;
    comment: Schema.Attribute.Text;
    description: Schema.Attribute.Text;
    title: Schema.Attribute.Text;
  };
}

export interface KitchenInformationItems extends Struct.ComponentSchema {
  collectionName: 'components_kitchen_information_items';
  info: {
    displayName: 'Information Items';
  };
  attributes: {
    description: Schema.Attribute.Text;
    icon: Schema.Attribute.Media<'images'>;
  };
}

export interface KitchenKitchenTitle extends Struct.ComponentSchema {
  collectionName: 'components_kitchen_kitchen_titles';
  info: {
    displayName: 'Kitchen Title';
  };
  attributes: {
    title: Schema.Attribute.String &
      Schema.Attribute.CustomField<
        'plugin::title-formatter.title-formatter',
        {
          enableBold: true;
          enableItalic: true;
          enableUnderline: true;
          minLength: 0;
        }
      >;
  };
}

export interface KitchenKnowWhatYouEat extends Struct.ComponentSchema {
  collectionName: 'components_kitchen_know_what_you_eats';
  info: {
    description: '';
    displayName: 'Know What You Eat';
  };
  attributes: {
    comment: Schema.Attribute.Text;
    description: Schema.Attribute.Text;
    left_image: Schema.Attribute.Component<'media.image', false>;
    right_image: Schema.Attribute.Component<'media.image', false>;
    subtitle: Schema.Attribute.Text;
    title: Schema.Attribute.Text;
  };
}

export interface KitchenOrderNowInformation extends Struct.ComponentSchema {
  collectionName: 'components_kitchen_order_now_informations';
  info: {
    description: '';
    displayName: 'Order Now Information';
  };
  attributes: {
    bg_color: Schema.Attribute.String &
      Schema.Attribute.CustomField<'plugin::color-picker.color'>;
    button: Schema.Attribute.Component<'elements.button', false>;
    information_items: Schema.Attribute.Component<
      'kitchen.information-items',
      true
    >;
  };
}

export interface KitchenPromises extends Struct.ComponentSchema {
  collectionName: 'components_kitchen_promises';
  info: {
    displayName: 'Promises';
  };
  attributes: {
    comment: Schema.Attribute.Text;
    image: Schema.Attribute.Component<'media.icon', false>;
    promises: Schema.Attribute.Component<'common.titles', true>;
    title: Schema.Attribute.Text;
  };
}

export interface KitchenSmoothieCollection extends Struct.ComponentSchema {
  collectionName: 'components_kitchen_smoothie_collections';
  info: {
    description: '';
    displayName: 'Smoothie Collection';
  };
  attributes: {
    smoothie_collection_items: Schema.Attribute.Component<'media.icon', true>;
    title: Schema.Attribute.Text;
  };
}

export interface KitchenWebHeader extends Struct.ComponentSchema {
  collectionName: 'components_kitchen_web_headers';
  info: {
    description: '';
    displayName: 'Website View Header';
  };
  attributes: {
    bg_color: Schema.Attribute.String &
      Schema.Attribute.CustomField<'plugin::color-picker.color'>;
    logo: Schema.Attribute.Component<'media.icon', false>;
    order_now_info: Schema.Attribute.Component<
      'kitchen.order-now-information',
      false
    >;
  };
}

export interface LayoutDeviceType extends Struct.ComponentSchema {
  collectionName: 'components_layout_device_types';
  info: {
    displayName: 'DeviceType';
  };
  attributes: {
    device_name: Schema.Attribute.String;
    download_media: Schema.Attribute.Component<'banner.single-banner', false>;
  };
}

export interface LayoutFoodSafetyApp extends Struct.ComponentSchema {
  collectionName: 'components_layout_food_safety_apps';
  info: {
    displayName: 'Food Safety App';
  };
  attributes: {
    description: Schema.Attribute.Text;
    device_type: Schema.Attribute.Component<'layout.device-type', true>;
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
    items: Schema.Attribute.Component<'elements.link-text', true>;
  };
}

export interface LayoutFooterPaymentProviders extends Struct.ComponentSchema {
  collectionName: 'components_layout_footer_payment_providers';
  info: {
    description: '';
    displayName: 'Footer Payment Providers';
  };
  attributes: {
    comment: Schema.Attribute.Text;
    provider_images: Schema.Attribute.Component<'elements.image', true>;
    title: Schema.Attribute.Text;
  };
}

export interface MediaExternalMediaEmbed extends Struct.ComponentSchema {
  collectionName: 'components_media_external_media_embeds';
  info: {
    description: '';
    displayName: 'External Media Embed';
  };
  attributes: {
    action_link: Schema.Attribute.Text;
    thumbnail_image: Schema.Attribute.Media<'images'>;
  };
}

export interface MediaIcon extends Struct.ComponentSchema {
  collectionName: 'components_media_icons';
  info: {
    displayName: 'Icon';
  };
  attributes: {
    image: Schema.Attribute.Media<'images'>;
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
    mobile_ratio: Schema.Attribute.Relation<
      'oneToOne',
      'api::banners-aspect-ratio.banners-aspect-ratio'
    >;
    web: Schema.Attribute.Media<'images' | 'files'>;
    web_ratio: Schema.Attribute.Relation<
      'oneToOne',
      'api::banners-aspect-ratio.banners-aspect-ratio'
    >;
  };
}

export interface MediaImageOrVideo extends Struct.ComponentSchema {
  collectionName: 'components_media_image_or_videos';
  info: {
    description: '';
    displayName: 'Image Or Video';
  };
  attributes: {
    mobile: Schema.Attribute.Media<'images' | 'videos'>;
    web: Schema.Attribute.Media<'images' | 'videos'>;
  };
}

export interface MediaLottieFile extends Struct.ComponentSchema {
  collectionName: 'components_media_lottie_files';
  info: {
    displayName: 'Lottie File';
  };
  attributes: {
    desktop: Schema.Attribute.Media<'files'>;
    mobile: Schema.Attribute.Media<'files'>;
  };
}

export interface MediaTaggedBannerCarousel extends Struct.ComponentSchema {
  collectionName: 'components_media_tagged_banner_carousels';
  info: {
    displayName: 'Tagged Banner Carousel';
  };
  attributes: {
    images: Schema.Attribute.Component<'banner.single-banner', true>;
    tag: Schema.Attribute.Component<'media.icon', false>;
  };
}

export interface MediaVideo extends Struct.ComponentSchema {
  collectionName: 'components_media_videos';
  info: {
    description: '';
    displayName: 'Video';
  };
  attributes: {
    aspect_ratio: Schema.Attribute.Relation<
      'oneToOne',
      'api::banners-aspect-ratio.banners-aspect-ratio'
    >;
    bg_color: Schema.Attribute.String &
      Schema.Attribute.CustomField<'plugin::color-picker.color'>;
    max_width: Schema.Attribute.Integer;
    video: Schema.Attribute.Media<'videos'>;
  };
}

export interface MediaVideoWebAndMobile extends Struct.ComponentSchema {
  collectionName: 'components_media_video_web_and_mobiles';
  info: {
    displayName: 'Video Web & Mobile';
  };
  attributes: {
    mobile: Schema.Attribute.Media<'videos'>;
    web: Schema.Attribute.Media<'videos'>;
  };
}

export interface PdpTemplatesBannerTemplate extends Struct.ComponentSchema {
  collectionName: 'components_pdp_templates_banner_templates';
  info: {
    displayName: 'Banner Template';
  };
  attributes: {
    position: Schema.Attribute.Integer;
  };
}

export interface PdpTemplatesCertificateBannerTemplate
  extends Struct.ComponentSchema {
  collectionName: 'components_pdp_templates_certificate_banner_templates';
  info: {
    description: '';
    displayName: 'Certificate Banner Template';
  };
  attributes: {};
}

export interface PdpTemplatesCleanPlantProteinTemplate
  extends Struct.ComponentSchema {
  collectionName: 'components_pdp_templates_clean_plant_protein_templates';
  info: {
    description: '';
    displayName: 'Clean Plant Protein Template';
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

export interface PdpTemplatesKeyFeaturesTemplate
  extends Struct.ComponentSchema {
  collectionName: 'components_pdp_templates_key_features_templates';
  info: {
    description: '';
    displayName: 'Key Features Template';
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

export interface PdpTemplatesPlantPerfectionShoppableVideoTemplate
  extends Struct.ComponentSchema {
  collectionName: 'components_pdp_templates_plant_perfection_shoppable_video_templates';
  info: {
    description: '';
    displayName: 'Plant Perfection Shoppable Video template';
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

export interface PdpTemplatesQuicklyAddedTemplate
  extends Struct.ComponentSchema {
  collectionName: 'components_pdp_templates_quickly_added_templates';
  info: {
    description: '';
    displayName: 'Quickly Added Template';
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

export interface PdpTemplatesSachetBannerTemplate
  extends Struct.ComponentSchema {
  collectionName: 'components_pdp_templates_sachet_banner_templates';
  info: {
    displayName: 'Sachet Banner Template';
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

export interface PdpTemplatesWhySectionTemplate extends Struct.ComponentSchema {
  collectionName: 'components_pdp_templates_why_section_templates';
  info: {
    description: '';
    displayName: 'Why Section Template';
  };
  attributes: {};
}

export interface PdpTemplatesYummyTemplate extends Struct.ComponentSchema {
  collectionName: 'components_pdp_templates_yummy_templates';
  info: {
    description: '';
    displayName: 'Yummy Template';
  };
  attributes: {};
}

export interface PdpCleanPlantProtein extends Struct.ComponentSchema {
  collectionName: 'components_pdp_clean_plant_proteins';
  info: {
    displayName: 'Clean Plant Protein';
  };
  attributes: {
    images: Schema.Attribute.Component<'media.icon', true>;
    subtitle: Schema.Attribute.Text;
    title: Schema.Attribute.Text;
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

export interface PdpKeyFeatures extends Struct.ComponentSchema {
  collectionName: 'components_pdp_key_features';
  info: {
    description: '';
    displayName: 'Key Features';
  };
  attributes: {
    key_feature_items: Schema.Attribute.Component<
      'common.flippable-card',
      false
    >;
    show_component: Schema.Attribute.Boolean &
      Schema.Attribute.Required &
      Schema.Attribute.DefaultTo<true>;
    title: Schema.Attribute.Text;
  };
}

export interface PdpNutritionalFactDetails extends Struct.ComponentSchema {
  collectionName: 'components_pdp_nutritional_fact_details';
  info: {
    description: '';
    displayName: 'Nutritional Fact Details';
  };
  attributes: {
    description: Schema.Attribute.Text;
    nutritional_fact_items: Schema.Attribute.Component<
      'pdp.nutritional-fact-items',
      true
    >;
    product_name: Schema.Attribute.String;
  };
}

export interface PdpNutritionalFactItems extends Struct.ComponentSchema {
  collectionName: 'components_pdp_nutritional_fact_items';
  info: {
    description: '';
    displayName: 'Nutritional Fact Items';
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
    nutritional_fact_details: Schema.Attribute.Component<
      'pdp.nutritional-fact-details',
      true
    >;
    show_component: Schema.Attribute.Boolean;
  };
}

export interface PdpOffer extends Struct.ComponentSchema {
  collectionName: 'components_pdp_offers';
  info: {
    description: '';
    displayName: 'Offer';
  };
  attributes: {
    code: Schema.Attribute.String;
    description: Schema.Attribute.Text;
    show_component: Schema.Attribute.Boolean &
      Schema.Attribute.Required &
      Schema.Attribute.DefaultTo<true>;
  };
}

export interface PdpPlantPerfectionShoppableVideoItems
  extends Struct.ComponentSchema {
  collectionName: 'components_pdp_plant_perfection_shoppable_video_items';
  info: {
    description: '';
    displayName: 'Plant Perfection Shoppable Video Items';
  };
  attributes: {
    footer_text: Schema.Attribute.Text;
    thumbnail_video: Schema.Attribute.Media<'videos'>;
    video: Schema.Attribute.Media<'videos'>;
  };
}

export interface PdpPlantPerfectionShoppableVideos
  extends Struct.ComponentSchema {
  collectionName: 'components_pdp_plant_perfection_shoppable_videos';
  info: {
    description: '';
    displayName: 'Plant Perfection Shoppable Videos';
  };
  attributes: {
    footer_bg_color: Schema.Attribute.String &
      Schema.Attribute.CustomField<'plugin::color-picker.color'>;
    subtitle: Schema.Attribute.Text;
    title: Schema.Attribute.Text;
    videos: Schema.Attribute.Component<
      'pdp.plant-perfection-shoppable-video-items',
      true
    >;
  };
}

export interface PdpPolicyInfo extends Struct.ComponentSchema {
  collectionName: 'components_pdp_policy_infos';
  info: {
    displayName: 'Policy Info';
  };
  attributes: {
    return_policy_modal: Schema.Attribute.Component<
      'pdp.return-policy-modal',
      false
    >;
    return_policy_title: Schema.Attribute.String;
    shipping_policy_title: Schema.Attribute.String;
  };
}

export interface PdpPolicyRule extends Struct.ComponentSchema {
  collectionName: 'components_pdp_policy_rules';
  info: {
    displayName: 'Policy Rule';
  };
  attributes: {
    rule_text: Schema.Attribute.Text;
  };
}

export interface PdpPolicySection extends Struct.ComponentSchema {
  collectionName: 'components_pdp_policy_sections';
  info: {
    displayName: 'Policy Section';
  };
  attributes: {
    policy_rules: Schema.Attribute.Component<'pdp.policy-rule', true>;
    section_title: Schema.Attribute.String;
  };
}

export interface PdpPolicyTypeCard extends Struct.ComponentSchema {
  collectionName: 'components_pdp_policy_type_cards';
  info: {
    displayName: 'Policy Type Card';
  };
  attributes: {
    policy_description: Schema.Attribute.Text;
    policy_icon: Schema.Attribute.Media<
      'images' | 'files' | 'videos' | 'audios'
    >;
    policy_type_title: Schema.Attribute.String;
  };
}

export interface PdpProductAdditionalDescription
  extends Struct.ComponentSchema {
  collectionName: 'components_pdp_product_additional_descriptions';
  info: {
    description: '';
    displayName: 'Product Additional Description';
  };
  attributes: {
    description: Schema.Attribute.RichText &
      Schema.Attribute.CustomField<
        'plugin::ckeditor5.CKEditor',
        {
          preset: 'defaultHtml';
        }
      >;
    show_component: Schema.Attribute.Boolean;
  };
}

export interface PdpProductDetailsExtra extends Struct.ComponentSchema {
  collectionName: 'components_pdp_product_details_extras';
  info: {
    description: '';
    displayName: 'Product Details Extra';
  };
  attributes: {
    product_detail_extra_items: Schema.Attribute.Component<
      'elements.key-value',
      true
    >;
    product_name: Schema.Attribute.String;
    show_component: Schema.Attribute.Boolean &
      Schema.Attribute.Required &
      Schema.Attribute.DefaultTo<true>;
    title: Schema.Attribute.String;
  };
}

export interface PdpReturnPolicyModal extends Struct.ComponentSchema {
  collectionName: 'components_pdp_return_policy_modals';
  info: {
    displayName: 'Return Policy Modal';
  };
  attributes: {
    modal_title: Schema.Attribute.String;
    policy_sections: Schema.Attribute.Component<'pdp.policy-section', true>;
    policy_type_cards: Schema.Attribute.Component<'pdp.policy-type-card', true>;
  };
}

export interface PdpSachetBanner extends Struct.ComponentSchema {
  collectionName: 'components_pdp_sachet_banners';
  info: {
    displayName: 'Sachet Banner';
  };
  attributes: {
    image: Schema.Attribute.Component<'banner.single-banner', false>;
  };
}

export interface PdpWhatMore extends Struct.ComponentSchema {
  collectionName: 'components_pdp_what_mores';
  info: {
    displayName: 'What More';
  };
  attributes: {
    collection_id: Schema.Attribute.String;
    subtitle: Schema.Attribute.Text;
    title: Schema.Attribute.String;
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
    auto_play: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    details: Schema.Attribute.Component<'elements.key-value', true>;
    image: Schema.Attribute.Component<'media.image', false>;
    product_name: Schema.Attribute.String;
    title: Schema.Attribute.Text;
  };
}

export interface PdpWhySection extends Struct.ComponentSchema {
  collectionName: 'components_pdp_why_sections';
  info: {
    description: '';
    displayName: 'Why Section';
  };
  attributes: {
    description: Schema.Attribute.Text;
    image_carousels: Schema.Attribute.Component<
      'banner.banner-carousel',
      false
    >;
    primary_image: Schema.Attribute.Component<'media.image', false>;
    show_component: Schema.Attribute.Boolean &
      Schema.Attribute.Required &
      Schema.Attribute.DefaultTo<true>;
    title: Schema.Attribute.Text;
  };
}

export interface PlpAtcStickyFooterCta extends Struct.ComponentSchema {
  collectionName: 'components_plp_atc_sticky_footer_ctas';
  info: {
    displayName: 'ATC Sticky Footer CTA';
  };
  attributes: {
    product: Schema.Attribute.Relation<'oneToOne', 'api::product.product'>;
  };
}

export interface PlpBadaamJustIngredients extends Struct.ComponentSchema {
  collectionName: 'components_plp_badaam_just_ingredients';
  info: {
    description: '';
    displayName: 'Badaam Just Ingredients';
  };
  attributes: {
    bg_color: Schema.Attribute.String &
      Schema.Attribute.CustomField<'plugin::color-picker.color'>;
    button: Schema.Attribute.Component<'elements.button', false>;
    ingredient_items: Schema.Attribute.Component<
      'plp.flavour-ingredient-items',
      true
    >;
    outer_bg_color: Schema.Attribute.String &
      Schema.Attribute.CustomField<'plugin::color-picker.color'>;
    subtitle: Schema.Attribute.Text;
    title: Schema.Attribute.Text;
  };
}

export interface PlpBadaamProductListing extends Struct.ComponentSchema {
  collectionName: 'components_plp_badaam_product_listings';
  info: {
    description: '';
    displayName: 'Badaam Product Listing';
  };
  attributes: {
    bg_color: Schema.Attribute.String &
      Schema.Attribute.CustomField<'plugin::color-picker.color'>;
    category: Schema.Attribute.Relation<'oneToOne', 'api::category.category'>;
    show_get_it_for_strip: Schema.Attribute.Boolean &
      Schema.Attribute.DefaultTo<true>;
    title: Schema.Attribute.Text;
    title_color: Schema.Attribute.String &
      Schema.Attribute.CustomField<'plugin::color-picker.color'>;
  };
}

export interface PlpBarkhana extends Struct.ComponentSchema {
  collectionName: 'components_plp_barkhanas';
  info: {
    displayName: 'Barkhana';
  };
  attributes: {
    barkhana_description: Schema.Attribute.Text;
    barkhana_thumbnail: Schema.Attribute.Component<
      'banner.single-banner',
      false
    >;
    barkhana_title: Schema.Attribute.Text;
    bg_color: Schema.Attribute.String &
      Schema.Attribute.CustomField<'plugin::color-picker.color'>;
    cta_text: Schema.Attribute.Text;
    long_description: Schema.Attribute.Text;
    short_description: Schema.Attribute.Text;
  };
}

export interface PlpBorderlessProductListing extends Struct.ComponentSchema {
  collectionName: 'components_plp_borderless_product_listings';
  info: {
    description: '';
    displayName: 'Borderless Product Listing';
  };
  attributes: {
    bg_color: Schema.Attribute.String &
      Schema.Attribute.CustomField<'plugin::color-picker.color'>;
    category: Schema.Attribute.Relation<'oneToOne', 'api::category.category'>;
    show_get_it_for_strip: Schema.Attribute.Boolean;
    title: Schema.Attribute.String;
    title_color: Schema.Attribute.String &
      Schema.Attribute.CustomField<'plugin::color-picker.color'>;
  };
}

export interface PlpBreadcrumb extends Struct.ComponentSchema {
  collectionName: 'components_plp_breadcrumbs';
  info: {
    displayName: 'Breadcrumb';
  };
  attributes: {
    show_breadcrumb: Schema.Attribute.Boolean &
      Schema.Attribute.DefaultTo<true>;
  };
}

export interface PlpChemicalWarningBanner extends Struct.ComponentSchema {
  collectionName: 'components_plp_chemical_warning_banners';
  info: {
    displayName: 'Chemical Warning Banner';
  };
  attributes: {
    warning_image: Schema.Attribute.Component<'media.image', false>;
  };
}

export interface PlpCollectionTitle extends Struct.ComponentSchema {
  collectionName: 'components_plp_collection_titles';
  info: {
    displayName: 'Collection Title';
  };
  attributes: {
    title: Schema.Attribute.Text;
  };
}

export interface PlpDarkChocolateProductListing extends Struct.ComponentSchema {
  collectionName: 'components_plp_dark_chocolate_product_listings';
  info: {
    description: '';
    displayName: 'Dark Chocolate Product Listing';
  };
  attributes: {
    bg_color: Schema.Attribute.String &
      Schema.Attribute.CustomField<'plugin::color-picker.color'>;
    category: Schema.Attribute.Relation<'oneToOne', 'api::category.category'>;
    show_get_it_for_strip: Schema.Attribute.Boolean;
    title: Schema.Attribute.Text;
    title_color: Schema.Attribute.String &
      Schema.Attribute.CustomField<'plugin::color-picker.color'>;
  };
}

export interface PlpDiwaliGiftBenefits extends Struct.ComponentSchema {
  collectionName: 'components_plp_diwali_gift_benefits';
  info: {
    displayName: 'Diwali Gift Benefits';
  };
  attributes: {
    bg_color: Schema.Attribute.String &
      Schema.Attribute.CustomField<'plugin::color-picker.color'>;
    gift_benefit_card_images: Schema.Attribute.Component<'media.icon', true>;
    thumb_color: Schema.Attribute.String &
      Schema.Attribute.CustomField<'plugin::color-picker.color'>;
    title: Schema.Attribute.Text;
    title_color: Schema.Attribute.String &
      Schema.Attribute.CustomField<'plugin::color-picker.color'>;
    track_color: Schema.Attribute.String &
      Schema.Attribute.CustomField<'plugin::color-picker.color'>;
  };
}

export interface PlpDiwaliGiftCollection extends Struct.ComponentSchema {
  collectionName: 'components_plp_diwali_gift_collections';
  info: {
    displayName: 'Diwali Gift Collection';
  };
  attributes: {
    bg_color: Schema.Attribute.String &
      Schema.Attribute.CustomField<'plugin::color-picker.color'>;
    festive_hamper_images: Schema.Attribute.Component<'media.icon', true>;
    subtitle: Schema.Attribute.Text;
    subtitle_color: Schema.Attribute.String &
      Schema.Attribute.CustomField<'plugin::color-picker.color'>;
    thumb_color: Schema.Attribute.String &
      Schema.Attribute.CustomField<'plugin::color-picker.color'>;
    title: Schema.Attribute.Text;
    title_color: Schema.Attribute.String &
      Schema.Attribute.CustomField<'plugin::color-picker.color'>;
    track_color: Schema.Attribute.String &
      Schema.Attribute.CustomField<'plugin::color-picker.color'>;
  };
}

export interface PlpDiwaliGiftNoteCard extends Struct.ComponentSchema {
  collectionName: 'components_plp_diwali_gift_note_cards';
  info: {
    displayName: 'Diwali Gift Note Card';
  };
  attributes: {
    bg_color: Schema.Attribute.String &
      Schema.Attribute.CustomField<'plugin::color-picker.color'>;
    festival_message_card: Schema.Attribute.Component<'media.image', false>;
    title: Schema.Attribute.Text;
    title_color: Schema.Attribute.String &
      Schema.Attribute.CustomField<'plugin::color-picker.color'>;
  };
}

export interface PlpDiwaliProductListing extends Struct.ComponentSchema {
  collectionName: 'components_plp_diwali_product_listings';
  info: {
    displayName: 'Diwali Product Listing';
  };
  attributes: {
    bg_color: Schema.Attribute.String &
      Schema.Attribute.CustomField<'plugin::color-picker.color'>;
    category: Schema.Attribute.Relation<'oneToOne', 'api::category.category'>;
    mobile_header_image: Schema.Attribute.Media<
      'images' | 'files' | 'videos' | 'audios'
    >;
    show_offers: Schema.Attribute.Boolean;
    thumb_color: Schema.Attribute.String &
      Schema.Attribute.CustomField<'plugin::color-picker.color'>;
    title: Schema.Attribute.String;
    title_color: Schema.Attribute.String &
      Schema.Attribute.CustomField<'plugin::color-picker.color'>;
    track_color: Schema.Attribute.String &
      Schema.Attribute.CustomField<'plugin::color-picker.color'>;
  };
}

export interface PlpFeaturedCategoriesManufacturerDetails
  extends Struct.ComponentSchema {
  collectionName: 'components_plp_featured_categories_manufacturer_details';
  info: {
    displayName: 'Featured Categories Manufacturer Details';
  };
  attributes: {
    category_title: Schema.Attribute.String;
    description: Schema.Attribute.RichText &
      Schema.Attribute.CustomField<
        'plugin::ckeditor5.CKEditor',
        {
          preset: 'defaultHtml';
        }
      >;
    manufacturer_details_card: Schema.Attribute.Component<
      'plp.manufacturer-details-card',
      true
    >;
    tab_title: Schema.Attribute.String;
  };
}

export interface PlpFlavourIngredientItems extends Struct.ComponentSchema {
  collectionName: 'components_plp_flavour_ingredient_items';
  info: {
    displayName: 'Flavour Ingredient Items';
  };
  attributes: {
    description: Schema.Attribute.Text;
    image: Schema.Attribute.Component<'media.icon', false>;
    percent: Schema.Attribute.Decimal;
    title: Schema.Attribute.Text;
  };
}

export interface PlpFlavourItemTitleIcon extends Struct.ComponentSchema {
  collectionName: 'components_plp_flavour_item_title_icons';
  info: {
    displayName: 'Flavour Item Title Icon';
  };
  attributes: {
    active_image: Schema.Attribute.Media<'images'>;
    image: Schema.Attribute.Media<'images'>;
  };
}

export interface PlpFlavourItems extends Struct.ComponentSchema {
  collectionName: 'components_plp_flavour_items';
  info: {
    description: '';
    displayName: 'Flavour Items';
  };
  attributes: {
    bg_color: Schema.Attribute.String &
      Schema.Attribute.CustomField<'plugin::color-picker.color'>;
    button: Schema.Attribute.Component<'elements.button', false>;
    flavour_product_item: Schema.Attribute.Component<
      'plp.flavour-product-item',
      false
    >;
    ingredient_items: Schema.Attribute.Component<
      'plp.flavour-ingredient-items',
      true
    >;
    title: Schema.Attribute.Text;
    title_icon: Schema.Attribute.Component<
      'plp.flavour-item-title-icon',
      false
    >;
  };
}

export interface PlpFlavourProductItem extends Struct.ComponentSchema {
  collectionName: 'components_plp_flavour_product_items';
  info: {
    description: '';
    displayName: 'Flavour Product Item';
  };
  attributes: {
    description: Schema.Attribute.Text;
    image: Schema.Attribute.Component<'media.icon', false>;
    subtitle: Schema.Attribute.Text;
    title: Schema.Attribute.Text;
  };
}

export interface PlpFloatingCta extends Struct.ComponentSchema {
  collectionName: 'components_plp_floating_ctas';
  info: {
    description: '';
    displayName: 'Floating CTA';
  };
  attributes: {
    bg_color: Schema.Attribute.String &
      Schema.Attribute.CustomField<'plugin::color-picker.color'>;
    button_text: Schema.Attribute.String;
    image: Schema.Attribute.Media<'images'>;
    primary_color: Schema.Attribute.String &
      Schema.Attribute.CustomField<'plugin::color-picker.color'>;
    product: Schema.Attribute.Relation<'oneToOne', 'api::product.product'>;
    title: Schema.Attribute.Text;
  };
}

export interface PlpHashtagComment extends Struct.ComponentSchema {
  collectionName: 'components_plp_hashtag_comments';
  info: {
    displayName: 'Hashtag Comment';
  };
  attributes: {
    text: Schema.Attribute.Text;
  };
}

export interface PlpIndulgentFlavours extends Struct.ComponentSchema {
  collectionName: 'components_plp_indulgent_flavours';
  info: {
    description: '';
    displayName: 'Indulgent Flavours';
  };
  attributes: {
    flavour_items: Schema.Attribute.Component<'plp.flavour-items', true>;
    subtitle: Schema.Attribute.Text;
    title: Schema.Attribute.Text;
  };
}

export interface PlpJustIngredientItems extends Struct.ComponentSchema {
  collectionName: 'components_plp_just_ingredient_items';
  info: {
    description: '';
    displayName: 'Just Ingredient Items';
  };
  attributes: {
    bg_color: Schema.Attribute.String &
      Schema.Attribute.CustomField<'plugin::color-picker.color'>;
    image: Schema.Attribute.Component<'media.icon', false>;
    ingredient_items: Schema.Attribute.Component<'elements.key-value', true>;
    primary_color: Schema.Attribute.String &
      Schema.Attribute.CustomField<'plugin::color-picker.color'>;
    title: Schema.Attribute.Text;
  };
}

export interface PlpJustIngredients extends Struct.ComponentSchema {
  collectionName: 'components_plp_just_ingredients';
  info: {
    description: '';
    displayName: 'Just Ingredients';
  };
  attributes: {
    just_ingredient_items: Schema.Attribute.Component<
      'plp.just-ingredient-items',
      true
    >;
    title: Schema.Attribute.Text;
  };
}

export interface PlpLongDescription extends Struct.ComponentSchema {
  collectionName: 'components_plp_long_descriptions';
  info: {
    description: '';
    displayName: 'Long Description';
  };
  attributes: {
    description: Schema.Attribute.Text;
  };
}

export interface PlpLoverOfMovement extends Struct.ComponentSchema {
  collectionName: 'components_plp_lover_of_movements';
  info: {
    description: '';
    displayName: 'Lover Of Movement';
  };
  attributes: {
    bg_color: Schema.Attribute.String &
      Schema.Attribute.CustomField<'plugin::color-picker.color'>;
    image: Schema.Attribute.Component<'banner.single-banner', false>;
    subtitle: Schema.Attribute.Text;
    title: Schema.Attribute.Text;
  };
}

export interface PlpManufacturerDetails extends Struct.ComponentSchema {
  collectionName: 'components_plp_manufacturer_details';
  info: {
    displayName: 'Manufacturer Details';
  };
  attributes: {
    card_details_wrapper_bg: Schema.Attribute.String &
      Schema.Attribute.CustomField<'plugin::color-picker.color'>;
    card_title_color: Schema.Attribute.String &
      Schema.Attribute.CustomField<'plugin::color-picker.color'>;
    featured_categories_manufacturer_details: Schema.Attribute.Component<
      'plp.featured-categories-manufacturer-details',
      true
    >;
    section_bg_color: Schema.Attribute.String &
      Schema.Attribute.CustomField<'plugin::color-picker.color'>;
    tab_heading_bg: Schema.Attribute.String &
      Schema.Attribute.CustomField<'plugin::color-picker.color'>;
  };
}

export interface PlpManufacturerDetailsCard extends Struct.ComponentSchema {
  collectionName: 'components_plp_manufacturer_details_cards';
  info: {
    displayName: 'Manufacturer Details Card';
  };
  attributes: {
    card_details: Schema.Attribute.Text;
    card_title: Schema.Attribute.Text;
    fssai_lic_no: Schema.Attribute.Text;
    manufacturing_facility_code: Schema.Attribute.Text;
  };
}

export interface PlpMilkChocolateProductListing extends Struct.ComponentSchema {
  collectionName: 'components_plp_milk_chocolate_product_listings';
  info: {
    description: '';
    displayName: 'Milk Chocolate Product Listing';
  };
  attributes: {
    bg_color: Schema.Attribute.String &
      Schema.Attribute.CustomField<'plugin::color-picker.color'>;
    category: Schema.Attribute.Relation<'oneToOne', 'api::category.category'>;
    title: Schema.Attribute.Text;
    title_color: Schema.Attribute.String &
      Schema.Attribute.CustomField<'plugin::color-picker.color'>;
  };
}

export interface PlpMuesliProductListing extends Struct.ComponentSchema {
  collectionName: 'components_plp_muesli_product_listings';
  info: {
    description: '';
    displayName: 'Borderless With Variant Product Listing';
  };
  attributes: {
    bg_color: Schema.Attribute.String &
      Schema.Attribute.CustomField<'plugin::color-picker.color'>;
    category: Schema.Attribute.Relation<'oneToOne', 'api::category.category'>;
    title: Schema.Attribute.Text;
    title_color: Schema.Attribute.String &
      Schema.Attribute.CustomField<'plugin::color-picker.color'>;
  };
}

export interface PlpMultiCategories extends Struct.ComponentSchema {
  collectionName: 'components_plp_multi_categories';
  info: {
    description: '';
    displayName: 'Multi Categories';
  };
  attributes: {
    multi_category_items: Schema.Attribute.Component<
      'plp.multi-category-items',
      true
    >;
    show_products_below: Schema.Attribute.Boolean &
      Schema.Attribute.DefaultTo<true>;
    subtitle: Schema.Attribute.Text;
    title: Schema.Attribute.Text;
  };
}

export interface PlpMultiCategoryItems extends Struct.ComponentSchema {
  collectionName: 'components_plp_multi_category_items';
  info: {
    description: '';
    displayName: 'Multi Category Items';
  };
  attributes: {
    category: Schema.Attribute.Relation<'oneToOne', 'api::category.category'>;
    color: Schema.Attribute.String &
      Schema.Attribute.CustomField<'plugin::color-picker.color'>;
    image: Schema.Attribute.Component<'media.icon', false>;
    product: Schema.Attribute.Relation<'oneToOne', 'api::product.product'>;
    product_card_type: Schema.Attribute.Enumeration<
      ['VARIANT_BUTTONS', 'VARIANT_DROPDOWN']
    > &
      Schema.Attribute.DefaultTo<'VARIANT_BUTTONS'>;
    show_get_it_for_strip: Schema.Attribute.Boolean;
    show_rating: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<true>;
    subtitle: Schema.Attribute.Text;
    title: Schema.Attribute.Text;
  };
}

export interface PlpNothingToHide extends Struct.ComponentSchema {
  collectionName: 'components_plp_nothing_to_hides';
  info: {
    description: '';
    displayName: 'Nothing To Hide';
  };
  attributes: {
    bg_color: Schema.Attribute.String &
      Schema.Attribute.CustomField<'plugin::color-picker.color'>;
    title: Schema.Attribute.Text;
    youtube_link: Schema.Attribute.Component<
      'media.external-media-embed',
      false
    >;
  };
}

export interface PlpPeanutButterProductListing extends Struct.ComponentSchema {
  collectionName: 'components_plp_peanut_butter_product_listings';
  info: {
    description: '';
    displayName: 'Peanut Butter Product Listing';
  };
  attributes: {
    card_lower_bg_color: Schema.Attribute.String &
      Schema.Attribute.CustomField<'plugin::color-picker.color'>;
    card_upper_bg_color: Schema.Attribute.String &
      Schema.Attribute.CustomField<'plugin::color-picker.color'>;
    category: Schema.Attribute.Relation<'oneToOne', 'api::category.category'>;
    description: Schema.Attribute.Text;
    footer_image: Schema.Attribute.Component<'media.icon', false>;
    show_get_it_for_strip: Schema.Attribute.Boolean;
    subtitle: Schema.Attribute.Text;
    title: Schema.Attribute.Text;
  };
}

export interface PlpPickYourProtein extends Struct.ComponentSchema {
  collectionName: 'components_plp_pick_your_proteins';
  info: {
    displayName: 'Pick Your Protein';
  };
  attributes: {
    bg_color: Schema.Attribute.String &
      Schema.Attribute.CustomField<'plugin::color-picker.color'>;
    protein_items: Schema.Attribute.Component<
      'plp.pick-your-protein-items',
      true
    >;
  };
}

export interface PlpPickYourProteinItems extends Struct.ComponentSchema {
  collectionName: 'components_plp_pick_your_protein_items';
  info: {
    displayName: 'Pick Your Protein Items';
  };
  attributes: {
    action_link: Schema.Attribute.Text;
    image: Schema.Attribute.Component<'media.image', false>;
  };
}

export interface PlpPlanProteinProductShowcase extends Struct.ComponentSchema {
  collectionName: 'components_plp_plan_protein_product_showcases';
  info: {
    displayName: 'Plan Protein Product Showcase';
  };
  attributes: {
    showcase_items: Schema.Attribute.Component<'elements.image-link', true>;
  };
}

export interface PlpPlantProteinCleanSection extends Struct.ComponentSchema {
  collectionName: 'components_plp_plant_protein_clean_sections';
  info: {
    displayName: 'Plant Protein Clean Section';
  };
  attributes: {
    excluded_ingredients: Schema.Attribute.Component<'elements.header', true>;
    feature_highlights: Schema.Attribute.Component<
      'elements.image-title',
      true
    >;
  };
}

export interface PlpPlantProteinFaQs extends Struct.ComponentSchema {
  collectionName: 'components_plp_plant_protein_fa_qs';
  info: {
    description: '';
    displayName: 'Plant Protein FAQs';
  };
  attributes: {
    faq_items: Schema.Attribute.Component<'faqs.faq-items', true>;
    title: Schema.Attribute.String;
  };
}

export interface PlpPlantProteinGreenRevolution extends Struct.ComponentSchema {
  collectionName: 'components_plp_plant_protein_green_revolutions';
  info: {
    displayName: 'Plant Protein Green Revolution';
  };
  attributes: {
    description: Schema.Attribute.Text;
    steps: Schema.Attribute.Component<
      'plp.plant-protein-green-revolution-item',
      true
    >;
  };
}

export interface PlpPlantProteinGreenRevolutionItem
  extends Struct.ComponentSchema {
  collectionName: 'components_plp_plant_protein_green_revolution_items';
  info: {
    displayName: 'Plant Protein Green Revolution Item';
  };
  attributes: {
    bg_image: Schema.Attribute.Component<'media.image', false>;
    description: Schema.Attribute.Text;
  };
}

export interface PlpPlantProteinPurityTestBanner
  extends Struct.ComponentSchema {
  collectionName: 'components_plp_plant_protein_purity_test_banners';
  info: {
    displayName: 'Plant Protein Purity Test Banner';
  };
  attributes: {
    action_link: Schema.Attribute.Component<'elements.button', false>;
    qr_image: Schema.Attribute.Media<'images'>;
    subtitle: Schema.Attribute.Text;
    title: Schema.Attribute.Text;
  };
}

export interface PlpPlantProteinRealPeopleRealReviews
  extends Struct.ComponentSchema {
  collectionName: 'components_plp_plant_protein_real_people_real_reviews';
  info: {
    description: '';
    displayName: 'Plant Protein Real People Real Reviews';
  };
  attributes: {
    videos: Schema.Attribute.Component<
      'plp.plant-protein-real-review-video-items',
      true
    >;
  };
}

export interface PlpPlantProteinRealReviewVideoItems
  extends Struct.ComponentSchema {
  collectionName: 'components_plp_plant_protein_real_review_video_items';
  info: {
    displayName: 'Plant Protein Real Review Video Items';
  };
  attributes: {
    thumbnail_image: Schema.Attribute.Media<'images'>;
    video: Schema.Attribute.Media<'videos'>;
  };
}

export interface PlpPlantProteinSachetPackCard extends Struct.ComponentSchema {
  collectionName: 'components_plp_plant_protein_sachet_pack_cards';
  info: {
    displayName: 'Plant Protein Sachet Pack Card';
  };
  attributes: {
    flavour_breakdown: Schema.Attribute.Component<
      'plp.sachet-pack-flavour-info',
      true
    >;
    sachet_pack_card: Schema.Attribute.Component<'plp.sachet-pack-card', false>;
  };
}

export interface PlpPlantProteinVideoCarousel extends Struct.ComponentSchema {
  collectionName: 'components_plp_plant_protein_video_carousels';
  info: {
    displayName: 'Plant Protein Video Carousel';
  };
  attributes: {
    videos: Schema.Attribute.Component<
      'plp.plant-protein-video-carousel-item',
      true
    >;
  };
}

export interface PlpPlantProteinVideoCarouselItem
  extends Struct.ComponentSchema {
  collectionName: 'components_plp_plant_protein_video_carousel_items';
  info: {
    displayName: 'Plant Protein Video Carousel Item';
  };
  attributes: {
    description: Schema.Attribute.Text;
    preview_video: Schema.Attribute.Media<'videos'>;
    video: Schema.Attribute.Media<'videos'>;
  };
}

export interface PlpPlantProteinYummySection extends Struct.ComponentSchema {
  collectionName: 'components_plp_plant_protein_yummy_sections';
  info: {
    description: '';
    displayName: 'Plant Protein Yummy';
  };
  attributes: {
    buttons: Schema.Attribute.Component<'elements.button', true>;
    image: Schema.Attribute.Component<'media.image', false>;
    title: Schema.Attribute.String;
  };
}

export interface PlpPlantVsWheyComparison extends Struct.ComponentSchema {
  collectionName: 'components_plp_plant_vs_whey_comparisons';
  info: {
    displayName: 'Plant Vs Whey Comparison';
  };
  attributes: {
    comparison_image: Schema.Attribute.Component<'media.image', false>;
  };
}

export interface PlpProcessImages extends Struct.ComponentSchema {
  collectionName: 'components_plp_process_images';
  info: {
    description: '';
    displayName: 'Process Images';
  };
  attributes: {
    bg_color: Schema.Attribute.String &
      Schema.Attribute.CustomField<'plugin::color-picker.color'>;
    images: Schema.Attribute.Component<'media.icon', true>;
    static_title: Schema.Attribute.Enumeration<['NONE', 'STOP_THINKING']> &
      Schema.Attribute.DefaultTo<'NONE'>;
    subtitle: Schema.Attribute.Text;
    subtitle_color: Schema.Attribute.String &
      Schema.Attribute.CustomField<'plugin::color-picker.color'>;
    title: Schema.Attribute.RichText &
      Schema.Attribute.CustomField<
        'plugin::ckeditor5.CKEditor',
        {
          preset: 'defaultHtml';
        }
      >;
    title_color: Schema.Attribute.String &
      Schema.Attribute.CustomField<'plugin::color-picker.color'>;
  };
}

export interface PlpProteinBarProProductListing extends Struct.ComponentSchema {
  collectionName: 'components_plp_protein_bar_pro_product_listings';
  info: {
    description: '';
    displayName: 'Protein Bar Pro Product Listing';
  };
  attributes: {
    bg_color: Schema.Attribute.String &
      Schema.Attribute.CustomField<'plugin::color-picker.color'>;
    category: Schema.Attribute.Relation<'oneToOne', 'api::category.category'>;
    show_get_it_for_strip: Schema.Attribute.Boolean;
    title: Schema.Attribute.Text;
    title_color: Schema.Attribute.String &
      Schema.Attribute.CustomField<'plugin::color-picker.color'>;
  };
}

export interface PlpProteinPowderProductListing extends Struct.ComponentSchema {
  collectionName: 'components_plp_protein_powder_product_listings';
  info: {
    description: '';
    displayName: 'Protein Powder Product Listing';
  };
  attributes: {
    bg_color: Schema.Attribute.String &
      Schema.Attribute.CustomField<'plugin::color-picker.color'>;
    category: Schema.Attribute.Relation<'oneToOne', 'api::category.category'>;
    product_card_width: Schema.Attribute.Enumeration<['FIXED', 'DYNAMIC']> &
      Schema.Attribute.DefaultTo<'FIXED'>;
    show_get_it_for_strip: Schema.Attribute.Boolean;
    show_offers: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<true>;
    show_rating: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<true>;
    thumb_color: Schema.Attribute.String &
      Schema.Attribute.CustomField<'plugin::color-picker.color'>;
    title: Schema.Attribute.Text;
    title_color: Schema.Attribute.String &
      Schema.Attribute.CustomField<'plugin::color-picker.color'>;
    track_color: Schema.Attribute.String &
      Schema.Attribute.CustomField<'plugin::color-picker.color'>;
  };
}

export interface PlpProteinScratchCard extends Struct.ComponentSchema {
  collectionName: 'components_plp_protein_scratch_cards';
  info: {
    displayName: 'Protein Scratch Card Template';
  };
  attributes: {};
}

export interface PlpProteinTruth extends Struct.ComponentSchema {
  collectionName: 'components_plp_protein_truths';
  info: {
    displayName: 'Protein Truth';
  };
  attributes: {
    bg_color: Schema.Attribute.String &
      Schema.Attribute.CustomField<'plugin::color-picker.color'>;
    call_to_action_text: Schema.Attribute.String;
    heading: Schema.Attribute.String;
    reveal_point: Schema.Attribute.Component<'plp.reveal-points', true>;
    youtube_url: Schema.Attribute.Text;
  };
}

export interface PlpRealPeopleRealReviewComments
  extends Struct.ComponentSchema {
  collectionName: 'components_plp_real_people_real_review_comments';
  info: {
    description: '';
    displayName: 'Real People Real Review Comments';
  };
  attributes: {
    bg_color: Schema.Attribute.String &
      Schema.Attribute.CustomField<'plugin::color-picker.color'>;
    comment_items: Schema.Attribute.Component<'plp.review-comment-items', true>;
    title: Schema.Attribute.Text;
  };
}

export interface PlpRevealPoints extends Struct.ComponentSchema {
  collectionName: 'components_plp_reveal_points';
  info: {
    displayName: 'Reveal Points';
  };
  attributes: {
    point_text: Schema.Attribute.Text;
  };
}

export interface PlpReviewCommentItems extends Struct.ComponentSchema {
  collectionName: 'components_plp_review_comment_items';
  info: {
    displayName: 'Review Comment Items';
  };
  attributes: {
    comment: Schema.Attribute.RichText &
      Schema.Attribute.CustomField<
        'plugin::ckeditor5.CKEditor',
        {
          preset: 'defaultHtml';
        }
      >;
    name: Schema.Attribute.String;
    ratings: Schema.Attribute.Decimal;
  };
}

export interface PlpSachetBanner extends Struct.ComponentSchema {
  collectionName: 'components_plp_sachet_banners';
  info: {
    description: '';
    displayName: 'Sachet Banner';
  };
  attributes: {
    bg_color: Schema.Attribute.String &
      Schema.Attribute.CustomField<'plugin::color-picker.color'>;
    description: Schema.Attribute.Text;
    image: Schema.Attribute.Media<'images'>;
    product: Schema.Attribute.Relation<'oneToOne', 'api::product.product'>;
    title: Schema.Attribute.Text;
  };
}

export interface PlpSachetPackCard extends Struct.ComponentSchema {
  collectionName: 'components_plp_sachet_pack_cards';
  info: {
    displayName: 'Sachet Pack Card';
  };
  attributes: {
    image: Schema.Attribute.Media<'images'>;
    link: Schema.Attribute.String;
    subtitle: Schema.Attribute.Text;
    title: Schema.Attribute.String;
  };
}

export interface PlpSachetPackFlavourInfo extends Struct.ComponentSchema {
  collectionName: 'components_plp_sachet_pack_flavour_infos';
  info: {
    displayName: 'Sachet Pack Flavour Info';
  };
  attributes: {
    color: Schema.Attribute.String &
      Schema.Attribute.CustomField<'plugin::color-picker.color'>;
    flavour_name: Schema.Attribute.String;
    protein_grams: Schema.Attribute.String;
    sachet_count: Schema.Attribute.String;
  };
}

export interface PlpShopChocolate extends Struct.ComponentSchema {
  collectionName: 'components_plp_shop_chocolates';
  info: {
    description: '';
    displayName: 'Shop Chocolate';
  };
  attributes: {
    bg_color: Schema.Attribute.String &
      Schema.Attribute.CustomField<'plugin::color-picker.color'>;
    button: Schema.Attribute.Component<'elements.button', false>;
    images: Schema.Attribute.Component<'media.icon', true>;
    primary_color: Schema.Attribute.String &
      Schema.Attribute.CustomField<'plugin::color-picker.color'>;
    subtitle: Schema.Attribute.Text;
    title: Schema.Attribute.Text;
  };
}

export interface PlpTwoSidedProductBanner extends Struct.ComponentSchema {
  collectionName: 'components_plp_two_sided_product_banners';
  info: {
    displayName: 'Two Sided Product Banner';
  };
  attributes: {
    banner_1: Schema.Attribute.Component<'banner.single-banner', false>;
    banner_2: Schema.Attribute.Component<'banner.single-banner', false>;
  };
}

export interface PlpUnpackingVideo extends Struct.ComponentSchema {
  collectionName: 'components_plp_unpacking_videos';
  info: {
    displayName: 'Unpacking Video';
  };
  attributes: {
    bg_color: Schema.Attribute.String &
      Schema.Attribute.CustomField<'plugin::color-picker.color'>;
    video: Schema.Attribute.Media<'videos'>;
  };
}

export interface PlpUsVsThem extends Struct.ComponentSchema {
  collectionName: 'components_plp_us_vs_thems';
  info: {
    description: '';
    displayName: 'Us vs Them';
  };
  attributes: {
    bg_color: Schema.Attribute.String &
      Schema.Attribute.CustomField<'plugin::color-picker.color'>;
    bg_image: Schema.Attribute.Media<'images'>;
    image: Schema.Attribute.Media<'images'>;
    subtitle: Schema.Attribute.Text;
    title: Schema.Attribute.Text;
  };
}

export interface PlpWhyChooseUs extends Struct.ComponentSchema {
  collectionName: 'components_plp_why_choose_uses';
  info: {
    description: '';
    displayName: 'Why Choose Us';
  };
  attributes: {
    bg_color: Schema.Attribute.String &
      Schema.Attribute.CustomField<'plugin::color-picker.color'>;
    bg_image: Schema.Attribute.Component<'media.icon', false>;
    items: Schema.Attribute.Component<'common.flippable-card-items', true>;
    title: Schema.Attribute.Text;
  };
}

export interface PrivacyPolicyPrivacyPolicy extends Struct.ComponentSchema {
  collectionName: 'components_privacy_policy_privacy_policies';
  info: {
    displayName: 'Privacy Policy';
  };
  attributes: {
    privacy_policy_items: Schema.Attribute.Component<
      'privacy-policy.privacy-policy-items',
      true
    >;
    title: Schema.Attribute.Text;
  };
}

export interface PrivacyPolicyPrivacyPolicyItems
  extends Struct.ComponentSchema {
  collectionName: 'components_privacy_policy_privacy_policy_items';
  info: {
    displayName: 'Privacy Policy Items';
  };
  attributes: {
    description: Schema.Attribute.RichText &
      Schema.Attribute.CustomField<
        'plugin::ckeditor5.CKEditor',
        {
          preset: 'defaultHtml';
        }
      >;
    title: Schema.Attribute.String;
  };
}

export interface ReferReferAndEarn extends Struct.ComponentSchema {
  collectionName: 'components_refer_refer_and_earns';
  info: {
    description: '';
    displayName: 'Refer & Earn';
  };
  attributes: {
    form: Schema.Attribute.Component<'refer.refer-and-earn-form', false>;
    on_submit: Schema.Attribute.Component<
      'refer.refer-and-earn-thank-you-page',
      false
    >;
  };
}

export interface ReferReferAndEarnForm extends Struct.ComponentSchema {
  collectionName: 'components_refer_refer_and_earn_forms';
  info: {
    displayName: 'Refer & Earn Form';
  };
  attributes: {
    image: Schema.Attribute.Media<'images'>;
    title: Schema.Attribute.RichText &
      Schema.Attribute.CustomField<
        'plugin::ckeditor5.CKEditor',
        {
          preset: 'defaultHtml';
        }
      >;
  };
}

export interface ReferReferAndEarnThankYouPage extends Struct.ComponentSchema {
  collectionName: 'components_refer_refer_and_earn_thank_you_pages';
  info: {
    description: '';
    displayName: 'Refer & Earn Thank you Page';
  };
  attributes: {
    description: Schema.Attribute.RichText &
      Schema.Attribute.CustomField<
        'plugin::ckeditor5.CKEditor',
        {
          preset: 'defaultHtml';
        }
      >;
    image: Schema.Attribute.Media<'images'>;
    link: Schema.Attribute.Text;
  };
}

export interface ReviewTemplatesRealPeopleReviewsTemplate
  extends Struct.ComponentSchema {
  collectionName: 'components_review_templates_real_people_reviews_templates';
  info: {
    description: '';
    displayName: 'Real People Reviews Template';
  };
  attributes: {};
}

export interface ReviewTemplatesVerifiedReviewsTemplate
  extends Struct.ComponentSchema {
  collectionName: 'components_review_templates_verified_reviews_templates';
  info: {
    description: '';
    displayName: 'Verified Reviews Template';
  };
  attributes: {};
}

export interface ReviewsCelebrityStars extends Struct.ComponentSchema {
  collectionName: 'components_reviews_celebrity_stars';
  info: {
    description: '';
    displayName: 'Celebrity Stars';
  };
  attributes: {
    bg_color: Schema.Attribute.String &
      Schema.Attribute.CustomField<'plugin::color-picker.color'>;
    stars: Schema.Attribute.Component<'reviews.stars', true>;
  };
}

export interface ReviewsCommunityCommentItems extends Struct.ComponentSchema {
  collectionName: 'components_reviews_community_comment_items';
  info: {
    description: '';
    displayName: 'Community Comment Items';
  };
  attributes: {
    comment: Schema.Attribute.Text;
    comment_platform: Schema.Attribute.Enumeration<
      ['INSTAGRAM', 'TWITTER', 'LINKEDIN']
    >;
    username: Schema.Attribute.Text;
  };
}

export interface ReviewsCommunityPostItems extends Struct.ComponentSchema {
  collectionName: 'components_reviews_community_post_items';
  info: {
    description: '';
    displayName: 'Community Post Items';
  };
  attributes: {
    comment_items: Schema.Attribute.Component<
      'reviews.community-comment-items',
      true
    >;
    comments_count: Schema.Attribute.Integer;
    likes_count: Schema.Attribute.Integer;
    redirect_link: Schema.Attribute.Text;
    shared_count: Schema.Attribute.Integer;
    thumbnail_image: Schema.Attribute.Media<'images'>;
  };
}

export interface ReviewsContentCommentItems extends Struct.ComponentSchema {
  collectionName: 'components_reviews_content_comment_items';
  info: {
    displayName: 'Content Comment Items';
  };
  attributes: {
    comment: Schema.Attribute.Text;
    username: Schema.Attribute.String;
  };
}

export interface ReviewsContentItems extends Struct.ComponentSchema {
  collectionName: 'components_reviews_content_items';
  info: {
    description: '';
    displayName: 'Content Items';
  };
  attributes: {
    comments: Schema.Attribute.Component<'reviews.content-comment-items', true>;
    ratings: Schema.Attribute.Text;
    read_more_comment_link: Schema.Attribute.Text;
    title: Schema.Attribute.Text;
    youtube_link: Schema.Attribute.Text;
  };
}

export interface ReviewsFamCommentItems extends Struct.ComponentSchema {
  collectionName: 'components_reviews_fam_comment_items';
  info: {
    description: '';
    displayName: 'Fam Comment Items';
  };
  attributes: {
    company_logo: Schema.Attribute.Media<'images'>;
    fam_comment: Schema.Attribute.Text;
    fam_designation: Schema.Attribute.String;
    fam_image: Schema.Attribute.Media<'images'>;
    fam_name: Schema.Attribute.String;
  };
}

export interface ReviewsGangItems extends Struct.ComponentSchema {
  collectionName: 'components_reviews_gang_items';
  info: {
    description: '';
    displayName: 'Gang Items';
  };
  attributes: {
    redirect_link: Schema.Attribute.Text;
    thumbnail_image: Schema.Attribute.Media<'images'>;
    total_followers: Schema.Attribute.String;
  };
}

export interface ReviewsInfluencerMarketingAndTruthSayers
  extends Struct.ComponentSchema {
  collectionName: 'components_reviews_influencer_marketing_and_truth_sayers';
  info: {
    description: '';
    displayName: 'Influencer Marketing & Truth Sayers';
  };
  attributes: {
    influencer_truth: Schema.Attribute.Component<
      'reviews.influencer-truth',
      false
    >;
    truth_sayers: Schema.Attribute.Component<'reviews.truth-sayers', false>;
  };
}

export interface ReviewsInfluencerTruth extends Struct.ComponentSchema {
  collectionName: 'components_reviews_influencer_truths';
  info: {
    description: '';
    displayName: 'Influencer Truth';
  };
  attributes: {
    description: Schema.Attribute.Text;
    mobile_bg_color: Schema.Attribute.String &
      Schema.Attribute.CustomField<'plugin::color-picker.color'>;
    mobile_description_color: Schema.Attribute.String &
      Schema.Attribute.CustomField<'plugin::color-picker.color'>;
    mobile_text_color: Schema.Attribute.String &
      Schema.Attribute.CustomField<'plugin::color-picker.color'>;
    title: Schema.Attribute.Text;
    web_bg_color: Schema.Attribute.String &
      Schema.Attribute.CustomField<'plugin::color-picker.color'>;
    web_description_color: Schema.Attribute.String &
      Schema.Attribute.CustomField<'plugin::color-picker.color'>;
    web_title_color: Schema.Attribute.String &
      Schema.Attribute.CustomField<'plugin::color-picker.color'>;
    youtube_link: Schema.Attribute.Text;
  };
}

export interface ReviewsJoinTheGang extends Struct.ComponentSchema {
  collectionName: 'components_reviews_join_the_gangs';
  info: {
    description: '';
    displayName: 'Join The Gang';
  };
  attributes: {
    bg_color: Schema.Attribute.String &
      Schema.Attribute.CustomField<'plugin::color-picker.color'>;
    instagram: Schema.Attribute.Component<'reviews.gang-items', false>;
    title: Schema.Attribute.String;
    twitter: Schema.Attribute.Component<'reviews.gang-items', false>;
    youtube: Schema.Attribute.Component<'reviews.gang-items', false>;
  };
}

export interface ReviewsLoveForContent extends Struct.ComponentSchema {
  collectionName: 'components_reviews_love_for_contents';
  info: {
    description: '';
    displayName: 'Love For Content';
  };
  attributes: {
    bg_color: Schema.Attribute.String &
      Schema.Attribute.CustomField<'plugin::color-picker.color'>;
    content_items: Schema.Attribute.Component<'reviews.content-items', true>;
    youtube_link: Schema.Attribute.Text;
  };
}

export interface ReviewsLovewallRealPeopleReviewItems
  extends Struct.ComponentSchema {
  collectionName: 'components_reviews_lovewall_real_people_review_items';
  info: {
    description: '';
    displayName: 'Lovewall Real People Review Items';
  };
  attributes: {
    comment: Schema.Attribute.Text;
    comment_platform: Schema.Attribute.Enumeration<
      ['INSTAGRAM', 'TWITTER', 'LINKEDIN']
    >;
    name: Schema.Attribute.String;
    redirect_link: Schema.Attribute.Text;
    review_image: Schema.Attribute.Component<'media.icon', false>;
    user_image: Schema.Attribute.Component<'media.icon', false>;
    username: Schema.Attribute.String;
  };
}

export interface ReviewsLovewallRealPeopleReviews
  extends Struct.ComponentSchema {
  collectionName: 'components_reviews_lovewall_real_people_reviews';
  info: {
    description: '';
    displayName: 'Lovewall Real People Reviews';
  };
  attributes: {
    bg_color: Schema.Attribute.String &
      Schema.Attribute.CustomField<'plugin::color-picker.color'>;
    review_items: Schema.Attribute.Component<
      'reviews.lovewall-real-people-review-items',
      true
    >;
    title: Schema.Attribute.Text;
  };
}

export interface ReviewsOurCommunity extends Struct.ComponentSchema {
  collectionName: 'components_reviews_our_communities';
  info: {
    description: '';
    displayName: 'Our Community';
  };
  attributes: {
    bg_image: Schema.Attribute.Media<'images'>;
    bottom_image: Schema.Attribute.Component<'media.icon', false>;
    community_post_items: Schema.Attribute.Component<
      'reviews.community-post-items',
      true
    >;
  };
}

export interface ReviewsPressQuoteItems extends Struct.ComponentSchema {
  collectionName: 'components_reviews_press_quote_items';
  info: {
    description: '';
    displayName: 'Press Quote Items';
  };
  attributes: {
    press_logo: Schema.Attribute.Media<
      'images' | 'files' | 'videos' | 'audios'
    >;
    quote: Schema.Attribute.Text;
    redirect_link: Schema.Attribute.Text;
  };
}

export interface ReviewsRealPeopleReviews extends Struct.ComponentSchema {
  collectionName: 'components_reviews_real_people_reviews';
  info: {
    description: '';
    displayName: 'Real People Reviews';
  };
  attributes: {
    bg_color: Schema.Attribute.String &
      Schema.Attribute.CustomField<'plugin::color-picker.color'>;
    bg_image: Schema.Attribute.Component<'media.icon', false>;
    review_items: Schema.Attribute.Component<'common.flippable-card', false>;
    title: Schema.Attribute.Text;
  };
}

export interface ReviewsReviewConfig extends Struct.ComponentSchema {
  collectionName: 'components_reviews_review_configs';
  info: {
    displayName: 'Review Configurations';
  };
  attributes: {
    review_popup_image: Schema.Attribute.Media<
      'images' | 'files' | 'videos' | 'audios'
    >;
    review_promo_code: Schema.Attribute.String;
    review_promo_popup: Schema.Attribute.Blocks;
    review_thankyou_popup: Schema.Attribute.Blocks;
  };
}

export interface ReviewsStars extends Struct.ComponentSchema {
  collectionName: 'components_reviews_stars';
  info: {
    description: '';
    displayName: 'Star Items';
  };
  attributes: {
    star_image: Schema.Attribute.Media<
      'images' | 'files' | 'videos' | 'audios'
    >;
    star_name: Schema.Attribute.String;
    star_post: Schema.Attribute.Media<'images'>;
  };
}

export interface ReviewsStartupFam extends Struct.ComponentSchema {
  collectionName: 'components_reviews_startup_fams';
  info: {
    description: '';
    displayName: 'Startup Fam';
  };
  attributes: {
    bg_color: Schema.Attribute.String &
      Schema.Attribute.CustomField<'plugin::color-picker.color'>;
    fam_comment_items: Schema.Attribute.Component<
      'reviews.fam-comment-items',
      true
    >;
  };
}

export interface ReviewsStopThePress extends Struct.ComponentSchema {
  collectionName: 'components_reviews_stop_the_presses';
  info: {
    description: '';
    displayName: 'Stop the Press';
  };
  attributes: {
    bg_color: Schema.Attribute.String &
      Schema.Attribute.CustomField<'plugin::color-picker.color'>;
    bottom_icon: Schema.Attribute.Media<'images'>;
    press_quotes: Schema.Attribute.Component<'reviews.press-quote-items', true>;
    title: Schema.Attribute.RichText &
      Schema.Attribute.CustomField<
        'plugin::ckeditor5.CKEditor',
        {
          preset: 'defaultHtml';
        }
      >;
  };
}

export interface ReviewsTruthSayerItems extends Struct.ComponentSchema {
  collectionName: 'components_reviews_truth_sayer_items';
  info: {
    displayName: 'Truth Sayer Items';
  };
  attributes: {
    image: Schema.Attribute.Media<'images'>;
    name: Schema.Attribute.String;
    username: Schema.Attribute.String;
  };
}

export interface ReviewsTruthSayers extends Struct.ComponentSchema {
  collectionName: 'components_reviews_truth_sayers';
  info: {
    description: '';
    displayName: 'Truth Sayers';
  };
  attributes: {
    bg_color: Schema.Attribute.String &
      Schema.Attribute.CustomField<'plugin::color-picker.color'>;
    items: Schema.Attribute.Component<'reviews.truth-sayer-items', true>;
    title_image: Schema.Attribute.Component<'media.icon', false>;
  };
}

export interface SearchSearchKeywords extends Struct.ComponentSchema {
  collectionName: 'components_search_search_keywords';
  info: {
    description: '';
    displayName: 'Search Keywords';
  };
  attributes: {
    keyword_items: Schema.Attribute.Component<'elements.link-text', true>;
    title: Schema.Attribute.RichText &
      Schema.Attribute.CustomField<
        'plugin::ckeditor5.CKEditor',
        {
          preset: 'defaultHtml';
        }
      >;
  };
}

export interface SearchSearchUpsellCollections extends Struct.ComponentSchema {
  collectionName: 'components_search_search_upsell_collections';
  info: {
    description: '';
    displayName: 'Search Upsell Collections';
  };
  attributes: {
    category: Schema.Attribute.Relation<'oneToOne', 'api::category.category'>;
    title: Schema.Attribute.RichText &
      Schema.Attribute.CustomField<
        'plugin::ckeditor5.CKEditor',
        {
          preset: 'defaultHtml';
        }
      >;
  };
}

export interface SharedOpenGraph extends Struct.ComponentSchema {
  collectionName: 'components_shared_open_graphs';
  info: {
    displayName: 'openGraph';
    icon: 'project-diagram';
  };
  attributes: {
    ogDescription: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 200;
      }>;
    ogImage: Schema.Attribute.Media<'images'>;
    ogTitle: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 70;
      }>;
    ogType: Schema.Attribute.String;
    ogUrl: Schema.Attribute.String;
  };
}

export interface SharedSeo extends Struct.ComponentSchema {
  collectionName: 'components_shared_seos';
  info: {
    description: '';
    displayName: 'seo';
    icon: 'search';
  };
  attributes: {
    canonicalURL: Schema.Attribute.String;
    is_indexed: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<true>;
    keywords: Schema.Attribute.Text;
    metaDescription: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 160;
        minLength: 50;
      }>;
    metaImage: Schema.Attribute.Media<'images'>;
    metaTitle: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 60;
      }>;
    openGraph: Schema.Attribute.Component<'shared.open-graph', false>;
    structuredData: Schema.Attribute.JSON;
  };
}

export interface SurpriseQrForm extends Struct.ComponentSchema {
  collectionName: 'components_surprise_qr_forms';
  info: {
    description: '';
    displayName: 'Form';
  };
  attributes: {
    bg_color: Schema.Attribute.String &
      Schema.Attribute.CustomField<'plugin::color-picker.color'>;
    on_form_submission: Schema.Attribute.Component<
      'surprise-qr.form-submission-item',
      false
    >;
    options: Schema.Attribute.Component<'common.titles', true>;
    primary_color: Schema.Attribute.String &
      Schema.Attribute.CustomField<'plugin::color-picker.color'>;
    question: Schema.Attribute.Text;
    side_image: Schema.Attribute.Component<'media.icon', false>;
    submit_button_title: Schema.Attribute.String;
  };
}

export interface SurpriseQrFormSubmissionItem extends Struct.ComponentSchema {
  collectionName: 'components_surprise_qr_form_submission_items';
  info: {
    description: '';
    displayName: 'Form Submission Item';
  };
  attributes: {
    action_link: Schema.Attribute.Text;
    button_title: Schema.Attribute.Text;
    coupon_code: Schema.Attribute.String;
    coupon_code_image: Schema.Attribute.Media<'images'>;
    description: Schema.Attribute.String &
      Schema.Attribute.CustomField<
        'plugin::title-formatter.title-formatter',
        {
          enableBold: true;
          enableItalic: true;
          enableUnderline: true;
          minLength: 0;
        }
      >;
    success_title: Schema.Attribute.Text;
  };
}

declare module '@strapi/strapi' {
  export module Public {
    export interface ComponentSchemas {
      'banner.banner-carousel': BannerBannerCarousel;
      'banner.banner-with-title': BannerBannerWithTitle;
      'banner.protein-banner': BannerProteinBanner;
      'banner.single-banner': BannerSingleBanner;
      'career.employee-images': CareerEmployeeImages;
      'career.employee-photo-grid': CareerEmployeePhotoGrid;
      'career.hiring-process': CareerHiringProcess;
      'career.job-positions': CareerJobPositions;
      'career.people-living-value-items': CareerPeopleLivingValueItems;
      'career.people-living-values': CareerPeopleLivingValues;
      'career.stop-the-lies': CareerStopTheLies;
      'career.value-items': CareerValueItems;
      'career.values': CareerValues;
      'career.whole-gang': CareerWholeGang;
      'career.youtube-banner': CareerYoutubeBanner;
      'cart.cart-announcement-bar': CartCartAnnouncementBar;
      'cart.discount-progress-tracker': CartDiscountProgressTracker;
      'certificates.certificate-items': CertificatesCertificateItems;
      'certificates.certificate-manager': CertificatesCertificateManager;
      'common.announcement-bar': CommonAnnouncementBar;
      'common.bottom-nav-bar': CommonBottomNavBar;
      'common.cashback': CommonCashback;
      'common.flippable-card': CommonFlippableCard;
      'common.flippable-card-items': CommonFlippableCardItems;
      'common.marquee': CommonMarquee;
      'common.menu': CommonMenu;
      'common.press-logo-marquee': CommonPressLogoMarquee;
      'common.social-media': CommonSocialMedia;
      'common.titles': CommonTitles;
      'common.whatsapp-icon': CommonWhatsappIcon;
      'contact-us.chat-button': ContactUsChatButton;
      'contact-us.contact-info': ContactUsContactInfo;
      'contact-us.contact-info-items': ContactUsContactInfoItems;
      'contact-us.contact-us': ContactUsContactUs;
      'contact-us.contact-us-page': ContactUsContactUsPage;
      'contact-us.fa-qs': ContactUsFaQs;
      'contact-us.faq-section': ContactUsFaqSection;
      'contact-us.faq-section-items': ContactUsFaqSectionItems;
      'contact-us.working-hours': ContactUsWorkingHours;
      'elements.button': ElementsButton;
      'elements.header': ElementsHeader;
      'elements.html-editor': ElementsHtmlEditor;
      'elements.icon-title': ElementsIconTitle;
      'elements.image': ElementsImage;
      'elements.image-link': ElementsImageLink;
      'elements.image-title': ElementsImageTitle;
      'elements.key-value': ElementsKeyValue;
      'elements.link-text': ElementsLinkText;
      'elements.title': ElementsTitle;
      'faqs.faq-items': FaqsFaqItems;
      'faqs.faq-template': FaqsFaqTemplate;
      'faqs.faqs': FaqsFaqs;
      'header.external-links': HeaderExternalLinks;
      'header.header-menu': HeaderHeaderMenu;
      'header.menu-items': HeaderMenuItems;
      'homepage.barkhana-tabs': HomepageBarkhanaTabs;
      'homepage.big-food-did-item': HomepageBigFoodDidItem;
      'homepage.fixing-food': HomepageFixingFood;
      'homepage.flawed-video-items': HomepageFlawedVideoItems;
      'homepage.go-truth-seekers': HomepageGoTruthSeekers;
      'homepage.head-to-infinite-love': HomepageHeadToInfiniteLove;
      'homepage.press-quote-items': HomepagePressQuoteItems;
      'homepage.real-food': HomepageRealFood;
      'homepage.real-food-categories': HomepageRealFoodCategories;
      'homepage.real-food-is-flawed': HomepageRealFoodIsFlawed;
      'homepage.real-people-love': HomepageRealPeopleLove;
      'homepage.rebuilding-the-trust': HomepageRebuildingTheTrust;
      'homepage.stars-love-us': HomepageStarsLoveUs;
      'homepage.stop-the-press': HomepageStopThePress;
      'homepage.trust-building-food-items': HomepageTrustBuildingFoodItems;
      'homepage.virtual-barkhana': HomepageVirtualBarkhana;
      'homepage.who-broke-trust': HomepageWhoBrokeTrust;
      'kitchen.delivery': KitchenDelivery;
      'kitchen.experiment': KitchenExperiment;
      'kitchen.information-items': KitchenInformationItems;
      'kitchen.kitchen-title': KitchenKitchenTitle;
      'kitchen.know-what-you-eat': KitchenKnowWhatYouEat;
      'kitchen.order-now-information': KitchenOrderNowInformation;
      'kitchen.promises': KitchenPromises;
      'kitchen.smoothie-collection': KitchenSmoothieCollection;
      'kitchen.web-header': KitchenWebHeader;
      'layout.device-type': LayoutDeviceType;
      'layout.food-safety-app': LayoutFoodSafetyApp;
      'layout.footer-menu': LayoutFooterMenu;
      'layout.footer-payment-providers': LayoutFooterPaymentProviders;
      'media.external-media-embed': MediaExternalMediaEmbed;
      'media.icon': MediaIcon;
      'media.image': MediaImage;
      'media.image-or-video': MediaImageOrVideo;
      'media.lottie-file': MediaLottieFile;
      'media.tagged-banner-carousel': MediaTaggedBannerCarousel;
      'media.video': MediaVideo;
      'media.video-web-and-mobile': MediaVideoWebAndMobile;
      'pdp-templates.banner-template': PdpTemplatesBannerTemplate;
      'pdp-templates.certificate-banner-template': PdpTemplatesCertificateBannerTemplate;
      'pdp-templates.clean-plant-protein-template': PdpTemplatesCleanPlantProteinTemplate;
      'pdp-templates.got-a-question-template': PdpTemplatesGotAQuestionTemplate;
      'pdp-templates.ingredient-details-template': PdpTemplatesIngredientDetailsTemplate;
      'pdp-templates.key-features-template': PdpTemplatesKeyFeaturesTemplate;
      'pdp-templates.nutritional-facts-template': PdpTemplatesNutritionalFactsTemplate;
      'pdp-templates.plant-perfection-shoppable-video-template': PdpTemplatesPlantPerfectionShoppableVideoTemplate;
      'pdp-templates.product-additional-description-template': PdpTemplatesProductAdditionalDescriptionTemplate;
      'pdp-templates.product-details-extra-template': PdpTemplatesProductDetailsExtraTemplate;
      'pdp-templates.quickly-added-template': PdpTemplatesQuicklyAddedTemplate;
      'pdp-templates.review-template': PdpTemplatesReviewTemplate;
      'pdp-templates.sachet-banner-template': PdpTemplatesSachetBannerTemplate;
      'pdp-templates.whats-inside-template': PdpTemplatesWhatsInsideTemplate;
      'pdp-templates.why-section-template': PdpTemplatesWhySectionTemplate;
      'pdp-templates.yummy-template': PdpTemplatesYummyTemplate;
      'pdp.clean-plant-protein': PdpCleanPlantProtein;
      'pdp.delivery-options': PdpDeliveryOptions;
      'pdp.ingredient-details': PdpIngredientDetails;
      'pdp.key-features': PdpKeyFeatures;
      'pdp.nutritional-fact-details': PdpNutritionalFactDetails;
      'pdp.nutritional-fact-items': PdpNutritionalFactItems;
      'pdp.nutritional-fact-sub-items': PdpNutritionalFactSubItems;
      'pdp.nutritional-facts': PdpNutritionalFacts;
      'pdp.offer': PdpOffer;
      'pdp.plant-perfection-shoppable-video-items': PdpPlantPerfectionShoppableVideoItems;
      'pdp.plant-perfection-shoppable-videos': PdpPlantPerfectionShoppableVideos;
      'pdp.policy-info': PdpPolicyInfo;
      'pdp.policy-rule': PdpPolicyRule;
      'pdp.policy-section': PdpPolicySection;
      'pdp.policy-type-card': PdpPolicyTypeCard;
      'pdp.product-additional-description': PdpProductAdditionalDescription;
      'pdp.product-details-extra': PdpProductDetailsExtra;
      'pdp.return-policy-modal': PdpReturnPolicyModal;
      'pdp.sachet-banner': PdpSachetBanner;
      'pdp.what-more': PdpWhatMore;
      'pdp.whats-inside': PdpWhatsInside;
      'pdp.whats-inside-details': PdpWhatsInsideDetails;
      'pdp.why-section': PdpWhySection;
      'plp.atc-sticky-footer-cta': PlpAtcStickyFooterCta;
      'plp.badaam-just-ingredients': PlpBadaamJustIngredients;
      'plp.badaam-product-listing': PlpBadaamProductListing;
      'plp.barkhana': PlpBarkhana;
      'plp.borderless-product-listing': PlpBorderlessProductListing;
      'plp.breadcrumb': PlpBreadcrumb;
      'plp.chemical-warning-banner': PlpChemicalWarningBanner;
      'plp.collection-title': PlpCollectionTitle;
      'plp.dark-chocolate-product-listing': PlpDarkChocolateProductListing;
      'plp.diwali-gift-benefits': PlpDiwaliGiftBenefits;
      'plp.diwali-gift-collection': PlpDiwaliGiftCollection;
      'plp.diwali-gift-note-card': PlpDiwaliGiftNoteCard;
      'plp.diwali-product-listing': PlpDiwaliProductListing;
      'plp.featured-categories-manufacturer-details': PlpFeaturedCategoriesManufacturerDetails;
      'plp.flavour-ingredient-items': PlpFlavourIngredientItems;
      'plp.flavour-item-title-icon': PlpFlavourItemTitleIcon;
      'plp.flavour-items': PlpFlavourItems;
      'plp.flavour-product-item': PlpFlavourProductItem;
      'plp.floating-cta': PlpFloatingCta;
      'plp.hashtag-comment': PlpHashtagComment;
      'plp.indulgent-flavours': PlpIndulgentFlavours;
      'plp.just-ingredient-items': PlpJustIngredientItems;
      'plp.just-ingredients': PlpJustIngredients;
      'plp.long-description': PlpLongDescription;
      'plp.lover-of-movement': PlpLoverOfMovement;
      'plp.manufacturer-details': PlpManufacturerDetails;
      'plp.manufacturer-details-card': PlpManufacturerDetailsCard;
      'plp.milk-chocolate-product-listing': PlpMilkChocolateProductListing;
      'plp.muesli-product-listing': PlpMuesliProductListing;
      'plp.multi-categories': PlpMultiCategories;
      'plp.multi-category-items': PlpMultiCategoryItems;
      'plp.nothing-to-hide': PlpNothingToHide;
      'plp.peanut-butter-product-listing': PlpPeanutButterProductListing;
      'plp.pick-your-protein': PlpPickYourProtein;
      'plp.pick-your-protein-items': PlpPickYourProteinItems;
      'plp.plan-protein-product-showcase': PlpPlanProteinProductShowcase;
      'plp.plant-protein-clean-section': PlpPlantProteinCleanSection;
      'plp.plant-protein-fa-qs': PlpPlantProteinFaQs;
      'plp.plant-protein-green-revolution': PlpPlantProteinGreenRevolution;
      'plp.plant-protein-green-revolution-item': PlpPlantProteinGreenRevolutionItem;
      'plp.plant-protein-purity-test-banner': PlpPlantProteinPurityTestBanner;
      'plp.plant-protein-real-people-real-reviews': PlpPlantProteinRealPeopleRealReviews;
      'plp.plant-protein-real-review-video-items': PlpPlantProteinRealReviewVideoItems;
      'plp.plant-protein-sachet-pack-card': PlpPlantProteinSachetPackCard;
      'plp.plant-protein-video-carousel': PlpPlantProteinVideoCarousel;
      'plp.plant-protein-video-carousel-item': PlpPlantProteinVideoCarouselItem;
      'plp.plant-protein-yummy-section': PlpPlantProteinYummySection;
      'plp.plant-vs-whey-comparison': PlpPlantVsWheyComparison;
      'plp.process-images': PlpProcessImages;
      'plp.protein-bar-pro-product-listing': PlpProteinBarProProductListing;
      'plp.protein-powder-product-listing': PlpProteinPowderProductListing;
      'plp.protein-scratch-card': PlpProteinScratchCard;
      'plp.protein-truth': PlpProteinTruth;
      'plp.real-people-real-review-comments': PlpRealPeopleRealReviewComments;
      'plp.reveal-points': PlpRevealPoints;
      'plp.review-comment-items': PlpReviewCommentItems;
      'plp.sachet-banner': PlpSachetBanner;
      'plp.sachet-pack-card': PlpSachetPackCard;
      'plp.sachet-pack-flavour-info': PlpSachetPackFlavourInfo;
      'plp.shop-chocolate': PlpShopChocolate;
      'plp.two-sided-product-banner': PlpTwoSidedProductBanner;
      'plp.unpacking-video': PlpUnpackingVideo;
      'plp.us-vs-them': PlpUsVsThem;
      'plp.why-choose-us': PlpWhyChooseUs;
      'privacy-policy.privacy-policy': PrivacyPolicyPrivacyPolicy;
      'privacy-policy.privacy-policy-items': PrivacyPolicyPrivacyPolicyItems;
      'refer.refer-and-earn': ReferReferAndEarn;
      'refer.refer-and-earn-form': ReferReferAndEarnForm;
      'refer.refer-and-earn-thank-you-page': ReferReferAndEarnThankYouPage;
      'review-templates.real-people-reviews-template': ReviewTemplatesRealPeopleReviewsTemplate;
      'review-templates.verified-reviews-template': ReviewTemplatesVerifiedReviewsTemplate;
      'reviews.celebrity-stars': ReviewsCelebrityStars;
      'reviews.community-comment-items': ReviewsCommunityCommentItems;
      'reviews.community-post-items': ReviewsCommunityPostItems;
      'reviews.content-comment-items': ReviewsContentCommentItems;
      'reviews.content-items': ReviewsContentItems;
      'reviews.fam-comment-items': ReviewsFamCommentItems;
      'reviews.gang-items': ReviewsGangItems;
      'reviews.influencer-marketing-and-truth-sayers': ReviewsInfluencerMarketingAndTruthSayers;
      'reviews.influencer-truth': ReviewsInfluencerTruth;
      'reviews.join-the-gang': ReviewsJoinTheGang;
      'reviews.love-for-content': ReviewsLoveForContent;
      'reviews.lovewall-real-people-review-items': ReviewsLovewallRealPeopleReviewItems;
      'reviews.lovewall-real-people-reviews': ReviewsLovewallRealPeopleReviews;
      'reviews.our-community': ReviewsOurCommunity;
      'reviews.press-quote-items': ReviewsPressQuoteItems;
      'reviews.real-people-reviews': ReviewsRealPeopleReviews;
      'reviews.review-config': ReviewsReviewConfig;
      'reviews.stars': ReviewsStars;
      'reviews.startup-fam': ReviewsStartupFam;
      'reviews.stop-the-press': ReviewsStopThePress;
      'reviews.truth-sayer-items': ReviewsTruthSayerItems;
      'reviews.truth-sayers': ReviewsTruthSayers;
      'search.search-keywords': SearchSearchKeywords;
      'search.search-upsell-collections': SearchSearchUpsellCollections;
      'shared.open-graph': SharedOpenGraph;
      'shared.seo': SharedSeo;
      'surprise-qr.form': SurpriseQrForm;
      'surprise-qr.form-submission-item': SurpriseQrFormSubmissionItem;
    }
  }
}
