"use strict";

const variantRevalidate = async (handle) => {
  try {
    const response = await fetch(
      `${process.env.STRAPI_ADMIN_WEBSITE_URL}/api/revalidate?secret=${process.env.STRAPI_ADMIN_REVALIDATE_SECRET}`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ path: `/products/${handle}` }),
      }
    );

    if (!response.ok) {
      throw new Error(`Revalidation failed: ${response.status}`);
    }
  } catch (error) {
    console.error("Detailed revalidation error:", error);
  }
};

module.exports = {
  async afterUpdate(event) {
    const document = await strapi
      .documents("api::product-variant.product-variant")
      .findOne({
        documentId: event.result.documentId,
        populate: ["product"],
        fields: ["sku"],
      });
    console.log("afterUpdate event :>> ", document);
    if (document && document.product && document.product.handle) {
      await variantRevalidate(document.product.handle);
    }
  },
};
