/* THIS IS THE ONLY FILE YOU NEED TO EDIT.

   - Keep the "quotes" and the commas at the end of lines.
   - Anything in [square brackets] shows in grey on the site, meaning
     "still to be written". Remove the brackets when you fill it in.
   - Images: upload a file next to this one with the name listed here and it
     appears by itself. Until then a white shape holds its place.
*/

const SITE = {
  name: "Christian Arboleda",

  statement: "Christian Arboleda is an artist, designer, skateboarder and aspiring engineer in New York. Class of 2027.",

  /* PROJECTS: what opens when someone taps a picture.
     image = the main photo, more = extra pictures under it.
     video = a clip to play in place of the main photo (optional).
     alt   = what the picture shows, read aloud to people who can't see it.
     size  = the picture's [width, height] in pixels. */
  projects: [
    { title: "Skateboard truck ramp", year: "", medium: "Repurposed skateboard truck, cardboard, painter’s tape, stickers", image: "truck-ramp.jpg", size: [1500, 965],
      more: ["truck-ramp-profile.jpg", "cutout-truck-ramp-front.webp"],
      alt: "Blue fingerboard ramp with a full-sized metal skateboard truck set into the top edge.",
      description: "I built this ramp around a full-sized skateboard truck, the metal part that normally holds the wheels. The bar that skaters grind on is now the grinding edge for a fingerboard. Cardboard sets the angles for different tricks, and the metal stands up to the grinding. A discarded part is now a working obstacle in my miniature skatepark." },
    { title: "Nuyorican", year: "", medium: "Digital lettering, Procreate", image: "nuyorican-poster.jpg", video: "nuyorican-timelapse.mp4", size: [1080, 750],
      more: ["nuyorican-twelve-stages.jpg"],
      alt: "Graffiti lettering that reads Nuyorican, with half the letters filled with the Puerto Rican flag.",
      description: "Lettering that celebrates Nuyorican identity and New York City’s street art. The Puerto Rican flag fills the second half of the word, and gradients, shading and highlights give the letters depth. The time-lapse runs from line drawing to final piece. Flames, a skyline and green spray paint were all tried and dropped along the way." },
    { title: "Interior floor plan", year: "Spring 2026", medium: "Ink, graphite and colored pencil, ½″ = 1′–0″", image: "interior-floor-plan.jpg", size: [1330, 870],
      more: [],
      alt: "Colored floor plan of a living space with two red sofas, tables and a plank floor.",
      description: "A living space drawn to scale, down to the staggered floorboards. Color separates the furniture from the floor, so the layout reads at a glance. Every piece had to be measured and drawn in proportion to the room." },
    { title: "Building elevation", year: "Winter 2026", medium: "Ink and graphite, ¼″ = 1′–0″", image: "building-elevation.jpg", size: [1290, 890],
      more: [],
      alt: "Line drawing of a two-part building with arched windows and a curved roofline.",
      description: "The outside of a building drawn flat and to scale, with arched windows, two wall heights and a curved roof. Heavier lines bring the main volume forward." },
    { title: "Fire escape and graffiti study", year: "", medium: "Graphite and ink", image: "fire-escape-graffiti-study.jpg", size: [1300, 1270],
      more: [],
      alt: "Drawing of a building front with a fire escape, ladder and large graffiti lettering.",
      description: "A New York building front with a fire escape, drafted with construction lines and then covered in graffiti lettering. I wanted to see how loose, hand-drawn letters sit against a measured structure." },
    { title: "House floor plan", year: "", medium: "Graphite", image: "residential-floor-plan.jpg", size: [950, 965],
      more: [],
      alt: "Floor plan of an L-shaped home with a kitchen, bathroom, stairs, living area and grand piano.",
      description: "An L-shaped home with a living area, kitchen, bathroom and staircase. The puzzle was how people move between the rooms, and where to put a grand piano without blocking the way." },
    { title: "Fingerboard ramps", year: "", medium: "", image: "fingerboard-ramps.jpg", size: [1097, 628],
      more: ["cutout-quarter-pipe.webp", "cutout-half-pipe.webp", "cutout-box-with-rail.webp", "cutout-bank.webp"],
      alt: "Four blue ramps around a cutting mat, with a hand riding a fingerboard in the middle.",
      description: "A quarter pipe, a half pipe, a bank and a box, built to fingerboard scale. Each one is a geometry problem: the curve has to be smooth enough to roll through, and the structure stiff enough to ride. Pencils do the job of coping and grind rail." },
    { title: "Fingerboard deck with wheels", year: "", medium: "Wood, metal trucks, wheels", image: "fingerboard-deck-with-wheels.jpg", size: [1290, 780],
      more: ["cutout-board-with-wheels.webp"],
      alt: "Side view of a fingerboard with layered wood edges and pale green wheels.",
      description: "A layered wood deck with a graphic on the underside, fitted with trucks and wheels." },
    { title: "Wood to make fingerboards", year: "", medium: "", image: "wood-to-make-fingerboards.jpg", size: [1101, 1180],
      more: ["cutout-deck-layers.webp"],
      alt: "Light and dark sheets of thin wood fanned out on a cutting mat, beside a finished deck.",
      description: "The thin sheets that become a deck, next to a finished one showing its layers." },
    { title: "Fingerboard deck", year: "", medium: "Layered wood", image: "fingerboard-deck.jpg", size: [1290, 1010],
      more: ["details-in-hand.jpg"],
      alt: "A bare fingerboard deck held by one end, showing its curved profile.",
      description: "Seen from the side, with the nose and tail bent up from a flat middle." },
  ],

  /* SPREAD: the collage on the front page.
     x, y, w = distance from the left, distance from the top, and width,
               all as a percent of the page width.
     opens   = which project it opens, by title.
     phone   = "full" or "half" width on a phone, where pictures stack.
     An entry with heading and text is a text block instead of a picture. */
  spread: [
    { image: "cutout-truck-ramp.webp", size: [1000, 779], x: 69, y: 0, w: 31, phone: "full", opens: "Skateboard truck ramp",
      caption: "Ramp built around a real skateboard truck", alt: "Blue ramp with a full-sized metal skateboard truck set into the top edge." },
    { image: "nuyorican-lettering.webp", size: [1300, 593], x: 0, y: 22, w: 47, phone: "full", opens: "Nuyorican",
      caption: "Nuyorican, Procreate", alt: "Graffiti lettering that reads Nuyorican, on purple bubbles." },
    { image: "nuyorican-twelve-stages.jpg", size: [1624, 766], x: 0, y: 48, w: 46, phone: "full", opens: "Nuyorican",
      caption: "Nuyorican, twelve stages", alt: "Twelve stages of the lettering, from line drawing to final color." },
    { image: "fingerboard-ramps.jpg", size: [1097, 628], x: 50, y: 30, w: 50, phone: "full", opens: "Fingerboard ramps",
      caption: "Miniature skatepark", alt: "Four blue ramps around a cutting mat, with a hand riding a fingerboard in the middle." },
    { x: 0, y: 73, w: 31, heading: "Fingerboard design and fabrication",
      text: "Exploring engineering through skateboarding: a miniature skatepark, a finished board, and the wood and shaping behind it." },
    { image: "cutout-board-with-wheels.webp", size: [1131, 278], x: 49, y: 63, w: 22, phone: "full", opens: "Fingerboard deck with wheels",
      caption: "Fingerboard deck with wheels", alt: "Side view of a finished fingerboard with pale green wheels." },
    { image: "cutout-wood-sheets.webp", size: [868, 1064], x: 71, y: 55, w: 29, phone: "half", opens: "Wood to make fingerboards",
      caption: "Wood to make fingerboards", alt: "Light and dark sheets of thin wood fanned out." },
    { image: "cutout-quarter-pipe.webp", size: [384, 317], x: 38, y: 135, w: 22, phone: "half", opens: "Fingerboard ramps",
      caption: "Quarter pipe", alt: "Blue quarter pipe with a pencil along the top edge and skate stickers on the side." },
    { image: "cutout-half-pipe.webp", size: [636, 188], x: 35, y: 75, w: 33, phone: "full", opens: "Fingerboard ramps",
      caption: "Half pipe", alt: "Long blue half pipe with flat platforms at both ends." },
    { image: "details-in-hand.jpg", size: [1288, 854], x: 0, y: 146, w: 36, phone: "full", opens: "Fingerboard deck",
      caption: "Details, in hand", alt: "Six black and white close-ups: hands holding decks, a wheel, a pencil edge and layered wood." },
    { image: "cutout-deck-layers.webp", size: [510, 253], x: 69, y: 152, w: 20, phone: "half", opens: "Wood to make fingerboards",
      caption: "Deck, showing its layers", alt: "Edge of a finished deck with alternating light and dark layers." },
    { image: "cutout-wheel.webp", size: [103, 101], x: 91, y: 154, w: 8, phone: "half", opens: "Fingerboard deck with wheels",
      caption: "Wheel", alt: "Pale green fingerboard wheel, seen straight on." },
    { image: "truck-ramp-profile.jpg", size: [1500, 1125], x: 69, y: 167, w: 31, phone: "full", opens: "Skateboard truck ramp",
      caption: "Truck ramp, side view", alt: "The ramp held up to show its triangular side." },
    { image: "fingerboard-deck.jpg", size: [1290, 1010], x: 38, y: 158, w: 28, phone: "full", opens: "Fingerboard deck",
      caption: "Fingerboard deck", alt: "A bare fingerboard deck held by one end, showing its curved profile." },
    { image: "cutout-box-with-rail.webp", size: [324, 197], x: 0, y: 176, w: 20, phone: "half", opens: "Fingerboard ramps",
      caption: "Box with pencil rail", alt: "Red and blue box with a pencil across the top as a rail." },
    { image: "cutout-bank.webp", size: [234, 211], x: 23, y: 177, w: 12, phone: "half", opens: "Fingerboard ramps",
      caption: "Bank", alt: "Small blue sloped ramp." },
    { x: 0, y: 97, w: 28, heading: "Architectural drafting",
      text: "Plans, an elevation and a street study, all drawn by hand." },
    { image: "interior-floor-plan.jpg", size: [1330, 870], x: 66, y: 97, w: 34, phone: "full", opens: "Interior floor plan",
      caption: "Interior floor plan, ½″ = 1′–0″", alt: "Colored floor plan of a living space with two red sofas, tables and a plank floor." },
    { image: "building-elevation.jpg", size: [1290, 890], x: 66, y: 123, w: 34, phone: "full", opens: "Building elevation",
      caption: "Building elevation, ¼″ = 1′–0″", alt: "Line drawing of a two-part building with arched windows and a curved roofline." },
    { image: "fire-escape-graffiti-study.jpg", size: [1300, 1270], x: 31, y: 97, w: 32, phone: "half", opens: "Fire escape and graffiti study",
      caption: "Fire escape and graffiti study", alt: "Drawing of a building front with a fire escape, ladder and large graffiti lettering." },
    { image: "residential-floor-plan.jpg", size: [950, 965], x: 0, y: 112, w: 28, phone: "half", opens: "House floor plan",
      caption: "House floor plan", alt: "Floor plan of an L-shaped home with a kitchen, bathroom, stairs, living area and grand piano." },
  ],

  experience: [
    { dates: "Summers 2024 to 2026", title: "Columbia University, IT Department", role: "Student worker, AV field engineering",
      text: "Helped install, set up and troubleshoot audiovisual systems across the university, working under an AV field engineer. Selected three summers in a row." },
    { dates: "2023 to now", title: "ESCAPEizm Threads", role: "Co-owner and chief designer",
      text: "Design the artwork, branding and apparel graphics, and take client projects from first idea to finished shirt." },
    { dates: "2023 to 2024", title: "Free Arts Program, featured through Sotheby’s", role: "Participant",
      text: "" },
    { dates: "Annual", title: "LaGuardia High School exhibitions", role: "Featured artist",
      text: "" },
    { dates: "Graduating June 2027", title: "Fiorello H. LaGuardia High School", role: "Fine Arts major",
      text: "Music & Art and Performing Arts, New York." },
  ],

  /* The file people get from "Download resume". To update it, upload a new PDF
     with this same name. Leave out his phone number: the site is public. */
  resume: "christian-arboleda-resume.pdf",

  /* Optional. Upload a photo and write "portrait.jpg" here. */
  portrait: "",
  about: [
    "I’m a senior at LaGuardia High School in New York City, where I major in Fine Arts. I’m also a designer, a skateboarder and an aspiring engineer, curious about how things work and how they could work better.",
    "Skateboarding got me building. I design and make miniature skateboards and skatepark structures, which has let me explore geometry, materials, structure and function with my own hands.",
    "ESCAPEizm Threads, the clothing brand I co-own, taught me to turn an idea into a product someone can wear. Three summers on Columbia University’s audiovisual and IT team pulled me further into technology and solving technical problems.",
    "I like taking an idea, working out what it could be and making it real. I want to study engineering to gain the technical knowledge to do that with bigger problems.",
  ],

  email: "christian.t.arboleda@gmail.com",
  links: [
    // { label: "ESCAPEizm Threads", url: "https://..." },
  ],
};
