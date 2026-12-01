/* ==========================================================================
   Studio RP • Paniouz — Official Showcase Site Script
   Handles FR/EN i18n, Studio RP multi-app catalog, interactive web preview button,
   and live world counter with strict mixed-content safety on HTTPS hosts.
   ========================================================================== */

(function () {
  const LANG_STORAGE_KEY = 'bouton_site_lang';

  // Connect directly to the OVH VPS HTTPS/WSS reverse proxy so both HTTP previews
  // and HTTPS visitors on paniezromain06-lab.github.io see live world stats.
  const SITE_CONFIG = {
    httpApiBase: 'https://vps-d35617f3.vps.ovh.net',
    httpsProxyBase: 'https://vps-d35617f3.vps.ovh.net'
  };

  const COPY = {
    fr: {
      pageTitleHome: 'Studio RP par Paniouz — Applications, Jeux & Outils en direct',
      pageTitlePrivacy: 'Politique de confidentialité — Studio RP par Paniouz',
      pageTitleTerms: 'Conditions d\'utilisation — Studio RP par Paniouz',
      nav: {
        brandTitle: 'Studio RP',
        brandSub: 'par Paniouz • Jeux & Apps',
        apps: 'Applications',
        features: 'Le Bouton Ultime',
        world: 'Classement',
        studio: 'Le Studio',
        privacy: 'Confidentialité',
        cta: 'Nos Apps'
      },
      hero: {
        pillStudio: '🇫🇷 Studio indépendant français',
        pillAudio: '🎙️ Bientôt : Voix en direct appel',
        pillZero: '✨ Apps rapides & épurées',
        titleHtml: 'Studio RP.<br><span class="gradient-text">Jeux, applis &amp; outils en direct.</span>',
        desc: 'Créé par Paniouz, Studio RP conçoit des jeux mobiles nerveux et des applications pratiques : retrouve notre premier jeu déjà sorti (Le Bouton Ultime), le modificateur de voix en direct en appel bientôt disponible et nos projets en préparation.',
        ctaApps: '🚀 Voir nos applications',
        ctaPlay: '📲 Le Bouton Ultime (Google Play)',
        mReleased: '1',
        mReleasedLbl: 'Jeu sorti (Play Store)',
        mVoice: '🎙️',
        mVoiceLbl: 'Voix live bientôt',
        mWip: '🛠️',
        mWipLbl: 'Projets en parallèle',
        mPlatforms: 'Android+PC',
        mPlatformsLbl: 'Play Store & futur Steam',
        featuredName: 'Le Bouton Ultime',
        featuredSub: '1er jeu sorti • Google Play',
        featuredVer: 'v2.4.0',
        demoKicker: 'Aperçu interactif web',
        demoQuotes: [
          '👆 Essaie d\'appuyer ici pour tester notre premier jeu…',
          '⚡ Pas mal ! Sur Android, tu as en plus les vibrations haptiques & 5 vrais bruitages !',
          '🔥 Encore ! Dans l\'appli mobile, les Combos x4 et l\'Overdrive enflamment l\'écran !',
          '🛸 GG ! Télécharge le jeu complet sur Google Play pour les 17 évolutions & les boss !'
        ],
        worldMiniLabel: 'Compteur mondial partagé',
        worldConnecting: 'Connexion au serveur mondial…',
        worldLive: 'En direct • joueurs connectés :',
        worldHttpsStandby: 'Serveur mondial temps réel actif dans l\'application Android (V3 sécurisé)'
      },
      apps: {
        kicker: 'Catalogue Studio RP',
        title: 'Applications, jeux & projets en cours',
        sub: 'Chaque projet de Studio RP répond à une idée claire : un premier jeu déjà disponible pour se détendre, un outil audio en direct bientôt prêt et de nouveaux projets développés en parallèle.',
        a1Status: '🟢 Sorti • v2.4.0',
        a1Title: 'Le Bouton Ultime: Button Game',
        a1Desc: 'Notre premier jeu sorti sur Google Play ! Un jeu clicker minimaliste plein d\'humour et de surprises avec un compteur mondial partagé.',
        a1B1: '✓ 17 évolutions, 10 mini-défis, boss & mode Prestige',
        a1B2: '✓ Classement mondial par pays en temps réel',
        a1B3: '✓ 3,6 Mo seulement • 0 pub • 0 achat intégré',
        a1T1: 'Android',
        a1T2: 'Tablette & ChromeOS',
        a1T3: 'FR / EN',
        a1CtaPlay: '📲 Google Play',
        a1CtaMore: '👆 Détails & Monde',
        a2Status: '🎙️ Bientôt disponible',
        a2Title: 'Modificateur de voix en direct (Appels)',
        a2Desc: 'Prochaine sortie officielle de Studio RP : une application conçue pour transformer votre voix en temps réel pendant vos appels et échanges vocaux.',
        a2B1: '⏳ Traitement vocal en direct pendant l\'appel',
        a2B2: '⏳ Effets de voix modulables & prise en main instantanée',
        a2B3: '⏳ Finalisation en cours avant publication mobile',
        a2T1: 'Android',
        a2T2: 'Audio temps réel',
        a2T3: 'Appels en direct',
        a2CtaSoon: '⏳ Bientôt sur Google Play',
        a3Status: '⚡ Projets en parallèle',
        a3Title: 'Prochains jeux & applications',
        a3Desc: 'D\'autres prototypes sont menés en parallèle chez Studio RP : de nouveaux jeux indépendants (mobile & PC/Steam) et des utilitaires du quotidien.',
        a3B1: '🛠️ Jeux arcade & expériences courtes originales',
        a3B2: '🛠️ Outils pratiques optimisés pour Android',
        a3B3: '🛠️ Ouverture future vers le catalogue PC / Steam',
        a3T1: 'Labo Studio RP',
        a3T2: 'Mobile & Steam',
        a3CtaRoad: '🗺️ Voir la feuille de route'
      },
      features: {
        kicker: 'Focus • 1er jeu sorti',
        title: 'Le Bouton Ultime : simple au 1er clic, fou ensuite.',
        sub: 'Conçu pour une pause de 30 secondes comme pour chasser le Prestige — ultra-léger, fluide et respectueux de ton téléphone.',
        c1Title: '17 Évolutions & Garde-Robe',
        c1Desc: 'Passe du bouton rouge classique au Trou Noir Absolu, et mixe librement tes skins visuels préférés avec les vrais effets sonores MP3.',
        c2Title: '10 Mini-Défis Express & Boss',
        c2Desc: 'Désamorce des bombes, esquive « Ne touche pas ! », attrape les OVNIs et bats des boss cosmiques en un temps limité.',
        c3Title: 'Prestige dès 5 000 clics',
        c3Desc: 'Déclenche l\'Auto-Destruction pour obtenir un Multiplicateur Permanent et conserver tes skins, trophées et ta contribution mondiale.',
        c4Title: 'Classement Mondial par Pays',
        c4Desc: 'Chaque clic compte dans la Coupe Hebdomadaire et le classement planétaire en direct sur plus de 175 pays.',
        c5Title: '33 Trophées, Quêtes & Stats',
        c5Desc: 'Suis ton record de clics/sec (CPS), ton temps de jeu, tes séries quotidiennes et partage ta carte de score en un tap.',
        c6Title: '100 % Hors-ligne & Privé',
        c6Desc: '3,6 Mo seulement, polices embarquées, mode HD/ÉCO, aucun compte exigé et zéro collecte de données personnelles.',
        stagesTitle: 'Aperçu des métamorphoses',
        s1: 'Classique', s1r: '0 clic',
        s2: 'Chaton', s2r: '50 clics',
        s3: 'Canard', s3r: '350 clics',
        s4: 'Mécanique', s4r: '750 clics',
        s5: 'Cosmique', s5r: '3 000 clics',
        s6: 'Trou Noir', s6r: '50 000 clics',
        s7: 'Admin', s7r: '100 000 clics'
      },
      world: {
        kicker: 'Le Bouton Ultime • Serveur en direct',
        title: 'Un compteur partagé dans le monde entier',
        sub: 'Lorsque tu joues connecté sur Android, tes clics rejoignent ceux des joueurs de tous les pays en temps réel.',
        totalLbl: 'Total mondial enregistré',
        weeklyLbl: 'Coupe hebdomadaire',
        onlineLbl: 'Joueurs en direct',
        milestoneLbl: 'Prochain palier coopératif',
        countriesHintLive: 'Classement mondial en direct issu du serveur du jeu.',
        countriesHintHttps: 'Pour respecter la sécurité HTTPS des navigateurs (Mixed Content), le flux temps réel HTTP/WS tourne directement dans l\'application Android tant qu\'un domaine proxy HTTPS n\'est pas activé.'
      },
      studio: {
        kicker: 'Créateur indépendant français',
        title: 'Studio RP — par Paniouz',
        tag1: '🇫🇷 Indépendant',
        tag2: '📱 Google Play',
        tag3: '🎙️ Outils Audio',
        tag4: '🎮 Futurs projets Steam',
        desc: 'Studio RP est un studio indépendant fondé par Paniouz en France. Après le lancement de notre premier jeu (Le Bouton Ultime), le studio accélère avec une application de modification de voix en direct pendant les appels et plusieurs autres projets originaux développés en parallèle sur mobile et PC/Steam.',
        roadTitle: '🗺️ Feuille de route Studio RP',
        road1: '<strong>🟢 Sorti maintenant :</strong> <em>Le Bouton Ultime: Button Game</em> (v2.4.0) sur Google Play — 178 pays &amp; 19 526 appareils compatibles.',
        road2: '<strong>🎙️ Prochaine sortie :</strong> <em>Modificateur de voix en direct en appel</em> — application audio temps réel sur Android.',
        road3: '<strong>🛠️ En parallèle :</strong> Nouveaux jeux indés et applications utilitaires pour Google Play et Steam.'
      },
      footer: {
        copyHtml: '© 2026 <strong>Studio RP — par Paniouz</strong> • Jeux &amp; Applications',
        home: 'Accueil',
        apps: 'Applications',
        privacy: 'Politique de confidentialité',
        terms: 'Conditions d\'utilisation',
        playStore: 'Le Bouton Ultime (Google Play)',
        github: 'GitHub'
      },
      legal: {
        backHome: '← Accueil',
        updated: 'Dernière mise à jour : 30 novembre 2026 • Éditeur : Studio RP (Paniouz)',
        pTitle: 'Politique de confidentialité',
        p1Title: '1. Responsable et applications concernées',
        p1Body: 'La présente politique décrit comment Studio RP (Paniouz) traite les informations sur ce site officiel et dans ses applications mobiles, notamment le jeu Android déjà publié « Le Bouton Ultime: Button Game » (identifiant Google Play : com.studiorp.boutonultime). Elle est mise à jour à chaque nouvelle sortie (comme le futur modificateur de voix en direct).',
        p2Title: '2. Données personnelles collectées : aucune',
        p2Body: 'Le Bouton Ultime ne propose ni création de compte, ni formulaire d\'inscription, ni publicité ciblée, ni achats intégrés. Studio RP ne collecte ni votre nom, ni votre adresse e-mail, ni votre numéro de téléphone, ni vos contacts, ni votre géolocalisation GPS précise.',
        p3Title: '3. Données stockées localement sur votre appareil',
        p3Body: 'Dans Le Bouton Ultime, votre progression (nombre de clics, améliorations, skins et sons débloqués, succès, quêtes quotidiennes, statistiques et langue FR/EN) est enregistrée uniquement sur votre appareil via le stockage local (localStorage). Si vous désinstallez l\'application ou utilisez « Réinitialiser », ces données locales sont effacées.',
        p4Title: '4. Mode en ligne & compteur mondial anonyme',
        p4BodyHtml: 'Lorsque votre appareil est connecté à Internet dans Le Bouton Ultime, le jeu synchronise le compteur mondial coopératif avec le serveur dédié. Seules ces informations techniques sont transmises :<ul><li>Les lots de clics effectués (ex. +1 à +50 clics) ;</li><li>Un jeton technique éphémère anti-triche et anti-rejeu (horodatage, nonce aléatoire et signature HMAC) ;</li><li>Un code pays approximatif sur 2 lettres (ex. FR, US, PH, IN) déduit du fuseau horaire/langue pour alimenter le classement coopératif par pays.</li></ul>L\'adresse IP réseau est utilisée temporairement en mémoire serveur pour la protection anti-spam/rate-limit (sans profilage marketing ni revente).',
        p5Title: '5. Publicité, microphone & futures applications',
        p5Body: 'La version actuelle de Le Bouton Ultime (v2.4.0) ne contient aucune régie publicitaire (pas d\'AdMob), aucun tracker tiers et n\'accède pas au microphone. Lors de la sortie de futures applications (comme le modificateur de voix en direct en appel), toute autorisation spécifique et son traitement strictement technique seront documentés ici avant mise en ligne.',
        p6Title: '6. Contrôle utilisateur',
        p6Body: 'Aucune donnée nominative n\'étant collectée côté serveur, vous gardez un contrôle total sur vos données locales depuis votre appareil ou via les paramètres système Android.',
        p7Title: '7. Contact',
        p7BodyHtml: 'Pour toute question relative à la confidentialité ou aux applications Studio RP, contactez l\'éditeur via la fiche officielle Google Play (<a href="https://play.google.com/store/apps/details?id=com.studiorp.boutonultime" target="_blank" rel="noopener">com.studiorp.boutonultime</a>) ou via le dépôt du studio (<a href="https://github.com/paniezromain06-lab/BoutonUltime/issues" target="_blank" rel="noopener">GitHub</a>).',
        tTitle: 'Conditions d\'utilisation',
        t1Title: '1. Acceptation et objet',
        t1Body: 'Ce site présente les jeux vidéo et applications développés par Studio RP (Paniouz), dont « Le Bouton Ultime: Button Game ». En consultant ce site ou en utilisant nos applications, vous acceptez les présentes conditions d\'utilisation.',
        t2Title: '2. Usage autorisé et jeu équitable',
        t2BodyHtml: 'Les applications Studio RP sont destinées à un usage personnel, légal et récréatif. Concernant le compteur mondial coopératif de Le Bouton Ultime, il est interdit de :<ul><li>Utiliser des scripts automatisés, émulateurs modifiés ou attaques par rejeu pour fausser le classement ;</li><li>Tenter de surcharger ou contourner les limites techniques et protections HMAC du serveur.</li></ul>Le serveur se réserve le droit de bloquer temporairement ou durablement les paquets frauduleux.',
        t3Title: '3. Disponibilité et projets à venir',
        t3Body: 'Les fonctionnalités hors-ligne s\'exécutent localement sur votre appareil. La synchronisation en ligne ainsi que les informations sur les projets en développement (comme le modificateur de voix en direct ou les futurs titres mobile/Steam) sont fournies à titre indicatif et peuvent évoluer avant sortie.',
        t4Title: '4. Propriété intellectuelle',
        t4Body: 'Le code, les interfaces, l\'identité visuelle de Studio RP / Paniouz et les contenus originaux associés restent la propriété de leur éditeur, sous réserve des bibliothèques open-source tierces utilisées.',
        t5Title: '5. Évolution des conditions',
        t5Body: 'Ces conditions sont mises à jour lors du lancement de nouvelles applications sur Google Play ou PC/Steam. La date de révision figure en haut de cette page.'
      }
    },
    en: {
      pageTitleHome: 'Studio RP by Paniouz — Apps, Games & Live Audio Tools',
      pageTitlePrivacy: 'Privacy Policy — Studio RP by Paniouz',
      pageTitleTerms: 'Terms of Service — Studio RP by Paniouz',
      nav: {
        brandTitle: 'Studio RP',
        brandSub: 'by Paniouz • Games & Apps',
        apps: 'Apps & Projects',
        features: 'Ultimate Button',
        world: 'Leaderboard',
        studio: 'Studio',
        privacy: 'Privacy',
        cta: 'Our Apps'
      },
      hero: {
        pillStudio: '🇫🇷 French Indie Studio',
        pillAudio: '🎙️ Coming Soon: Live Call Voice Changer',
        pillZero: '✨ Fast & Focused Apps',
        titleHtml: 'Studio RP.<br><span class="gradient-text">Games, apps &amp; live audio tools.</span>',
        desc: 'Founded by Paniouz, Studio RP crafts responsive indie games and practical mobile tools: try our first released game (The Ultimate Button), check out our upcoming live call voice changer, and follow projects built in parallel.',
        ctaApps: '🚀 Explore Our Apps',
        ctaPlay: '📲 Ultimate Button (Google Play)',
        mReleased: '1',
        mReleasedLbl: 'Released Game (Play)',
        mVoice: '🎙️',
        mVoiceLbl: 'Live Voice Soon',
        mWip: '🛠️',
        mWipLbl: 'Parallel Projects',
        mPlatforms: 'Android+PC',
        mPlatformsLbl: 'Play Store & Future Steam',
        featuredName: 'The Ultimate Button',
        featuredSub: '1st Release • Google Play',
        featuredVer: 'v2.4.0',
        demoKicker: 'Interactive Web Preview',
        demoQuotes: [
          '👆 Tap the button here to test our first released game…',
          '⚡ Nice! On Android you also get crisp haptic feedback & 5 real MP3 sound effects.',
          '🔥 Keep going! In the mobile app, x4 Combos & Overdrive light up the whole screen!',
          '🛸 GG! Grab the full app on Google Play for 17 evolutions, 10 challenges & bosses!'
        ],
        worldMiniLabel: 'Shared World Counter',
        worldConnecting: 'Connecting to live world server…',
        worldLive: 'Live • players online:',
        worldHttpsStandby: 'Live real-time sync active inside the Android app (Secure Server V3)'
      },
      apps: {
        kicker: 'Studio RP Catalog',
        title: 'Apps, Games & Upcoming Projects',
        sub: 'Studio RP moves on multiple tracks: a first arcade hit already live on Google Play, a real-time call voice changer launching soon, and new parallel prototypes in progress.',
        a1Status: '🟢 Out Now • v2.4.0',
        a1Title: 'The Ultimate Button: Button Game',
        a1Desc: 'Our first released game on Google Play! A fast, humorous minimalist clicker packed with surprises and a shared worldwide tally.',
        a1B1: '✓ 17 evolutions, 10 micro-games, bosses & Prestige',
        a1B2: '✓ Live worldwide country leaderboard',
        a1B3: '✓ Only 3.6 MB • zero ads • zero IAPs',
        a1T1: 'Android',
        a1T2: 'Tablets & ChromeOS',
        a1T3: 'EN / FR',
        a1CtaPlay: '📲 Google Play',
        a1CtaMore: '👆 Details & World',
        a2Status: '🎙️ Coming Soon',
        a2Title: 'Live Call Voice Changer',
        a2Desc: 'Studio RP\'s next official release: a dedicated real-time audio app built to transform your voice live directly during phone & voice calls.',
        a2B1: '⏳ Real-time voice modulation during live calls',
        a2B2: '⏳ Instant voice effects with clean controls',
        a2B3: '⏳ Final polish underway ahead of Android launch',
        a2T1: 'Android',
        a2T2: 'Real-Time Audio',
        a2T3: 'Live Calls',
        a2CtaSoon: '⏳ Soon on Google Play',
        a3Status: '⚡ Parallel Development',
        a3Title: 'Upcoming Games & Utility Apps',
        a3Desc: 'Several additional prototypes are progressing in parallel inside Studio RP: fresh indie games (mobile & PC/Steam) and practical everyday tools.',
        a3B1: '🛠️ Snappy indie arcade concepts & experiments',
        a3B2: '🛠️ Lightweight Android utility tools',
        a3B3: '🛠️ Expanding toward PC / Steam releases',
        a3T1: 'Studio RP Lab',
        a3T2: 'Mobile & Steam',
        a3CtaRoad: '🗺️ View Roadmap'
      },
      features: {
        kicker: 'Spotlight • 1st Released Game',
        title: 'The Ultimate Button: simple on tap one, wild after.',
        sub: 'Built for 30-second breaks or chasing Prestige rebirths — ultra-light, responsive, and respectful of your device.',
        c1Title: '17 Evolutions & Wardrobe',
        c1Desc: 'Evolve from a classic red buzzer to the Absolute Black Hole, and freely mix unlocked skins with real MP3 sound effects.',
        c2Title: '10 Micro-Games & Bosses',
        c2Desc: 'Defuse bombs, dodge tempting "Don\'t Touch!" traps, catch UFOs, and defeat timed cosmic bosses.',
        c3Title: 'Prestige at 5,000 Clicks',
        c3Desc: 'Trigger Self-Destruct to earn a Permanent Multiplier while keeping your skins, trophies, and global score.',
        c4Title: 'Live Country Leaderboard',
        c4Desc: 'Every tap counts toward the Weekly Cup and live worldwide rankings across 175+ countries.',
        c5Title: '33 Trophies, Quests & Stats',
        c5Desc: 'Track peak clicks per second (CPS), playtime, daily streaks, and share your score card in a single tap.',
        c6Title: 'Offline-Ready & Private',
        c6Desc: 'Only 3.6 MB, bundled offline fonts, HD/ECO quality toggle, zero sign-ups, and zero personal data tracking.',
        stagesTitle: 'Evolution Preview',
        s1: 'Classic', s1r: '0 clicks',
        s2: 'Kitten', s2r: '50 clicks',
        s3: 'Squeaky Duck', s3r: '350 clicks',
        s4: 'Mechanical', s4r: '750 clicks',
        s5: 'Cosmic', s5r: '3,000 clicks',
        s6: 'Black Hole', s6r: '50,000 clicks',
        s7: 'Admin', s7r: '100,000 clicks'
      },
      world: {
        kicker: 'The Ultimate Button • Live Server',
        title: 'One Shared Counter Across the Planet',
        sub: 'Whenever you play online on Android, every single tap adds to the live global tally and lifts your country higher.',
        totalLbl: 'Total World Clicks',
        weeklyLbl: 'Weekly Cup',
        onlineLbl: 'Players Online',
        milestoneLbl: 'Next World Milestone',
        countriesHintLive: 'Live country rankings fetched directly from the game server.',
        countriesHintHttps: 'For browser Mixed-Content security (HTTPS), live HTTP/WS server feeds run directly inside the Android app unless an HTTPS proxy domain is attached.'
      },
      studio: {
        kicker: 'French Indie Creator',
        title: 'Studio RP — by Paniouz',
        tag1: '🇫🇷 Indie Dev',
        tag2: '📱 Google Play',
        tag3: '🎙️ Audio Tools',
        tag4: '🎮 Upcoming Steam',
        desc: 'Studio RP is an independent studio founded by Paniouz in France. Following our debut mobile game (The Ultimate Button), the studio is gearing up to release a real-time live call voice changer while developing new original mobile and PC/Steam projects in parallel.',
        roadTitle: '🗺️ Studio RP Roadmap',
        road1: '<strong>🟢 Out Now:</strong> <em>The Ultimate Button: Button Game</em> (v2.4.0) on Google Play — 178 countries &amp; 19,526 supported devices.',
        road2: '<strong>🎙️ Next Release:</strong> <em>Live Call Voice Changer</em> — real-time vocal effects app on Android.',
        road3: '<strong>🛠️ In Parallel:</strong> New indie games and utility apps for Google Play and Steam.'
      },
      footer: {
        copyHtml: '© 2026 <strong>Studio RP — by Paniouz</strong> • Games &amp; Apps',
        home: 'Home',
        apps: 'Apps',
        privacy: 'Privacy Policy',
        terms: 'Terms of Service',
        playStore: 'The Ultimate Button (Google Play)',
        github: 'GitHub'
      },
      legal: {
        backHome: '← Home',
        updated: 'Last updated: November 30, 2026 • Publisher: Studio RP (Paniouz)',
        pTitle: 'Privacy Policy',
        p1Title: '1. Publisher & Covered Applications',
        p1Body: 'This Privacy Policy explains how Studio RP (Paniouz) handles user information on this official website and inside our mobile applications, including our released Android game "The Ultimate Button: Button Game" (Google Play package: com.studiorp.boutonultime). It is updated alongside each new app launch (such as the upcoming live call voice changer).',
        p2Title: '2. Personal Data Collected: None',
        p2Body: 'The Ultimate Button has no user accounts, no sign-up forms, no third-party ad networks, and no in-app purchases. Studio RP does not collect your name, email address, phone number, contacts, or precise GPS location.',
        p3Title: '3. Local Device Storage',
        p3Body: 'In The Ultimate Button, your gameplay progression (clicks, upgrades, unlocked skins/sounds, trophies, daily quests, stats, and FR/EN language preference) is stored strictly on your device using local storage (localStorage). Uninstalling the app or pressing Reset permanently clears local data.',
        p4Title: '4. Online World Counter & Country Leaderboard',
        p4BodyHtml: 'When online in The Ultimate Button, the game syncs cooperative tap batches with the game server. Only the following technical data is transmitted:<ul><li>Tap batch counts (e.g., +1 to +50 clicks);</li><li>Ephemeral anti-cheat technical verification tokens (timestamp, random nonce, HMAC signature);</li><li>An approximate 2-letter region/country code (e.g., US, PH, IN, FR) inferred from device locale/timezone for the cooperative country leaderboard.</li></ul>Network IP addresses are handled transiently in memory purely for rate-limiting and anti-abuse protection (never for marketing profiles or data sales).',
        p5Title: '5. Ads, Microphone & Upcoming Applications',
        p5Body: 'The current release of The Ultimate Button (v2.4.0) contains zero ad SDKs, zero third-party analytics trackers, and does not access your microphone. When upcoming applications launch (such as the live call voice changer), any specific permission and its technical handling will be documented here prior to release.',
        p6Title: '6. User Control',
        p6Body: 'Because no personal profile is stored on our servers, you keep full control over your local data on your device and via Android system settings.',
        p7Title: '7. Contact',
        p7BodyHtml: 'For privacy inquiries or support regarding Studio RP apps, reach the developer via our official Google Play store page (<a href="https://play.google.com/store/apps/details?id=com.studiorp.boutonultime" target="_blank" rel="noopener">com.studiorp.boutonultime</a>) or via the studio repository (<a href="https://github.com/paniezromain06-lab/BoutonUltime/issues" target="_blank" rel="noopener">GitHub</a>).',
        tTitle: 'Terms of Service',
        t1Title: '1. Acceptance & Purpose',
        t1Body: 'This website showcases video games and applications developed by Studio RP (Paniouz), including "The Ultimate Button: Button Game". By accessing this website or using our apps, you agree to these Terms of Service.',
        t2Title: '2. Fair Play & Acceptable Use',
        t2BodyHtml: 'Studio RP applications are intended for personal, lawful, recreational use. Regarding The Ultimate Button\'s shared world counter, you agree not to:<ul><li>Use automated click bots, modified clients, or replay attacks to manipulate scores;</li><li>Attempt to overload, bypass, or forge server HMAC security checks.</li></ul>The server may temporarily or permanently reject abusive traffic.',
        t3Title: '3. Service Availability & Upcoming Projects',
        t3Body: 'Offline features run locally on your device. Live leaderboard synchronization as well as previews of in-development projects (such as the live call voice changer or future mobile/Steam titles) are provided as-is and remain subject to change prior to launch.',
        t4Title: '4. Intellectual Property',
        t4Body: 'All original code, UI artwork, Studio RP / Paniouz branding, and copy belong to their publisher, subject to open-source licenses of included third-party components.',
        t5Title: '5. Updates to These Terms',
        t5Body: 'These terms are updated alongside future launches on Google Play or PC/Steam. The revision date appears at the top of this page.'
      }
    }
  };

  function getInitialLang() {
    try {
      const saved = localStorage.getItem(LANG_STORAGE_KEY);
      if (saved === 'fr' || saved === 'en') return saved;
    } catch (e) {}
    const nav = (navigator.language || 'fr').toLowerCase();
    return nav.startsWith('fr') ? 'fr' : 'en';
  }

  let currentLang = getInitialLang();
  let demoClicks = 0;
  let lastWorldData = null;

  function lookup(path) {
    const parts = path.split('.');
    let node = COPY[currentLang];
    for (const p of parts) {
      if (node && typeof node === 'object' && p in node) node = node[p];
      else return undefined;
    }
    return node;
  }

  function applyTranslations() {
    document.documentElement.lang = currentLang;
    const titleKey = document.body.getAttribute('data-page-title-key');
    if (titleKey && COPY[currentLang][titleKey]) {
      document.title = COPY[currentLang][titleKey];
    }

    document.querySelectorAll('[data-s18n]').forEach((el) => {
      const val = lookup(el.getAttribute('data-s18n'));
      if (typeof val === 'string') el.textContent = val;
    });
    document.querySelectorAll('[data-s18n-html]').forEach((el) => {
      const val = lookup(el.getAttribute('data-s18n-html'));
      if (typeof val === 'string') el.innerHTML = val;
    });
    document.querySelectorAll('[data-site-lang]').forEach((btn) => {
      btn.classList.toggle('active', btn.getAttribute('data-site-lang') === currentLang);
    });
    updateDemoQuote();
    if (lastWorldData) {
      renderWorldSnapshot(lastWorldData);
    }
  }

  function formatNumber(n) {
    const num = Number(n);
    if (isNaN(num)) return '0';
    return Math.floor(num).toLocaleString(currentLang === 'en' ? 'en-US' : 'fr-FR');
  }

  function resolveCountry(code) {
    const upper = String(code || '').toUpperCase();
    let flag = '🌐';
    if (/^[A-Z]{2}$/.test(upper)) {
      try {
        flag = String.fromCodePoint(...[...upper].map((c) => 127397 + c.charCodeAt(0)));
      } catch (e) {}
    }
    let name = upper === 'OTHER' ? (currentLang === 'en' ? 'World' : 'Reste du monde') : upper;
    if (/^[A-Z]{2}$/.test(upper) && typeof Intl !== 'undefined' && typeof Intl.DisplayNames === 'function') {
      try {
        const dn = new Intl.DisplayNames([currentLang], { type: 'region' });
        const resolved = dn.of(upper);
        if (resolved) name = resolved;
      } catch (e) {}
    }
    return { flag, name };
  }

  function updateDemoQuote() {
    const quoteEl = document.getElementById('demoQuote');
    if (!quoteEl) return;
    const quotes = COPY[currentLang].hero.demoQuotes;
    let idx = 0;
    if (demoClicks >= 30) idx = 3;
    else if (demoClicks >= 15) idx = 2;
    else if (demoClicks >= 5) idx = 1;
    quoteEl.textContent = quotes[idx];
  }

  function setupDemoButton() {
    const btn = document.getElementById('demoBtn');
    const counter = document.getElementById('demoCounter');
    const halo = document.getElementById('demoHalo');
    const particles = document.getElementById('demoParticles');
    if (!btn || !counter) return;

    btn.addEventListener('click', (e) => {
      demoClicks++;
      counter.textContent = formatNumber(demoClicks);
      updateDemoQuote();

      if (halo) {
        halo.style.transform = 'scale(1.16)';
        setTimeout(() => { halo.style.transform = 'scale(1)'; }, 120);
      }

      if (particles) {
        const rect = btn.getBoundingClientRect();
        const hostRect = particles.getBoundingClientRect();
        const pop = document.createElement('span');
        pop.className = 'demo-float-pop';
        const labels = ['+1 👆', '+1 ⚡', '+1 🔥', 'BIM!'];
        pop.textContent = labels[demoClicks % labels.length];
        const x = (e.clientX ? e.clientX - hostRect.left : rect.left - hostRect.left + rect.width / 2) + (Math.random() * 26 - 13);
        const y = (e.clientY ? e.clientY - hostRect.top : rect.top - hostRect.top + rect.height / 2) - 10;
        pop.style.left = `${x}px`;
        pop.style.top = `${y}px`;
        particles.appendChild(pop);
        setTimeout(() => { if (pop.parentNode) pop.parentNode.removeChild(pop); }, 760);
      }
    });
  }

  function renderWorldSnapshot(data) {
    lastWorldData = data;
    const heroCount = document.getElementById('heroWorldCount');
    const statusText = document.getElementById('worldMiniStatusText');
    const statusDot = document.getElementById('worldMiniDot');
    const totalEl = document.getElementById('worldTotalVal');
    const weeklyEl = document.getElementById('worldWeeklyVal');
    const onlineEl = document.getElementById('worldOnlineVal');
    const milestoneEl = document.getElementById('worldNextMilestoneVal');
    const board = document.getElementById('worldCountriesBoard');

    const total = Number(data.globalClicks || data.clicks || 0);
    const weekly = Number(data.weeklyClicks || 0);
    const online = Math.max(1, Number(data.onlinePlayers || 1));
    const milestone = Number(data.nextMilestone || 75000);

    if (heroCount) heroCount.textContent = formatNumber(total);
    if (statusDot) statusDot.classList.remove('standby');
    if (statusText) statusText.textContent = `${COPY[currentLang].hero.worldLive} ${formatNumber(online)}`;
    if (totalEl) totalEl.textContent = formatNumber(total);
    if (weeklyEl) weeklyEl.textContent = formatNumber(weekly);
    if (onlineEl) onlineEl.textContent = formatNumber(online);
    if (milestoneEl) milestoneEl.textContent = formatNumber(milestone);

    if (board && data.countryClicks && typeof data.countryClicks === 'object') {
      const top = Object.entries(data.countryClicks)
        .filter(([, v]) => Number(v) > 0)
        .sort((a, b) => Number(b[1]) - Number(a[1]))
        .slice(0, 8);
      board.innerHTML = top.map(([code, val], i) => {
        const meta = resolveCountry(code);
        return `
          <div class="country-item">
            <span class="country-rank">#${i + 1}</span>
            <span>${meta.flag}</span>
            <span class="country-name">${meta.name}</span>
            <span class="country-val">${formatNumber(val)}</span>
          </div>
        `;
      }).join('');
    }
  }

  function setWorldStandby(noteTextKey) {
    const heroCount = document.getElementById('heroWorldCount');
    const statusText = document.getElementById('worldMiniStatusText');
    const statusDot = document.getElementById('worldMiniDot');
    const hint = document.getElementById('worldSectionHint');
    const board = document.getElementById('worldCountriesBoard');
    const totalEl = document.getElementById('worldTotalVal');
    const weeklyEl = document.getElementById('worldWeeklyVal');
    const onlineEl = document.getElementById('worldOnlineVal');
    const milestoneEl = document.getElementById('worldNextMilestoneVal');
    if (statusDot) statusDot.classList.add('standby');
    if (statusText) statusText.textContent = COPY[currentLang].hero.worldHttpsStandby;
    const appLabel = currentLang === 'en' ? 'Live in App' : 'En direct (App)';
    if (heroCount) heroCount.textContent = appLabel;
    if (totalEl) totalEl.textContent = appLabel;
    if (weeklyEl) weeklyEl.textContent = currentLang === 'en' ? 'Active' : 'Active';
    if (onlineEl) onlineEl.textContent = 'WebSocket V3';
    if (milestoneEl) milestoneEl.textContent = currentLang === 'en' ? 'Co-op Tiers' : 'Paliers Coop';
    if (board) board.innerHTML = '';
    if (hint) hint.textContent = COPY[currentLang].world[noteTextKey];
  }

  let wsInstance = null;
  async function initLiveWorldFeed() {
    const heroCount = document.getElementById('heroWorldCount');
    if (!heroCount) return;
    if (lastWorldData) {
      renderWorldSnapshot(lastWorldData);
      const hint = document.getElementById('worldSectionHint');
      if (hint) hint.textContent = COPY[currentLang].world.countriesHintLive;
      return;
    }

    const isHttps = window.location.protocol === 'https:';
    const baseUrl = SITE_CONFIG.httpsProxyBase
      ? SITE_CONFIG.httpsProxyBase.replace(/\/$/, '')
      : (isHttps ? '' : SITE_CONFIG.httpApiBase);

    if (!baseUrl) {
      setWorldStandby('countriesHintHttps');
      return;
    }

    try {
      const ctrl = new AbortController();
      const timer = setTimeout(() => ctrl.abort(), 5000);
      const res = await fetch(`${baseUrl}/clicks`, { cache: 'no-store', signal: ctrl.signal });
      clearTimeout(timer);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      renderWorldSnapshot(data);
      const hint = document.getElementById('worldSectionHint');
      if (hint) hint.textContent = COPY[currentLang].world.countriesHintLive;

      if (!wsInstance) {
        const wsUrl = baseUrl.replace(/^https:\/\//, 'wss://').replace(/^http:\/\//, 'ws://');
        try {
          wsInstance = new WebSocket(wsUrl);
          wsInstance.onmessage = (ev) => {
            try {
              const msg = JSON.parse(ev.data);
              if (msg.type === 'INIT' || msg.type === 'UPDATE') renderWorldSnapshot(msg);
            } catch (e) {}
          };
        } catch (e) {}
      }
    } catch (e) {
      setWorldStandby('countriesHintHttps');
    }
  }

  document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('[data-site-lang]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const next = btn.getAttribute('data-site-lang');
        if (next !== 'fr' && next !== 'en') return;
        currentLang = next;
        try { localStorage.setItem(LANG_STORAGE_KEY, next); } catch (e) {}
        applyTranslations();
        if (document.getElementById('demoCounter')) {
          document.getElementById('demoCounter').textContent = formatNumber(demoClicks);
        }
        initLiveWorldFeed();
      });
    });

    applyTranslations();
    setupDemoButton();
    initLiveWorldFeed();
  });
})();
