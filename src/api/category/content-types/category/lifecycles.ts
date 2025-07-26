"use strict";

const categoryRevalidate = async (handle) => {
  try {
    const response = await fetch(
      `${process.env.STRAPI_ADMIN_WEBSITE_URL}/api/revalidate?secret=${process.env.STRAPI_ADMIN_REVALIDATE_SECRET}`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ path: `/categories/${handle}` }),
      }
    );

    if (!response.ok) {
      throw new Error(`Revalidation failed: ${response.status}`);
    }
  } catch (error) {
    console.error("Revalidation error:", error);
  }
};

module.exports = {
  async afterUpdate(event) {
    await categoryRevalidate(event.result.handle);
  },
};
