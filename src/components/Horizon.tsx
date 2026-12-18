/** The skyline is drawn once, with repeatable variation in each forest layer. */
function forest(seed: number, color: string, height: number, terrain: (x: number) => number) {
  let n = seed;
  const rand = () => (n = (n * 16807) % 2147483647) / 2147483647;
  let d = 'M0 330';
  for (let x = 0; x < 910; x += 4) {
    const y = terrain(x);
    d += 'L' + x + ' ' + y.toFixed(1);
  }
  d += 'V330Z';
  const trees = [];
  for (let x = 0; x < 900; x += height * 0.075 + rand() * height * 0.12) {
    const h = height * (0.25 + rand() * 0.86);
    trees.push(
      <use
        key={x}
        href="#fir"
        transform={`translate(${x.toFixed(1)},${(terrain(x) + 3).toFixed(1)}) scale(${(h / 100).toFixed(2)})`}
      />,
    );
  }
  return (
    <g fill={color}>
      <path d={d} />
      {trees}
    </g>
  );
}

const scenery = (
  <svg className="horizon" viewBox="0 0 900 320" preserveAspectRatio="xMaxYMid slice" aria-hidden="true">
    <defs>
      <linearGradient id="sky" x2="0" y2="1">
        <stop stopColor="#10233d" />
        <stop offset=".36" stopColor="#276884" />
        <stop offset=".6" stopColor="#71b7b2" />
        <stop offset=".8" stopColor="#ffd8a2" />
      </linearGradient>
      <radialGradient id="sunlight">
        <stop stopColor="#ffbd7f" stopOpacity=".9" />
        <stop offset="1" stopColor="#ffca91" stopOpacity="0" />
      </radialGradient>
      <linearGradient id="dusk" x2="0" y2="1">
        <stop stopColor="#27617a" />
        <stop offset="1" stopColor="#66a2a8" />
      </linearGradient>
      <path
        id="fir"
        d="M0 -100L-4 -76L-2 -78L-8 -63L-4 -65L-11 -52L-7 -54L-15 -41L-8 -44L-18 -27L-10 -30L-20 -14L-13 -17L-23 -5L-2 -9L-2 0H2V-10L22 -4L13 -17L19 -14L10 -30L17 -28L8 -43L14 -40L6 -56L11 -53L4 -67L8 -63L2 -80L4 -78Z"
      />
      <path id="bird" d="M-9 -2 Q-4 -2 0 2 Q3 -4 9 -5 Q3 -2 0 5Z" />
    </defs>
    <path fill="url(#sky)" d="M0 0H900V320H0Z" />
    <ellipse cx="542" cy="174" rx="266" ry="145" fill="url(#sunlight)" />
    {Array.from({ length: 83 }, (_, i) => (
      <circle
        key={i}
        cx={(i * 193) % 889}
        cy={(i * i * 19) % 113}
        r={0.42 + (i % 5) * 0.13}
        fill="#fff"
        opacity={0.25 + (i % 6) * 0.1}
      />
    ))}
    <circle cx="540" cy="149" r="44" fill="#ffedbe" />
    <g fill="#ffdeb0" opacity=".6">
      <path d="M282 131l82 -4 30 1 27 -4 52 2 58 5zM394 139l68 -3 43 2zM554 155l79 -6 52 6zM631 98l65 -6 18 3 69 -2 89 6zM266 103l95 -7 39 3 49 4z" />
    </g>
    <path
      fill="#688e9d"
      d="M0 190L334 128L396 165L451 137L484 164L506 158L547 182L633 120L685 146L771 97L900 147V320H0Z"
    />
    <path
      fill="#b6ccca"
      d="M411 158L451 137L478 159L451 145L446 152L444 146ZM583 157L633 120L662 135L633 127L620 146L618 135Z"
    />
    <path
      fill="url(#dusk)"
      d="M0 122L244 169L319 109L347 126L365 121L442 178L473 172L526 202L581 169L607 172L686 138L741 159L844 103L900 122V320H0Z"
    />
    <path
      fill="#102f4a"
      opacity=".5"
      d="M319 109L347 126L365 121L442 178L389 160L363 139L373 159ZM581 169L522 211L617 197Z"
    />
    <g fill="#153348">
      <use href="#bird" transform="translate(596 91) scale(.85)" />
      <use href="#bird" transform="translate(618 82) scale(.55)" />
      <use href="#bird" transform="translate(625 102) scale(.45)" />
    </g>
    {forest(12, '#21536a', 23, (x) => 185 + 39 * Math.sin((x - 381) / 105) + 7 * Math.cos(x / 30))}
    {forest(62, '#103a51', 42, (x) => 220 + 38 * Math.sin((x - 318) / 108) + 11 * Math.sin(x / 44))}
    <g fill="#091f32" stroke="#091f32">
      <path d="M678 216L692 111H740L754 213H747L735 119H698L685 216Z" />
      <path
        fill="none"
        strokeWidth="4"
        d="M686 158H747L693 116M739 117L686 158L751 207M745 158L681 207"
      />
      <path d="M668 109H765V116H668ZM680 79H751V110H680Z" />
      <path d="M672 80L716 61L760 80Z" />
      <path strokeWidth="2" d="M716 66V24M709 35H723M711 41H721M736 78V57H740V78" />
      <circle cx="716" cy="24" r="2" fill="#ff9779" stroke="none" />
      <path fill="#ffc579" d="M685 84H748V99H685Z" />
      <path fill="#ff9862" d="M685 84H709V99H685Z" />
      <path strokeWidth="3" d="M694 83V101M706 83V101M717 83V101M729 83V101M741 83V101" />
      <path
        fill="none"
        strokeWidth="1.8"
        d="M669 110V100H764V110M676 100V110M757 100V110M742 115L784 171H764M750 115L792 171M755 132H763M763 143H771M771 154H779M779 165H787"
      />
      <path
        fill="none"
        strokeWidth="1.4"
        d="M757 112Q805 161 863 109L913 130M757 116Q805 171 863 111M863 100V188M853 109H873"
      />
    </g>
    {forest(217, '#0a2336', 35, (x) => 238 + 34 * Math.sin(x / 67) + 23 * Math.cos(x / 82))}
    <path fill="#081d30" d="M592 264L646 210L678 202L716 192L755 195L797 181L900 153V320H590Z" />
    {forest(710, '#061728', 74, (x) => 258 + 62 * Math.sin((x - 348) / 113) + 16 * Math.cos(x / 43))}
    <g fill="#061728">
      <use href="#fir" transform="translate(837 223) scale(1.34)" />
      <use href="#fir" transform="translate(882 214) scale(1.85)" />
      <use href="#fir" transform="translate(393 310) scale(1.25)" />
    </g>
  </svg>
);

export function Horizon() {
  return scenery;
}
