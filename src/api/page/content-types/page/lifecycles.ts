"use strict";

const revalidate = async (handle) => {
  try {
    const response = await fetch(
      `${process.env.STRAPI_ADMIN_WEBSITE_URL}/api/revalidate?secret=${process.env.STRAPI_ADMIN_REVALIDATE_SECRET}`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ path: handle }),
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
    if (event.result.page_type === "PAGE")
      await revalidate(`/pages/${event.result.handle}`);
    else if (event.result.page_type === "CATEGORY")
      await revalidate(`/categories/${event.result.handle}`);
    else if (event.result.page_type === "MARKET [Without Header-Footer]")
      await revalidate(`/market/${event.result.handle}`);
    else if (event.result.page_type === "INDEX") await revalidate("/");
  },
};
