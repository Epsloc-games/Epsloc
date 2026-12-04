/* =====================================================================
   LISTE DES JEUX  -  le SEUL fichier à modifier pour changer le contenu
   ---------------------------------------------------------------------
   Le site fabrique tout seul les blocs à partir de cette liste.
   Pas besoin de toucher à liens-sites.html !

   AJOUTER UN JEU
     1. Copie un jeu existant (de "{ nom:" jusqu'au "}," inclus)
     2. Colle-le dans la catégorie voulue (n'importe où dans la liste "jeux")
     3. Change le nom, la description, le lien et l'image
     4. Envoie le fichier sur GitHub : c'est en ligne !

   EXEMPLE D'UN JEU
     { nom: "Mon jeu", desc: "Une phrase qui explique le jeu",
       lien: "https://monjeu.com/",
       image: "https://monjeu.com/image.jpg" },

   OPTIONS (facultatives, à ajouter dans les { } d'un jeu)
     petit: true        -> description écrite plus petit (si elle est longue)
     telecharger: true  -> le lien télécharge un fichier au lieu d'ouvrir un site
     image              -> on peut l'enlever (le bloc n'aura pas d'image)
     "\n" dans un texte -> retour à la ligne (nom ou desc)  ex: "Solar System\nSandbox"

   AJOUTER UNE CATÉGORIE
     Copie un bloc { titre: "...", jeux: [ ... ] } et colle-le dans CATEGORIES.
     Les catégories s'affichent dans l'ordre de la liste.

   BLOC LIBRE
     { html: `<h1>Titre</h1><p>Du HTML écrit à la main</p>` }
     (voir "Click Speed" et "Raccourcis clavier" plus bas)

   RÈGLES À RESPECTER (sinon toute la liste disparaît !)
     - Chaque jeu est entre { } et finit par une virgule ,
     - Les textes sont entre "guillemets droits"
     - Un guillemet DANS un texte s'écrit \"   (ou utilise une apostrophe ')
     - Si la page est vide : ouvre la console du navigateur (F12) pour voir l'erreur
   ===================================================================== */

// Nombre de blocs par ligne (comme avant : 4)
const JEUX_PAR_LIGNE = 4;

// Petite icône "touche Windows" utilisée dans les raccourcis clavier
const ICONE_WIN = '<img src="https://img.icons8.com/?size=100&id=rowaeoim856t&format=png&color=000000" class="ignore">';

const CATEGORIES = [
  {
    titre: "Jeux Multijoueur",
    jeux: [
      { nom: "Steal a Brainrot", desc: "Martyrise des enfants de 3 ans",
        lien: "https://snowriderio.io/steal-a-brainrot",
        image: "https://static-content.rtbf.be/article/image/1920x1080/a/9/6/5cbdfd0dfa22a3fca7266376887f549b-1758199670.jpg" },
      { nom: "Poxel.io", desc: "FPS complet en multijoueur",
        lien: "https://poxel.io/",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTdS8wcnx2bbcFp5_0PbGvRHxGWz79tiutCQw&s" },
      { nom: "MarioKart", desc: "Mario Kart en ligne",
        lien: "https://mkpc.malahieude.net/mariokart.php",
        image: "https://media.ouest-france.fr/v1/pictures/MjAyMjA5ZjhmZDM0MDkxNjU2Mzg2MDAxMmU1Y2UzMmI2NjgxNGM?width=1260&height=708&focuspoint=49%2C58&cropresize=1&client_id=bpeditorial&sign=2be875f01874bb8a51d0f95bc4ad19c99a465dbb3ace868b684e4b3c8c36b249" },
      { nom: "Kour", desc: "FPS en ligne comme à la counter strike",
        lien: "https://kour.io/",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ6XQXQI_pPM4-Q__M1h5uMHntDhQh_ch5v4A&s" },
      { nom: "Veck", desc: "Jeu Roblox",
        lien: "https://veck.io/",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTDqLzDCnthhlDeetdcIQBzOqW74c1ndz7kSw&s" },
      { nom: "Overtide", desc: "FPS encore à la counter strike",
        lien: "https://overtide.io/",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSdSFPFNM3_-Fq7Fl4FJIISRC3LXn__2BMocQ&s" },
      { nom: "1v1", desc: "Jeux à la Fortnite en 3D en multi",
        lien: "https://1v1s.lol/",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR5e6EOAkvWDDrhDWLROtmsFOJwMjhAYYVF4g&s" },
      { nom: "Pokerogue", desc: "Pokémon sur votre navigateur",
        lien: "https://pokerogue.net/",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTpuLEwYSxZiwMqcKSrl8U1dCVTdiWW0kqxKQ&s" },
      { nom: "Death by AI", desc: "Invente un scenario et trouve un moyen d'y survivre face au jugement d'une IA", petit: true,
        lien: "https://deathbyai.gg/",
        image: "https://substackcdn.com/image/fetch/$s_!5mYH!,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Ff32036af-b210-4798-8d4d-967d995a980f_1600x480.jpeg" },
      { nom: "Pokeclicker", desc: "Cookie clicker mais en mode pokémon",
        lien: "https://www.pokeclicker.com/",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSl6A3Se4H6Ca9x-2UvlRZFE0wlohtD5qVylQ&s" },
      { nom: "Letterrush", desc: "Plus tu trouves de mots, plus tu gagnes (en anglais)",
        lien: "https://letterrush.com/",
        image: "https://s3.amazonaws.com/files.thegamecrafter.com/877a4473076fa6693dc7427bdf7b3c920edaf1e4" },
      { nom: "Haxball", desc: "Jeux de Foot en 2D à plusieurs",
        lien: "https://www.haxball.com/play",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSIcvWnpARmi13m9f6Xqg3SYMNT-qepFvkkVw&s" },
      { nom: "Build Royale", desc: "Version Wish de Fortnite en 2D",
        lien: "https://buildroyale.io/",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRrkzqExS4odz_EZqytZiS3zu27iNxyRI0x_A&s" },
      { nom: "Discord", desc: "Une énorme quantité de jeux multijoueur !",
        lien: "https://discord.com/",
        image: "https://support.discord.com/hc/article_attachments/1500017894801" },
      { nom: "Draft simulator", desc: "Des jeux de foot comme FIFA",
        lien: "https://wefut.com/draft-simulator",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQB8CZh_u9SCg8rBjRSJtQD1rNtOuBxwT40dQ&s" },
      { nom: "Counter Attack", desc: "Copie de counterstrike",
        lien: "https://yandex.com/games/app/shootoff-counterattack-485320",
        image: "https://i.ytimg.com/vi/-UBgHK6O57A/maxresdefault.jpg" },
      { nom: "OpenFront.io", desc: "Contrôle la carte et envahis les autres pays",
        lien: "https://openfront.app/",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTMzLItw3s1Ps1UghtWdulHdUITQcG40hUh7Q&s" },
      { nom: "Among us", desc: "Among us sur navigateur",
        lien: "https://yandex.com/games/app/310672",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQQqLA6-eAXA-sxkAnbafTd7NB4DKaIsqiMrg&s" },
      { nom: "Valorant", desc: "Copie de Valorant presque parfaite",
        lien: "https://allwebgames.com/fr/g/367309",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ5VcH7Wt51nhagZXtlQGRkI78UNt-zrpqgbA&s" },
      { nom: "Avale un ocean", desc: "Tu bois tout l'ocean",
        lien: "https://mana.gs/play/drink-the-ocean",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQQ6P5yC-g_8sP4mNM7u7ZcIQYg35gZ_jh0V4XzGPNypg&s=10" },
      { nom: "Turbo-trails", desc: "Mariokart en multi",
        lien: "https://turbo-tails.vercel.app/",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRTZqVwIv8iz1Uc2sYKw8AlvZRHm-RAvk1D0dTs7Jjfeg&s" },
      { nom: "Modern Warfare 2", desc: "Le jeu sur navigateur",
        lien: "https://www.inxanitylabs.com/games/modern-warfare-2",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR5mtxoH9eBpPkKYEL1IwzVABTszwKatg_gBjxxQvLs4w&s=10" },
    ],
  },

  {
    titre: "Jeux Solo",
    jeux: [
      { nom: "SlopeGame", desc: "Joue à plusieurs jeux",
        lien: "https://slopegame-online.com/",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSWoQPoacDK91lvo-7YjpvO9VkVxMuBqkEvKQ&s" },
      { nom: "Geometry dash", desc: "Le jeu Geometry Dash dans sa version payante",
        lien: "https://geometrydashlite.io/geometry-dash-lite",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT1Insn2YVBx9dZiW-PYnS6SFQbolzjuNQH-w&s" },
      { nom: "Generals", desc: "Jeu de stratégie complexe en ligne",
        lien: "https://generals.io/",
        image: "https://is1-ssl.mzstatic.com/image/thumb/Purple118/v4/d7/98/bf/d798bf4d-ee0f-1d18-479e-076d8b65174a/mzl.uhhwyvsp.png/1200x630wa.png" },
      { nom: "DriveMad", desc: "Jeux de voiture avec de la physique",
        lien: "https://drivemad3.io/",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTGvjTsiwUGk1S24o-SsNoLQO08CLwWiVVxMg&s" },
      { nom: "Jeux arcades", desc: "Joue à des jeux simple comme snake",
        lien: "https://arcade.lemonde.fr/",
        image: "https://carresenart.halluneed.com/wp-content/uploads/sites/7/2024/12/Julien-Briche-Photographe-64-scaled-2200x0-c-center.jpg" },
      { nom: "Age of war", desc: "Jeu ancien où l'on traverse l'histoire en se battant", petit: true,
        lien: "https://ageofwargame.io/",
        image: "https://play-lh.googleusercontent.com/85VAzGL-C9Bp0RcmBS-JpJaNLgh-_dPdC5-PVpvZoK7dodnqaCQD5oNCNzGuMSXiQA=w526-h296-rw" },
      { nom: "Minecraft", desc: "Minecraft mais sur navigateur",
        lien: "https://eaglercraft-26-2-u1-cdn.u2471966200.workers.dev/eaglercraft-26.2-u1.html?v=u1-20260930",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSD-3GK24djsuBbWGHjqvnALg5_h4oBwgFhKw&s" },
      { nom: "GoogleFeud", desc: "Plein de petits jeux sympas faits par Google",
        lien: "https://googlefeud.com/",
        image: "https://media.phillyvoice.com/media/images/Screen_Shot_2015-03-15_at_5.00.10_.2e16d0ba.fill-735x490.png" },
      { nom: "MoonLander", desc: "Fais atterrir ton vaisseau le plus délicatement",
        lien: "http://moonlander.seb.ly/",
        image: "https://i.ytimg.com/vi/UdheQXhZzWU/maxresdefault.jpg" },
      { nom: "Subway surfer", desc: "Subway Surfers mais en ligne",
        lien: "https://subwaysurfersenligne.fr/",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQCRyg9eXt2cKvWAgN20tfMcjgzxvCPNPMYEQ&s" },
      { nom: "Diablo", desc: "Joue au jeu Diablo émuler",
        lien: "https://d07riv.github.io/diabloweb/",
        image: "https://www.leparisien.fr/resizer/E8gOZ6bQsGbfFZz2dXp_BO_a7Es=/932x582/cloudfront-eu-central-1.images.arcpublishing.com/leparisien/5CBIMGGLIJA53JREFXGUTNBHLU.jfif" },
      { nom: "BitBurner", desc: "Deviens un hacker (skip pas le tuto)",
        lien: "https://bitburner-official.github.io/",
        image: "https://f.hellowork.com/blogdumoderateur/2022/01/bitburner-reputation.jpg" },
      { nom: "GTA 6", desc: "GTA 6 sur navigateur",
        lien: "https://i.pinimg.com/originals/03/13/9b/03139b21f03f65b9efd259db21276600.gif",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQJD6YID04hA6VabspxOi4k_vKYXtQ9V2vQKg&s" },
      { nom: "Bloons tower", desc: "Place des singes et détruis des ballons",
        lien: "https://geometrydashlite.io/bloons-tower-defense",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTeMIyPxpRZ6cMvxixiUy9ZPDBQ9WUxvFEqLw&s" },
      { nom: "Lawson game", desc: "Jeu en hommage à Jerry Lawson (développeur de jeux)",
        lien: "https://www.google.com/logos/2022/lawson/r1201/lawson.html",
        image: "https://www.google.com/logos/doodles/2022/jerry-lawsons-82nd-birthday-6753651837109552-2xa.gif" },
      { nom: "Surf Edge", desc: "Du surf en 2D",
        lien: "https://surf.jackbuehner.com/",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS9Vemp5-RYvne72Uajv0XNfn5NDvrfRmN39w&s" },
      { nom: "Town-scaper", desc: "Construis ta ville sur un océan infini",
        lien: "https://oskarstalberg.com/Townscaper/#HiylCBEzP32I3a-U6sXPl22Ozu2we9E4SOpb7I7a3s3wtN",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRbVai5xzLifWF2kh708GBIB6U67MV_5psTmA&s" },
      { nom: "Falling-sand", desc: "Fais de la physique fun",
        lien: "https://boredhumans.com/falling_sand.php",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRjPOuHwtra7ZN5kmuJCNjUyx_7KZVz4SXk2w&s" },
      { nom: "Dino game", desc: "Fais un meilleur score que ton pote sur le jeu de Google", petit: true,
        lien: "https://elgoog.im/dinosaur-game/",
        image: "https://play-lh.googleusercontent.com/6OfzHOao-o92uMhcVYN7OFyHE3VhUzcWVrR2hOTAjvPs7BFFs4AJip3srKeB0hVRA0Eg=w526-h296-rw" },
      { nom: "Wordle", desc: "Trouve le bon mot !",
        lien: "https://wordle.louan.me/",
        image: "https://www.internetmatters.org/wp-content/uploads/2022/02/wordle-logo.webp" },
      { nom: "Stickmannhook.io", desc: "Joue un stickman qui fait du parcours",
        lien: "https://stickmanhook2.io/stickman-hook",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT7yGTbvcQlPo-wkdb9nlRNJFUr4OZi2ohMZQ&s" },
      { nom: "Colonist.io", desc: "Le jeu Colonist mais sur navigateur",
        lien: "https://colonist.io/fr",
        image: "https://s3-eu-west-1.amazonaws.com/tpd/logos/633a3e70780bb1a02229946d/0x0.png" },
      { nom: "Block blast", desc: "Block blast sur pc",
        lien: "https://geometrydashlite.io/block-blast",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQjlqBjmvzBzt_iKzfT8FbuFPTq7b2T8g_ybQ&s" },
      { nom: "Bus stunt", desc: "Simule un bus sur des routes suspendue",
        lien: "https://geometrydashlite.io/impossible-bus-stunt",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTFWcH6TWrc21enIf9T5ILpBusBN0_HkE0eRw&s" },
      { nom: "Getting Over It", desc: "Tu ne peux que te déplacer avec ton marteau", petit: true,
        lien: "https://scratch.mit.edu/projects/389464290/",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTX3YP0SgGf_Ja8ug8DZY3ZAY8gnl7LY0fnYw&s" },
      { nom: "Echec IA", desc: "Mets échec et mat une IA",
        lien: "https://boredhumans.com/chess.php",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQX2bwpi2mIRVh096cpBtgvZ3qdzXTfG4Bqmg&s" },
      { nom: "Virtual girlfriends", desc: "Séduis une IA",
        lien: "https://boredhumans.com/virtual_girlfriends.php",
        image: "https://www.laquadrature.net/files/censure.gif" },
      { nom: "Mr bullet", desc: "Tue l'ennemie avec des balles précise",
        lien: "https://yandex.com/games/app/165291?utm_source=game_promo_catalog&yclid=16976836126871126015",
        image: "https://i.ytimg.com/vi/SccV4TmmJfc/hqdefault.jpg" },
      { nom: "Five Nights At\nFreddy's", desc: "Le jeu d'horreur Five Nights At Freddy's sur navigateur", petit: true,
        lien: "https://yandex.com/games/app/183657?utm_source=game_promo_catalog&yclid=18199806642123964415",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRhs5bjqaeG5DIQjPNAtgec2U2U4J-uppPFZw&s" },
      { nom: "Brawl star", desc: "Brawl star sur navigateur mais tu es contre des bots",
        lien: "https://yandex.com/games/app/brawl-simulator-3d-462102",
        image: "https://upload.wikimedia.org/wikipedia/en/b/b2/Brawl_Stars_logo_2025.svg" },
      { nom: "Plants VS Zombie", desc: "J'ai vraiment besoin d'expliquer ?",
        lien: "https://yandex.com/games/app/388246",
        image: "https://upload.wikimedia.org/wikipedia/fr/0/0f/Plants_vs_Zombies_Logo.png" },
      { nom: "Gladiator fight", desc: "Bat toi comme un gladiateur",
        lien: "https://yandex.com/games/app/335889",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQRGMaEf8HvyBefutgiXSSc9RIPIrcpy50SKQ&s" },
      { nom: "Piano world", desc: "Appuie au bon moment sur les touches du piano",
        lien: "https://yandex.com/games/app/421407",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTtav2XuklSZ5n1QFaaDvhfhvRESW0cGy_gdA&s" },
      { nom: "Buckshot roulette", desc: "Joue a la roulette russe avec quelque petit twist",
        lien: "https://yandex.com/games/app/187987",
        image: "https://upload.wikimedia.org/wikipedia/en/7/72/Buckshot_Roulette_Cover.jpg" },
      { nom: "Tabs", desc: "Fait affronter des armées de débiles entre eux",
        lien: "https://yandex.com/games/app/276521",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQxHZECAyPWyYKf61J-mEJ_fyQtE1WVEOo4EA&s" },
      { nom: "Top bins", desc: "Fait du tire au but",
        lien: "https://yandex.com/games/app/448280",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcROFDVauRoDhaWo5MlaAv7z8k7esJaZp1HVWw&s" },
      { nom: "Hollowknight", desc: "Hollowknight en ligne",
        lien: "https://hollowknight.io/",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQq-CHnnMXNqtFwlb61Bhz504rtjNrv24cCeQ&s" },
      { nom: "Mario Games", desc: "Tous les jeux Mario de l'époque",
        lien: "https://www.smbgames.be/",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSWo8IqSrLInCFtKP-CVmminrtrSH8DKnO15Q&s" },
      { nom: "Solar System\nSandbox", desc: "Simule l'univers et joue avec", petit: true,
        lien: "https://scratch.mit.edu/projects/1020945768/",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSLf8azhQFTbc_Uwd0ob1k5fh2_6T_r7pTfJQ&s" },
      { nom: "PacMan", desc: "L'original version de Pacman",
        lien: "https://elgoog.im/pacman/",
        image: "https://img.centrefrance.com/tWsVsHPu-fI-N5Wyq61YP_a2D0F3gO5KX4Kt-ZGt1Q8/rs:fit:657:438:1:0/bG9jYWw6Ly8vMDAvMDAvMDMvMTcvNDAvMjAwMDAwMzE3NDAxMA.webp" },
      { nom: "Ultra Kill", desc: "Jeu hyper dynamique et incroyable",
        lien: "jeux_heberge/ultrakill.html",
        image: "https://m.media-amazon.com/images/I/91iQcC7apEL.png" },
      { nom: "Cps Test", desc: "test ton click par seconds",
        lien: "https://cpstest.org/",
        image: "https://cpstest.org/images/cps-test-og.jpg" },
      { nom: "GTA 5", desc: "Gta 5 sur navigateur",
        lien: "https://playgta5.com/",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTJFZqhYQs5v7-MQohNjaB8J7jdy7HZvR_ow848r4_JoA&s=10" },
      { nom: "Trackmania", desc: "Copie de trackmania",
        lien: "https://fizzerz.com/play/polytrack",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQIFWSSdVJtxRjziqS-ghw8zWhsCo1xPYvVNy1yWfaDTg&s=10" },
      { nom: "Saltlinegame", desc: "Jeu solo en fps en prise de capture",
        lien: "https://saltlinegame.pro/",
        image: "https://neongamewall.com/covers/saltline.jpg" },
      { nom: "Meridiangame", desc: "Recherche un pays random a partir d'indice",
        lien: "https://meridiangame.app/",
        image: "https://meridiangame.app/og.png" },
      { nom: "Alandis", desc: "Tire sur des gens avec un pokemeon",
        lien: "https://dapp.alandys.com/",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQY8kTaXWpWXaPC_5wsysiC7KADmXPgH6x2UQGkQ0jlRA&s=10" },
      { nom: "Skate 3", desc: "Le jeu skate de la play sur navigateur",
        lien: "https://skate.aaddpp.lol/",
        image: "https://m.media-amazon.com/images/I/81hVXRM9x5L.jpg" },
      { nom: "Cork7", desc: "Fait du ski",
        lien: "https://cork7.com/",
        image: "https://cork7.com/brand/cork7-share.jpg" },
    ],
  },

  {
    titre: "Utilitaires",
    jeux: [
      // Mini-jeu : bloc libre avec son propre code (voir la fin de liens-sites.html)
      { id: "clickGame", html: `
          <b><div class="title">Click Speed</div></b>
          <p class="desc">
            Temps : <span id="cg-time">10</span>s<br>
            Clicks : <span id="cg-score">0</span>
          </p>
          <button id="cg-btn" style="padding:8px 14px; border-radius:8px; cursor:pointer;">CLIQUE !</button>
          <button id="cg-restart" style="padding:6px 12px; border-radius:8px; cursor:pointer; display:none;">Rejouer</button>
          <p id="cg-result" style="font-size:6pt; font-weight:bold;"></p>
      ` },
      { nom: "Accès rapide", desc: "Accès rapide au site depuis un executable qui lance crome\nmettez le dans votre dossier echange de votre classe !", telecharger: true,
        lien: "downloader/..Play.exe" },
      { nom: "Télécharge une\nMacro", desc: "Macro simple efficace coder par un lycéen autre que moi", telecharger: true,
        lien: "downloader/Macro.exe" },
    ],
  },

  {
    titre: "Raccourcis clavier",
    intro: "Pour ne pas se faire choper, <b>il faut connaître</b> ces raccourcis clavier pour être beaucoup plus tranquille",   // bandeau affiché au-dessus des blocs
    jeux: [
      { html: `
          <h1><b>Ctrl + w</b></h1>
          <p>Ferme instantanément la fenêtre <br>( - ATTENTION - certain jeux peuvent vous mettre une pop-up pour confirmer que vous perderez votre sauvegarde - ATTENTION - )</p>
      ` },
      { html: `
          <h1><b>Ctrl + maj + T</b></h1>
          <p>Rouvre les derniers sites que vous avez fermé <br>( - ATTENTION - Les jeux qui demandait une confirmation avant de se fermer ne pourront pas être réouvert avec la sauvegarde - ATTENTION - )</p>
      ` },
      { html: `
          <h1><b>Ctrl+${ICONE_WIN}+D</b></h1>
          <p>Vous permet de créer un nouveau bureau et qu'aucune application ne parait encore lancé <br>( contrairement au Racourcits d'avant vous n'avez aucune chance de perdre vos données )</p>
      ` },
      { html: `
          <h1><b>Ctrl+${ICONE_WIN}+<br> → ou ←</b></h1>
          <p>Vous permet de changer de bureau super rapidement et de ne pas être suspect</p>
      ` },
      { html: `
          <h1><b>Échap</b></h1>
          <p>Sur ce site si vous appuyez une fois sur <b>Échap</b> vous êtes emmener sur la recherche Wikipédia (Attention si vous maintener Échap il ne se passera rien)</p>
      ` },
    ],
  },
];
