// Edit texts here. Add  result:"..."  to an ad to show a Result line.
const STYLES=[
 {id:'drama',label:'Drama'},{id:'2d',label:'2D animation'},{id:'objects',label:'Talking objects'},
 {id:'medical',label:'3D medical'},{id:'ugc',label:'UGC'},{id:'vsl',label:'VSL'},{id:'3d',label:'3D animation'}];
const ROLE='Concept, script, art direction, AI production and edit.';
const ADS=[
 {id:'06-tredvik-pixar',style:'3D animation',title:'The Coupon Guy',meta:'Tredvik, knee sleeves. US, English.',
  goal:'Answer the "just another cheap sleeve" objection for men in their 60s with knee pain.',
  role:ROLE,tools:'Claude Code, Nano Banana, Gemini Omni, ElevenLabs, HyperFrames.',
  process:'A bargain hunter tests his old sleeve against the new one on the same staircase. Every stair answers a buying question, and the four hooks go from police line-up to quiet emotion.'},
 {id:'01-luveon-music',style:'Music',title:'No More Hiding',meta:'Luveon, leggings. US, English.',
  goal:'Reach women who hide their legs, without shaming their body.',
  role:ROLE,tools:'Claude Code, Nano Banana, Kling, MiniMax, Suno.',
  process:'A fully sung 3D story where the baggy clothes come alive and hold her back. Each version has its own song opening, with lip sync and karaoke captions.'},
 {id:'07-tredvik-explainer',style:'3D animation',title:'The Wrong Brace',meta:'Tredvik, knee sleeves. US, English.',
  goal:'Show why a basic brace slides down, and what a better build changes.',
  role:ROLE,tools:'Claude Code, Nano Banana, ElevenLabs, Suno.',
  process:'A fast 3D explainer with one fact per shot and a mailman as the test subject. Knee direction and product details were checked on every still before animation.'},
 {id:'02-titanox-clay',style:'Claymation',title:'We Cut a Pan in Half',meta:'Titanox, titanium cookware. US, English.',
  goal:'Make people look twice at their scratched non-stick pan, then show coating-free titanium as the way out.',
  role:ROLE,tools:'AI image, video and voice models.',
  process:'One handmade clay kitchen from first shot to last, so the technical part stays fun to watch. Layers, scratches and food contact are each shown in a single close-up.'},
 {id:'03-miro-ugc',style:'UGC',title:'Is It a Scam?',meta:'Miroclean, cleaning cloth. France, French.',
  goal:'Turn the most common doubt, "this ad promises too much", into the whole ad.',
  role:ROLE,tools:'Claude Code, Nano Banana, Muse Video.',
  process:'An AI creator tapes five accusations to her window and tests them one by one. The angle came from winning ads found on TrendTrack.'},
 {id:'05-klyne-podcast',style:'UGC',title:'Strawberry Legs',meta:'Klyne, body razor. France, French.',
  goal:'Name a problem many women have but rarely hear explained.',
  role:ROLE,tools:'Claude Code, Gemini Omni, HyperFrames, Suno.',
  process:'A podcast-style confession with an AI host, kinetic captions and 38 inserts to keep the pace up for two minutes.'},
 {id:'04-fittabella-2d',style:'2D animation',title:'Same Plate, Different Legs',meta:'Fittabella, textured leggings. Italy, Italian.',
  goal:'Explain cellulite through blood circulation instead of blaming diet or exercise.',
  role:ROLE,tools:'AI image, video and voice models.',
  process:'Two friends eat the same meal, then the story moves under the skin with simple 2D cutaways. A tight sage and coral palette holds the character, the anatomy and the product together.'},
 {id:'08-fennko-vsl',style:'VSL',title:'What Happens Under the Skin',meta:'Fennko, face cream. Canada, Quebec French.',
  goal:'Explain the product to women over 55 who want an alternative to injections.',
  role:ROLE,tools:'Claude Code, AI image and video models, AI voice-over, HyperFrames.',
  process:'A three-minute explainer that alternates 3D medical shots and realistic UGC. One color always means the problem, another always means the product.'}
];
const LINKS=[
 ['zr.tojo.andrianina@gmail.com','mailto:zr.tojo.andrianina@gmail.com'],
 ['WhatsApp +261 34 29 873 17','https://wa.me/261342987317'],
 ['LinkedIn','https://www.linkedin.com/in/tojo-andrianina/']];
