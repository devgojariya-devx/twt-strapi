import type { Core } from '@strapi/strapi';

const controller = ({ strapi }: { strapi: Core.Strapi }) => ({
  async index(ctx) {
    try {
      const { path, bulkOption } = ctx.request.body;

      if (!path && !bulkOption) {
        return ctx.badRequest('Either path or bulk option is required');
      }

      // Handle single page revalidation
      if (path) {
        const response = await fetch(
          `${process.env.STRAPI_ADMIN_WEBSITE_URL}/api/revalidate?secret=${process.env.STRAPI_ADMIN_REVALIDATE_SECRET}`,
          {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
            },
            body: JSON.stringify({ path }),
          }
        );

        if (!response.ok) {
          const error = (await response.json()) as { message: string };
          throw new Error(error.message || 'Failed to revalidate');
        }

        const data = await response.json();
        return ctx.send(data);
      }

      // Handle bulk revalidation
      const response = await fetch(
        `${process.env.STRAPI_ADMIN_WEBSITE_URL}/api/revalidate?secret=${process.env.STRAPI_ADMIN_REVALIDATE_SECRET}`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ bulkOption }),
        }
      );

      if (!response.ok) {
        const error = (await response.json()) as { message: string };
        throw new Error(error.message || 'Failed to revalidate');
      }

      const data = await response.json();
      return ctx.send(data);
    } catch (error) {
      console.error('Revalidation error:', error);
      return ctx.badRequest(error.message);
    }
  },
});

export default controller;
