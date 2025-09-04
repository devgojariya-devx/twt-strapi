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
        secure: env.bool("SMTP_SECURE", env.int("SMTP_PORT", 587) === 465),
        auth: {
          user: env("SMTP_USER"),
          pass: env("SMTP_PASS"),
        },
        pool: env.bool("SMTP_POOL", true),
        maxConnections: env.int("SMTP_MAX_CONNECTIONS", 5),
        maxMessages: env.int("SMTP_MAX_MESSAGES", 100),
        connectionTimeout: env.int("SMTP_CONNECTION_TIMEOUT_MS", 10000),
        greetingTimeout: env.int("SMTP_GREETING_TIMEOUT_MS", 10000),
        socketTimeout: env.int("SMTP_SOCKET_TIMEOUT_MS", 60000),
      },
      settings: {
        defaultFrom: env("SMTP_FROM"),
        defaultReplyTo: env("SMTP_REPLY_TO", env("SMTP_FROM")),
      },
    },
  },
});
