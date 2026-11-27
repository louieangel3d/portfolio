/*
  ALL PROJECTS LIVE HERE.
  To add a project: copy one block, change the text, and put the files in the
  "images" folder. "media" lists file names in that folder; the first one is
  the thumbnail, and clicking a project opens all of them.

  category: "3d", "motion" or "brand" (used by the filter buttons on the Work page)
  featured: true shows it on the homepage (keep it to about 6)
*/
const PROJECTS = [
  {client: "Storekit", tag: "Creative Lead · Campaigns · Film · Social", category: "graphic", featured: true, what: "Leading creative across brand films, customer stories, logo animation, app visuals and social.", thumb: "storekit-teaser.mp4", media: ["storekit-film.mp4","storekit-boom.webp","storekit-globe.mp4","field-map.mp4","pints-stat.webp","ezgif-optimize.mp4","salad-statement.mp4","crust-hero.webp","crust-title.mp4","crust-quote.webp"]},
  {client: "tapl", tag: "Brand · Social campaign · App UI", category: "graphic", featured: true, what: "Launch social campaign for tapl, an app for finding pubs with pool, board games and quizzes: art direction, layouts, copy and app UI visuals.", media: ["tapl-1.webp","tapl-2.webp","tapl-4.webp","tapl-3.webp","tapl-5.webp","tapl-6.webp","tapl-7.webp"]},
  {client: "Kingswood", tag: "Brand · Print · Social", category: "graphic", featured: true, what: "Brochures, badges, social posts and a logo animation for an outdoor education provider.", media: ["kingswood-magazine.webp","gif-ad.mp4","kingswood-badge.webp","kingswood-review.webp","kw-thrive.mp4"]},
  {client: "Hylo Athletics", tag: "Campaign · Paid social", category: "graphic", featured: true, what: "Ad campaign and product visuals for a running shoe brand.", media: ["hylo-bounce.webp","hylo-durable.webp","render-1.webp"]},
  {client: "EDGELORD", tag: "Brand · Social · Motion", category: "graphic", featured: true, what: "Brand identity, social and web assets for a knife brand, from kinetic type to product shots.", media: ["edgelord-poster.webp","chopping-falling.mp4","spinning-razor.mp4","render-1-1.webp"]},
  {client: "PONGO", tag: "Launch · Paid social", category: "graphic", featured: true, what: "Launch and paid Meta ad creative for a dog accessories brand.", media: ["pongo.webp","reel2.mp4","trail-city.webp"]},
  {client: "SOLAR", tag: "Packaging · Brand concept", category: "graphic", featured: true, what: "Packaging and brand concept for an SPF range, with product sheets and 3D visuals.", media: ["solar-stick.webp","solar-pot.webp","solar-deck.webp"]},
  {client: "FÜM", tag: "Packaging · Product visuals · Motion", category: "graphic", what: "Launch visuals for a flavoured air device: product renders in two finishes, packaging and animated social content.", thumb: "fum-box.mp4", media: ["fum-box.mp4","fum-grass.mp4","fum-light.webp","fum-dark.webp","fum-open.webp"]},
  {client: "Ultimate Adventure", tag: "Social · Web launch", category: "motion", what: "Website launch promo and seasonal social ads.", media: ["ultimate-adventure-phones.webp","ua-camping.webp"]},
  {client: "Pizza Pilgrims", tag: "Motion · Campaign", category: "motion", what: "Stop-motion and app mock-ups for an ordering launch.", media: ["stopmo.mp4","pizza-pilgrims.webp"]},
  {client: "Sustainable Design Summit", tag: "Event branding", category: "graphic", what: "Event identity and poster campaign for ExCeL London.", media: ["sds-poster.webp","sds-pile.webp","sds-cutouts.webp"]},
  {client: "TheGutCo", tag: "Content · Photography · Social", category: "graphic", what: "Product shoots, renders and social content for a gut-health startup.", media: ["shift-the-bloat.webp","kiwi-juice.webp","immune-boost.webp"]},
  {client: "Sushidog", tag: "App design · Loyalty", category: "graphic", what: "Loyalty app screens and launch visual for a sushi restaurant brand.", media: ["sushidog.webp"]},
  {client: "Pocket Waiter", tag: "Product visuals · Print", category: "graphic", what: "Order-and-pay table card design, visualised in 3D.", media: ["pocket-waiter.webp"]},
  {client: "Black Dog Pub", tag: "Social · Launch", category: "graphic", what: "Social launch campaign for a new pub's first pop-up lunch.", media: ["black-dog.webp"]},
  {client: "Live visuals", tag: "Projection · Motion", category: "motion", what: "Projected visuals for a live event in a concert venue.", media: ["projection.mp4"]},
  {client: "Tropic", tag: "Product visuals · 3D", category: "3d", what: "Product renders for Tropic's Skin Re-Leaf moisturiser.", media: ["tropic-2.webp","tropic-1.webp"]},
  {client: "Kirkwood", tag: "Ads · Mascot · Web", category: "graphic", what: "Ad campaign and a low-poly owl mascot for a home renovation company.", media: ["kirkwood-ad.webp","kirkwood-owl.webp"]},
  {client: "Singha", tag: "Event visualisation", category: "3d", what: "Event stall visualised day and night for a pitch deck.", media: ["singha.webp","render-9-night.webp"]},
  {client: "Ms Haze", tag: "Ads · Social", category: "graphic", what: "Product ad creative.", media: ["ms-haze-lamp.webp"]},
  {client: "LABFRESH", tag: "Brand · Web", category: "graphic", what: "Graphics and web banners for a startup clothing brand, Amsterdam.", media: ["labfresh.webp","labfresh-banner.webp"]},
  {client: "CSI", tag: "Event video · Kinetic type", category: "motion", what: "Event video and kinetic type.", media: ["csi.mp4","csi-type.mp4"]},
  {client: "Clayhem", tag: "Games · Character art", category: "3d", what: "Character renders and promo art for a video game.", media: ["trio-insta.webp","running-stay-alive.webp"]},
  {client: "Interior Design Tech", tag: "Brand concept", category: "graphic", what: "Brand concept work.", media: ["artboard12.webp"]},
  {client: "CXI", tag: "Event identity", category: "graphic", what: "Event identity render.", media: ["cxi.webp"]},
  {client: "HRDS", tag: "Exhibition design", category: "3d", what: "Stage mock-up for ExCeL London.", media: ["stage-3.webp"]},
  {client: "The Pie Pub, Hastings", tag: "Print · Menu design", category: "graphic", what: "Illustrated menu design.", media: ["albion-menu.webp"]},
  {client: "Cheesy Chows", tag: "Packaging", category: "graphic", what: "Packaging design for a pet treats brand.", media: ["open-box.webp"]},
  {client: "Flashbay", tag: "Product visuals", category: "3d", what: "Product renders for branded bottles.", media: ["bottles.webp"]},
  {client: "styrxr", tag: "Product visuals · 3D", category: "3d", what: "Product render for a snack bar.", media: ["styrxr.webp"]},
  {client: "ST FAITHS RD", tag: "Album artwork", category: "graphic", what: "Album cover.", media: ["kahira-album.webp"]},
  {client: "matchie.box", tag: "Product · 3D · Social", category: "3d", what: "Collectible characters and keyrings: 3D design, product shots, social posts and spin animations.", media: ["matchie-trio.webp","matchie-spin.mp4","matchie-keyring.webp","matchie-bug.webp"]},
  {client: "Macbeth", tag: "Theatre · Title artwork", category: "graphic", what: "Hand-lettered title artwork for a queer telling of the Scottish play, used for posters, projection and YouTube.", media: ["macbeth-title.webp"]},
  {client: "ELLIPSOID", tag: "Album artwork · Type", category: "graphic", what: "Album cover artwork and lettering for my ELLIPSOID project.", media: ["ellipsoid-album.webp"]},
  {client: "Ellipsoid (personal work)", tag: "Self-initiated · 3D · Art direction", category: "3d", what: "My own art project: a monochrome world of chrome figures, jewellery and red accents, made in Blender and Daz.", media: ["ell-red.webp","ell-knight.webp","ell-lighter-anim.mp4","ell-star-pendant.webp","ell-hand.webp","ell-key.webp","ell-ball.mp4","ell-hands.webp","ell-rings.webp","ell-hair.webp","ell-orbs.webp","ell-veil.webp","ell-key-anim.mp4","comet.webp","hair.webp","star.webp","pendant.webp","grass.webp","walking-animation.mp4","ell-tugboat.webp"]},
];
