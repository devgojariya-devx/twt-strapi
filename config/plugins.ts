export default ({ env }) => ({
  graphql: {
    config: {
      endpoint: "/graphql",
      shadowCRUD: true,
      playgroundAlways: true,
      depthLimit: 25,
      amountLimit: 250,
      defaultLimit: 50,
      maxLimit: 1000,
      apolloServer: {
        tracing: false,
        introspection: true,
        cache: "bounded",
      },
    },
  },
  sentry: {
    enabled: env("SENTRY_ENABLED", "false") === "true",
    config: {
      dsn: env("SENTRY_DSN"),
      sendMetadata: true,
    },
  },
  "strapi-cache": {
    enabled: env("ENABLE_STRAPI_CACHE", "false") === "true",
    config: {
      debug: true, // Enable debug logs
      // max: 1000, // Maximum number of items in the cache (only for memory cache)
      ttl: 24 * 1000 * 60 * 60, // Time to live for cache items (1 day)
      // size: 1024 * 1024 * 1024, // Maximum size of the cache (1 GB) (only for memory cache)
      allowStale: false, // Allow stale cache items (only for memory cache)
      cacheableRoutes: [], // Caches routes which start with these paths (if empty array, all '/api' routes are cached)
      provider: "redis", // Cache provider ('memory' or 'redis')
      redisConfig: env("REDIS_URL") || {
        host: env("REDIS_HOST", "localhost"),
        port: env.int("REDIS_PORT", 6379),
        username: env("REDIS_USERNAME", "default"),
        password: env("REDIS_PASSWORD", ""),
      }, // Redis config takes either a string or an object see https://ioredis.readthedocs.io/en/stable/README for references to what object is available, the object or string is passed directly to ioredis client (if using Redis)
      cacheHeaders: true, // Plugin also stores response headers in the cache (set to false if you don't want to cache headers)
      cacheAuthorizedRequests: true,
    },
  },
  "schemas-to-ts": {
    enabled: true,
    config: {
      acceptedNodeEnvs: ["development"],
      commonInterfacesFolderName: "schemas-to-ts",
      alwaysAddEnumSuffix: true,
      alwaysAddComponentSuffix: false,
      usePrettierIfAvailable: true,
      logLevel: 2,
      destinationFolder: undefined,
    },
  },
  revalidate: {
    enabled: true,
    resolve: "./src/plugins/revalidate",
  },
  upload: {
    config: {
      provider: "aws-s3",
      providerOptions: {
        baseUrl: `https://${env("AWS_CDN_DOMAIN")}`,
        rootPath: env("CDN_ROOT_PATH", "public/cms"),
        s3Options: {
          credentials: {
            accessKeyId: env("AWS_ACCESS_KEY_ID"),
            secretAccessKey: env("AWS_SECRET_ACCESS_KEY"),
          },
          region: env("AWS_REGION", "ap-south-1"),
          params: {
            ACL: env("AWS_ACL", "public-read"),
            signedUrlExpires: env("AWS_SIGNED_URL_EXPIRES", 15 * 60),
            Bucket: env("AWS_BUCKET"),
          },
        },
      },
      actionOptions: {
        upload: {},
        uploadStream: {},
        delete: {},
      },
    },
  },
  email: {
    config: {
      provider: "nodemailer",
      providerOptions: {
        host: env("SMTP_HOST"),
        port: env.int("SMTP_PORT", 587),
        secure: env.bool("SMTP_SECURE", false),
        auth: {
          user: env("SMTP_USER"),
          pass: env("SMTP_PASS"),
        },
      },
      settings: {
        defaultFrom: env("SMTP_FROM"),
        defaultReplyTo: env("SMTP_REPLY_TO", env("SMTP_FROM")),
      },
    },
  },
});
