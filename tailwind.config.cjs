module.exports = {
  content: ['./src/**/*.{astro,html,js,ts,jsx,tsx,md}'],
  theme: {
    extend: {
      colors: {
        primary: '#0f172a',
        /* Chapter palette — premium dark base, one accent per chapter.
           Round 5: deeper ink, brighter accent variants for gradients. */
        ink: '#05080f',          /* page base — deeper, richer */
        ink2: '#070d1a',         /* secondary ink */
        panel: '#0d1526',        /* card/panel base */
        accent: '#22d3ee',       /* data cyan (was #06b6d4) — also the default link/button accent */
        data: '#22d3ee',         /* Chapter 01 · The Work — data engineering */
        dataBright: '#67e8f9',   /* bright cyan for gradient ends */
        dataDeep: '#0e7490',     /* deep teal for gradients/borders */
        edu: '#a78bfa',          /* Chapter 02 · The Education — violet */
        eduBright: '#c4b5fd',    /* bright violet for gradient ends */
        gold: '#e9b949',         /* Chapter 03 · The Game — brighter gold (was #c99a24) */
        goldBright: '#fcd34d',   /* bright gold for gradient ends */
        pitch: '#4ade80',        /* cricket green — scoreboard life, targets */
        agency: '#fb7185',       /* Chapter 04 · The Agency — rose */
        agencyBright: '#fda4af', /* bright rose for gradient ends */
        lens: '#fb923c',         /* Chapter 05 · The Lens — warm amber */
        lensBright: '#fdba74',   /* bright amber for gradient ends */
      },
      fontFamily: {
        display: ['Georgia', "'Times New Roman'", 'serif']
      }
    }
  },
  plugins: []
};
