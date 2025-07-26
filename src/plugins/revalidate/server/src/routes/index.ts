export default [
  {
    method: 'POST',
    path: '/revalidate',
    handler: 'controller.index',
    config: {
      policies: [],
      auth: false,
    },
  },
];
