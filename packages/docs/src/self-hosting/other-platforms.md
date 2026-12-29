# Deploy on other platforms

Sealednotes works best on **Cloudflare Pages + KV** (zero-config serverless hosting on the free tier) or any **Node.js / Docker** host.

## Cloudflare Pages + KV (Recommended)

1. Create a Cloudflare KV namespace (e.g. `sealednotes-kv`).
2. Connect your repository in **Workers & Pages → Create → Pages → Connect to Git**.
3. Use these build settings:
   - **Framework preset:** `None`
   - **Build command:** `bash packages/deploy-cloudflare/build.sh`
   - **Build output directory:** `packages/deploy-cloudflare/dist`
4. Add environment variables:
   - `STORAGE_DRIVER` = `cloudflare-kv`
   - `NODE_VERSION` = `22`
5. Under **Settings → Bindings**, add a KV namespace binding named `notes` pointing to your KV namespace, then redeploy.

## Need Another Platform?

If you would like to see a deployment guide for another platform, email [sealednotesfunction@gmail.com](mailto:sealednotesfunction@gmail.com?subject=Sealednotes%20Platform%20Request) or open an issue on the [GitHub repository](https://github.com/Shouvikdasprojects/sealednotes/issues/new/choose).
