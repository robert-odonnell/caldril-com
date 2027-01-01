# Caldril.com

[Caldril.com](https://caldril.com) introduces the [Caldril TypeScript compiler and runtime](https://github.com/robert-odonnell/caldril-system). The [capabilities and grants overview](https://caldril.com/#grants) links to the [hosting guide and command builder](https://caldril.dev/hosting). It serves static HTML with locally hosted fonts and artwork. The live playground is served by [Caldril.dev](https://github.com/robert-odonnell/caldril-dev) at `/embed`. The parent accepts height updates only from the configured frame and origin.

The [durable execution overview](https://caldril.com/#durable) links to the .NET approval example on Caldril.dev. The browser host runs the interactive TypeScript example. When updating the release, match `version` in `scripts/build.mjs` to the public NuGet release and the developer site. The homepage is the only canonical page in `/sitemap.xml`.

## Check the wording

Use [ISO 24495-1:2023](https://www.iso.org/standard/78907.html) as a plain-language guide. Write for someone deciding whether Caldril fits their app. Explain what the app controls before introducing terms such as *host* and *grant*.

Ask a first-time visitor to run the discount rule, find the permission for reading a file and explain where the approval example runs. Watch for steps they miss or words they have to look up. Revise those passages and try the tasks again on a phone and a desktop.

## Local development

Use Node 24 and npm.

```sh
npm ci --ignore-scripts
npm run build
npm test
npm run dev
```

Open [the local site](http://127.0.0.1:4173). Rebuild after edits. To test the embedded compiler, run the developer site alongside this one and set `CALDRIL_DEV_ORIGIN=http://127.0.0.1:4174` and `CALDRIL_COM_ORIGIN=http://127.0.0.1:4173` before building both sites. The developer site limits which origins can embed it.

## Deployment

GitHub Actions verifies the static output on pull requests. Pushes to main build and deploy `dist` to Azure Static Web Apps. The site-specific deployment token lives in the repository secret `AZURE_STATIC_WEB_APPS_API_TOKEN`. For preview deployments, set both origin variables in GitHub. Remove both for the canonical domains.

The build produces an XML sitemap, robots file, structured data, social preview and a 404 page. The UI uses Geist, Space Grotesk, JetBrains Mono and Lucide. The output includes license notices under `/licenses/`.

The site source is [MIT licensed](LICENSE).
