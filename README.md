This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

## Designer workspace demo

Visit `/designer` to create project boards and save products, materials, and
finishes from product detail pages. This is a local demo: boards are stored in
the current browser and device, with no account, server-side storage, or
cross-device sync.

Example category, material, finish, and product records were added as
unpublished drafts in Sanity. Review and update the drafts in Studio before
publishing them to the live catalog. The sample product reuses an existing
catalog image.

## Dependency maintenance

Use `npm ci` to install the exact versions recorded in `package-lock.json`.
The dependency overrides in `package.json` patch Sanity CLI transitive
dependencies without downgrading Sanity: the AWS credential-provider pin works
around an upstream dependency range for an unpublished version, and the
`@vercel/frameworks` overrides select patched same-major `js-yaml` and
`smol-toml` releases. Recheck these overrides during routine dependency
updates and remove them when upstream ranges are corrected.
