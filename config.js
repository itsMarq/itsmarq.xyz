window.SITE_CONFIG = {
  profile: {
    nick: "itsMarq",
    bio: "chill guy",
    domain: "https://itsmarq.xyz"
  },

  media: {
    // Live space sky is enabled by default (0 MB, instant load).
    // If you ever want a video instead, put it in assets/bg.mp4 and change this to "assets/bg.mp4".
    video: "",
    audio: "assets/music.mp3",
    defaultVolume: 0.3 // 30%
  },

  space: {
    enabled: true,        // false = pure black background
    starDensity: 1,       // 0.5 = fewer stars, 1 = balanced, 1.5 = denser
    speed: 1,             // 0.5 = slower drift, 1 = calm default
    shootingStars: true,  // occasional subtle shooting stars
    parallax: true,       // gentle depth shift when moving the mouse
    nebulaGlow: true      // faint monochrome cosmic haze
  },

  ui: {
    showIconLabels: true, // false = icon-only tiles in "icons" categories
    copiedText: "Copied",
    copyErrorText: "Failed to copy",
    audioMissingText: "Audio unavailable",
    playLabel: "Play music",
    muteLabel: "Mute audio",
    unmuteLabel: "Unmute audio",
    volumeLabel: "Music volume"
  },

  easterEggs: {
    enabled: true,              // false = disable editable bio & hidden commands
    maxLength: 28,              // max characters allowed in the editable bio
    allowTypingOnLoad: true,    // desktop: type/backspace directly without clicking
    emptyResetDelay: 2400,      // ms before an empty unfocused bio resets back
    enterToast: "saved nowhere",
    resetToast: "",             // toast on Escape ("" = silent reset)
    reducedMotionWarpToast: "warp skipped (reduced motion)",
    triggers: {
      sixSeven: {
        // Matches: 67, 6-7, 6 7, six seven, six-seven, sixseven (cycles through toasts)
        toasts: [
          "6-7 🤷",
          "six sevennn",
          "6... 7... you know the gesture",
          "still not escaping 67"
        ]
      },
      wysi: {
        // Matches: 727, osu, osu!
        toast: "WYSI"
      },
      warp: {
        // Matches: warp, hyper, space
        toast: "warp engaged",
        durationMs: 3200,
        meteors: 7
      },
      sudo: {
        // Matches: sudo, admin, itsmarq
        toast: "nice try"
      },
      help: {
        // Matches: help
        toast: "no commands here"
      }
    }
  },

  // layout: "icons" (large square tiles) or "cards" (wider tiles with handle/tag)
  // type:   "link" (opens url in a new tab) or "copy" (copies value to clipboard)
  categories: [
    {
      id: "social",
      title: "Social",
      layout: "icons",
      items: [
        { name: "X", handle: "@thatdudemk1ng", icon: "x", type: "link", url: "https://x.com/thatdudemk1ng" },
        { name: "YouTube", handle: "@itsMarq67", icon: "youtube", type: "link", url: "https://youtube.com/@itsMarq67" },
        { name: "Twitch", handle: "JustMarqX", icon: "twitch", type: "link", url: "https://twitch.tv/JustMarqX" },
        { name: "Instagram", handle: "@m.sutara33", icon: "instagram", type: "link", url: "https://instagram.com/m.sutara33" },
        { name: "Instagram 2", label: "Instagram", handle: "@jasommareq", icon: "instagram", badge: "2", type: "link", url: "https://instagram.com/jasommareq" },
        { name: "Snapchat", handle: "m.sutara33", icon: "snapchat", type: "link", url: "https://snapchat.com/add/m.sutara33" },
        { name: "TikTok", handle: "@m.sutara33", icon: "tiktok", type: "link", url: "https://tiktok.com/@m.sutara33" },
        { name: "Reddit", handle: "u/MkingSK", icon: "reddit", type: "link", url: "https://reddit.com/u/MkingSK" },
        { name: "GitHub", handle: "itsMarq", icon: "github", type: "link", url: "https://github.com/itsMarq" },
        { name: "Discord", handle: "itsmarq67", icon: "discord", type: "copy", value: "itsmarq67" }
      ]
    },
    {
      id: "music",
      title: "Music",
      layout: "cards",
      items: [
        { name: "Apple Music", handle: "sutaramarek", icon: "applemusic", type: "link", url: "https://music.apple.com/profile/sutaramarek" },
        { name: "Last.fm", handle: "MkingSK8783", icon: "lastfm", type: "link", url: "https://last.fm/user/MkingSK8783" },
        { name: "SoundCloud", handle: "msutara33", icon: "soundcloud", type: "link", url: "https://soundcloud.com/msutara33" }
      ]
    },
    {
      id: "gaming",
      title: "Gaming",
      layout: "cards",
      items: [
        { name: "Steam", handle: "mrx", icon: "steam", type: "link", url: "https://steamcommunity.com/id/JustMarq" },
        { name: "NameMC", handle: "itsMarq", icon: "namemc", type: "link", url: "https://namemc.com/itsMarq.4" },
        { name: "Riot", icon: "riotgames", type: "copy", value: "POPSTAR#1337" },
        // Empty values are automatically hidden until you fill them in
        { name: "Epic Games", icon: "epicgames", type: "copy", value: "P O P S T A R ッ" },
        { name: "Battle.net", icon: "battledotnet", type: "copy", value: "" },
        { name: "Ubisoft", icon: "ubisoft", type: "copy", value: "POPSTAR." },
        { name: "osu!", handle: "Mk1ng", icon: "osu", type: "link", url: "https://osu.ppy.sh/users/16785515"  },
      ]
    }
  ]
};
