import Head from "next/head";

export default function Meta() {
  return (
    <Head>
      <title>Yakiniku Oro Recipes</title>
      <meta name="viewport" content="width=device-width, initial-scale=1" />
      <meta name="description" content="Luxury-styled, scalable yakiniku recipes with bottling output and revenue forecast." />
      <meta property="og:title" content="Yakiniku Oro Recipes" />
      <meta property="og:description" content="Luxury-styled, scalable yakiniku recipes with bottling output and revenue forecast." />
      <meta property="og:type" content="website" />
      <meta property="og:image" content="/favicon.ico" />
      <link rel="icon" href="/favicon.ico" />
    </Head>
  );
}
