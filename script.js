(() => {
  const cfg = window.SITE_CONFIG;
  if (!cfg) return;

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Inline SVG paths (Simple Icons monochrome 24x24)
  const ICONS = {
    x: '<path d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z"/>',
    youtube:
      '<path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>',
    twitch:
      '<path d="M11.571 4.714h1.715v5.143H11.57zm4.715 0H18v5.143h-1.714zM6 0L1.714 4.286v15.428h5.143V24l4.286-4.286h3.428L22.286 12V0zm14.571 11.143l-3.428 3.428h-3.429l-3 3v-3H6.857V1.714h13.714Z"/>',
    instagram:
      '<path d="M12 0C8.74 0 8.333.015 7.053.072 5.775.132 4.905.333 4.14.63c-.789.306-1.459.717-2.126 1.384S.935 3.35.63 4.14C.333 4.905.131 5.775.072 7.053.012 8.333 0 8.74 0 12s.015 3.667.072 4.947c.06 1.277.261 2.148.558 2.913.306.788.717 1.459 1.384 2.126.667.666 1.336 1.079 2.126 1.384.766.296 1.636.499 2.913.558C8.333 23.988 8.74 24 12 24s3.667-.015 4.947-.072c1.277-.06 2.148-.262 2.913-.558.788-.306 1.459-.718 2.126-1.384.666-.667 1.079-1.335 1.384-2.126.296-.765.499-1.636.558-2.913.06-1.28.072-1.687.072-4.947s-.015-3.667-.072-4.947c-.06-1.277-.262-2.149-.558-2.913-.306-.789-.718-1.459-1.384-2.126C21.319 1.347 20.651.935 19.86.63c-.765-.297-1.636-.499-2.913-.558C15.667.012 15.26 0 12 0zm0 2.16c3.203 0 3.585.016 4.85.071 1.17.055 1.805.249 2.227.415.562.217.96.477 1.382.896.419.42.679.819.896 1.381.164.422.36 1.057.413 2.227.057 1.266.07 1.646.07 4.85s-.015 3.585-.074 4.85c-.061 1.17-.256 1.805-.421 2.227-.224.562-.479.96-.899 1.382-.419.419-.824.679-1.38.896-.42.164-1.065.36-2.235.413-1.274.057-1.649.07-4.859.07-3.211 0-3.586-.015-4.859-.074-1.171-.061-1.816-.256-2.236-.421-.569-.224-.96-.479-1.379-.899-.421-.419-.69-.824-.9-1.38-.165-.42-.359-1.065-.42-2.235-.045-1.26-.061-1.649-.061-4.844 0-3.196.016-3.586.061-4.861.061-1.17.255-1.814.42-2.234.21-.57.479-.96.9-1.381.419-.419.81-.689 1.379-.898.42-.166 1.051-.361 2.221-.421 1.275-.045 1.65-.06 4.859-.06l.045.03zm0 3.678c-3.405 0-6.162 2.76-6.162 6.162 0 3.405 2.76 6.162 6.162 6.162 3.405 0 6.162-2.76 6.162-6.162 0-3.405-2.76-6.162-6.162-6.162zM12 16c-2.21 0-4-1.79-4-4s1.79-4 4-4 4 1.79 4 4-1.79 4-4 4zm7.846-10.405c0 .795-.646 1.44-1.44 1.44-.795 0-1.44-.646-1.44-1.44 0-.794.646-1.439 1.44-1.439.793-.001 1.44.645 1.44 1.439z"/>',
    snapchat:
      '<path d="M12.206.793c.99 0 4.347.276 5.93 3.821.529 1.193.403 3.219.299 4.847l-.003.06c-.012.18-.022.345-.03.51.075.045.203.09.401.09.3-.016.659-.12 1.033-.301.165-.088.344-.104.464-.104.182 0 .359.029.509.09.45.149.734.479.734.838.015.449-.39.839-1.213 1.168-.089.029-.209.075-.344.119-.45.135-1.139.36-1.333.81-.09.224-.061.524.12.868l.015.015c.06.136 1.526 3.475 4.791 4.014.255.044.435.27.42.509 0 .075-.015.149-.045.225-.24.569-1.273.988-3.146 1.271-.059.091-.12.375-.164.57-.029.179-.074.36-.134.553-.076.271-.27.405-.555.405h-.03c-.135 0-.313-.031-.538-.074-.36-.075-.765-.135-1.273-.135-.3 0-.599.015-.913.074-.6.104-1.123.464-1.723.884-.853.599-1.826 1.288-3.294 1.288-.06 0-.119-.015-.18-.015h-.149c-1.468 0-2.427-.675-3.279-1.288-.599-.42-1.107-.779-1.707-.884-.314-.045-.629-.074-.928-.074-.54 0-.958.089-1.272.149-.211.043-.391.074-.54.074-.374 0-.523-.224-.583-.42-.061-.192-.09-.389-.135-.567-.046-.181-.105-.494-.166-.57-1.918-.222-2.95-.642-3.189-1.226-.031-.063-.052-.15-.055-.225-.015-.243.165-.465.42-.509 3.264-.54 4.73-3.879 4.791-4.02l.016-.029c.18-.345.224-.645.119-.869-.195-.434-.884-.658-1.332-.809-.121-.029-.24-.074-.346-.119-1.107-.435-1.252-.93-1.252-1.273 0-.509.495-.824 1.078-.824.166 0 .345.03.525.09.39.18.734.285 1.018.3.181 0 .315-.045.405-.09-.007-.164-.017-.329-.029-.51l-.004-.06c-.104-1.628-.23-3.654.299-4.847C7.859 1.069 11.216.793 12.206.793z"/>',
    tiktok:
      '<path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z"/>',
    reddit:
      '<path d="M12 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0zm5.01 4.744c.688 0 1.25.561 1.25 1.249a1.25 1.25 0 0 1-2.498.056l-2.597-.547-.8 3.747c1.824.07 3.48.632 4.674 1.488.308-.309.73-.491 1.207-.491.968 0 1.754.786 1.754 1.754 0 .716-.435 1.333-1.01 1.614a3.111 3.111 0 0 1 .042.52c0 2.694-3.13 4.87-7.004 4.87-3.874 0-7.004-2.176-7.004-4.87 0-.183.015-.366.043-.534A1.748 1.748 0 0 1 4.028 12c0-.968.786-1.754 1.754-1.754.463 0 .898.196 1.207.49 1.207-.883 2.878-1.43 4.744-1.487l.885-4.182a.342.342 0 0 1 .14-.197.35.35 0 0 1 .238-.042l2.906.617a1.214 1.214 0 0 1 1.108-.701zM9.25 12C8.561 12 8 12.562 8 13.25c0 .687.561 1.248 1.25 1.248.687 0 1.248-.561 1.248-1.249 0-.688-.561-1.249-1.249-1.249zm5.5 0c-.687 0-1.248.561-1.248 1.25 0 .687.561 1.248 1.249 1.248.688 0 1.249-.561 1.249-1.249 0-.687-.562-1.249-1.25-1.249zm-5.466 3.99a.327.327 0 0 0-.231.094.33.33 0 0 0 0 .463c.842.842 2.484.913 2.961.913.477 0 2.105-.056 2.961-.913a.361.361 0 0 0 .029-.463.33.33 0 0 0-.464 0c-.547.533-1.684.73-2.512.73-.828 0-1.979-.196-2.512-.73a.326.326 0 0 0-.232-.095z"/>',
    applemusic:
      '<path d="M23.994 6.124a9.23 9.23 0 00-.24-2.19c-.317-1.31-1.062-2.31-2.18-3.043a5.022 5.022 0 00-1.877-.726 10.496 10.496 0 00-1.564-.15c-.04-.003-.083-.01-.124-.013H5.986c-.152.01-.303.017-.455.026-.747.043-1.49.123-2.193.4-1.336.53-2.3 1.452-2.865 2.78-.192.448-.292.925-.363 1.408-.056.392-.088.785-.1 1.18 0 .032-.007.062-.01.093v12.223c.01.14.017.283.027.424.05.815.154 1.624.497 2.373.65 1.42 1.738 2.353 3.234 2.801.42.127.856.187 1.293.228.555.053 1.11.06 1.667.06h11.03a12.5 12.5 0 001.57-.1c.822-.106 1.596-.35 2.295-.81a5.046 5.046 0 001.88-2.207c.186-.42.293-.87.37-1.324.113-.675.138-1.358.137-2.04-.002-3.8 0-7.595-.003-11.393zm-6.423 3.99v5.712c0 .417-.058.827-.244 1.206-.29.59-.76.962-1.388 1.14-.35.1-.706.157-1.07.173-.95.045-1.773-.6-1.943-1.536a1.88 1.88 0 011.038-2.022c.323-.16.67-.25 1.018-.324.378-.082.758-.153 1.134-.24.274-.063.457-.23.51-.516a.904.904 0 00.02-.193c0-1.815 0-3.63-.002-5.443a.725.725 0 00-.026-.185c-.04-.15-.15-.243-.304-.234-.16.01-.318.035-.475.066-.76.15-1.52.303-2.28.456l-2.325.47-1.374.278c-.016.003-.032.01-.048.013-.277.077-.377.203-.39.49-.002.042 0 .086 0 .13-.002 2.602 0 5.204-.003 7.805 0 .42-.047.836-.215 1.227-.278.64-.77 1.04-1.434 1.233-.35.1-.71.16-1.075.172-.96.036-1.755-.6-1.92-1.544-.14-.812.23-1.685 1.154-2.075.357-.15.73-.232 1.108-.31.287-.06.575-.116.86-.177.383-.083.583-.323.6-.714v-.15c0-2.96 0-5.922.002-8.882 0-.123.013-.25.042-.37.07-.285.273-.448.546-.518.255-.066.515-.112.774-.165.733-.15 1.466-.296 2.2-.444l2.27-.46c.67-.134 1.34-.27 2.01-.403.22-.043.442-.088.663-.106.31-.025.523.17.554.482.008.073.012.148.012.223.002 1.91.002 3.822 0 5.732z"/>',
    soundcloud:
      '<rect x="0.8" y="13.5" width="1.1" height="4.08" rx="0.55"/><rect x="3" y="12.6" width="1.1" height="4.98" rx="0.55"/><rect x="5.2" y="11" width="1.1" height="6.58" rx="0.55"/><rect x="7.4" y="9.9" width="1.1" height="7.68" rx="0.55"/><rect x="9.6" y="8.2" width="1.1" height="9.38" rx="0.55"/><path d="M11.8 8.75a4.9 4.9 0 0 1 8.2 3.1 2.88 2.88 0 0 1 .4 5.73H11.8Z"/>',
    lastfm:
      '<path d="M10.584 17.21l-.88-2.392s-1.43 1.594-3.573 1.594c-1.897 0-3.244-1.649-3.244-4.288 0-3.382 1.704-4.591 3.381-4.591 2.42 0 3.189 1.567 3.849 3.574l.88 2.749c.88 2.666 2.529 4.81 7.285 4.81 3.409 0 5.718-1.044 5.718-3.793 0-2.227-1.265-3.381-3.63-3.931l-1.758-.385c-1.21-.275-1.567-.77-1.567-1.595 0-.934.742-1.484 1.952-1.484 1.32 0 2.034.495 2.144 1.677l2.749-.33c-.22-2.474-1.924-3.492-4.729-3.492-2.474 0-4.893.935-4.893 3.932 0 1.87.907 3.051 3.189 3.601l1.87.44c1.402.33 1.869.907 1.869 1.704 0 1.017-.99 1.43-2.86 1.43-2.776 0-3.93-1.457-4.59-3.464l-.907-2.75c-1.155-3.573-2.997-4.893-6.653-4.893C2.144 5.333 0 7.89 0 12.233c0 4.18 2.144 6.434 5.993 6.434 3.106 0 4.591-1.457 4.591-1.457z"/>',
    steam:
      '<path d="M11.979 0C5.678 0 .511 4.86.022 11.037l6.432 2.658c.545-.371 1.203-.59 1.912-.59.063 0 .125.004.188.006l2.861-4.142V8.91c0-2.495 2.028-4.524 4.524-4.524 2.494 0 4.524 2.031 4.524 4.527s-2.03 4.525-4.524 4.525h-.105l-4.076 2.911c0 .052.004.105.004.159 0 1.875-1.515 3.396-3.39 3.396-1.635 0-3.016-1.173-3.331-2.727L.436 15.27C1.862 20.307 6.486 24 11.979 24c6.627 0 11.999-5.373 11.999-12S18.605 0 11.979 0zM7.54 18.21l-1.473-.61c.262.543.714.999 1.314 1.25 1.297.539 2.793-.076 3.332-1.375.263-.63.264-1.319.005-1.949s-.75-1.121-1.377-1.383c-.624-.26-1.29-.249-1.878-.03l1.523.63c.956.4 1.409 1.5 1.009 2.455-.397.957-1.497 1.41-2.454 1.012H7.54zm11.415-9.303c0-1.662-1.353-3.015-3.015-3.015-1.665 0-3.015 1.353-3.015 3.015 0 1.665 1.35 3.015 3.015 3.015 1.663 0 3.015-1.35 3.015-3.015zm-5.273-.005c0-1.252 1.013-2.266 2.265-2.266 1.249 0 2.266 1.014 2.266 2.266 0 1.251-1.017 2.265-2.266 2.265-1.253 0-2.265-1.014-2.265-2.265z"/>',
    namemc:
      '<path d="M0 0v24h24V0Zm4.8 4.8H16V8h3.2v11.2H16V8H8v11.2H4.8V4.8Z"/>',
    osu:
      '<circle cx="12" cy="12" r="10.8" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="6.2" cy="12.25" r="1.45" fill="none" stroke="currentColor" stroke-width="1.2"/><path d="M12.05 11C11.7 10.45 10.3 10.4 9.9 11.05C9.45 11.8 10.6 12.05 11.2 12.25C12.1 12.55 12.4 13.1 11.95 13.58C11.45 14.05 10.15 14 9.7 13.45M14.4 10.75V12.6C14.4 14.05 17 14.05 17 12.6V10.75M19.2 9.45V11.75" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/><circle cx="19.2" cy="13.9" r="0.72" fill="currentColor"/>',
    github:
      '<path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/>',
    discord:
      '<path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028 14.09 14.09 0 0 0 1.226-1.994.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.028zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z"/>',
    riotgames:
      '<path d="M12.534 21.77l-1.09-2.81 10.52.54-.451 4.5zM15.06 0L.307 6.969 2.59 17.471H5.6l-.52-7.512.461-.144 1.81 7.656h3.126l-.116-9.15.462-.144 1.582 9.294h3.31l.78-11.053.462-.144.82 11.197h4.376l1.54-15.37Z"/>',
    epicgames:
      '<path d="M3.537 0C2.165 0 1.66.506 1.66 1.879v15.44c0 .573.186 1.073.549 1.448.133.138.3.255.493.347l8.218 4.62a2.24 2.24 0 0 0 2.16 0l8.218-4.62c.193-.092.36-.209.493-.347.363-.375.549-.875.549-1.448V1.879C22.34.506 21.835 0 20.463 0H3.537zM8 5h8v2.6h-5.2v2.9h4.6v2.6h-4.6v2.9H16v2.6H8V5z"/>',
    battledotnet:
      '<path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2zm0 3a7 7 0 1 1-7 7 7 7 0 0 1 7-7zm0 3.2a3.8 3.8 0 1 0 3.8 3.8A3.8 3.8 0 0 0 12 8.2z"/>',
    ubisoft:
      '<path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2zm0 2.6a7.4 7.4 0 1 1-6.4 3.7l2.2 1.3a4.8 4.8 0 1 0 4.2-2.4z"/>'
  };

  const COPY_ICON =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>';
  const CHECK_ICON =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>';
  const EXT_ICON =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="7" y1="17" x2="17" y2="7"/><polyline points="7 7 17 7 17 17"/></svg>';

  const PLAY_ICON = '<polygon points="6 4 20 12 6 20 6 4"></polygon>';
  const VOL_HIGH =
    '<polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon><path d="M15.54 8.46a5 5 0 0 1 0 7.07"></path><path d="M19.07 4.93a10 10 0 0 1 0 14.14"></path>';
  const VOL_LOW =
    '<polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon><path d="M15.54 8.46a5 5 0 0 1 0 7.07"></path>';
  const VOL_MUTE =
    '<polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon><line x1="23" y1="9" x2="17" y2="15"></line><line x1="17" y1="9" x2="23" y2="15"></line>';

  // Elements
  const starfieldCanvas = document.getElementById("starfield");
  const bgVideo = document.getElementById("bg-video");
  const bgAudio = document.getElementById("bg-audio");
  const profileNick = document.getElementById("profile-nick");
  const profileBio = document.getElementById("profile-bio");
  const bioContainer = profileBio.parentElement;
  const cursorEl = document.querySelector(".cursor");
  const categoriesRoot = document.getElementById("categories-root");
  const audioControl = document.getElementById("audio-control");
  const muteBtn = document.getElementById("mute-btn");
  const volIcon = document.getElementById("vol-icon");
  const volumeSlider = document.getElementById("volume-slider");
  const volumeValue = document.getElementById("volume-value");
  const toastEl = document.getElementById("toast");

  // Profile
  document.title = cfg.profile.nick;
  profileNick.textContent = cfg.profile.nick;
  bioContainer.setAttribute("aria-label", cfg.profile.bio);
  volumeSlider.setAttribute("aria-label", cfg.ui.volumeLabel);

  // ---------- Live Monochrome Space Sky ----------
  function initStarfield() {
    const spaceCfg = cfg.space || {};
    if (!starfieldCanvas || spaceCfg.enabled === false) {
      if (starfieldCanvas) starfieldCanvas.classList.add("is-hidden");
      return;
    }

    const ctx = starfieldCanvas.getContext("2d");
    if (!ctx) return;

    const density = Math.min(2.5, Math.max(0.2, spaceCfg.starDensity ?? 1));
    const speedMult = Math.min(3, Math.max(0.1, spaceCfg.speed ?? 1));
    const enableShooting = spaceCfg.shootingStars !== false && !prefersReducedMotion;
    const enableParallax = spaceCfg.parallax !== false && !prefersReducedMotion;
    const enableNebula = spaceCfg.nebulaGlow !== false;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let stars = [];
    let nebulae = [];
    let meteors = [];
    let nextMeteorAt = 0;
    let rafId = null;
    let lastTime = 0;
    let stopped = false;
    let warpUntil = 0;
    let warpDuration = 3200;
    let warpBoost = 0;
    let burstTimers = [];

    // Smoothed pointer parallax target (-1 to 1)
    let targetPx = 0;
    let targetPy = 0;
    let currentPx = 0;
    let currentPy = 0;

    function createStars() {
      const area = width * height;
      const count = Math.min(340, Math.max(70, Math.round((area / 5200) * density)));
      stars = [];

      for (let i = 0; i < count; i++) {
        // Depth distribution: most stars distant, fewer close & bright
        const r = Math.random();
        let depth;
        if (r < 0.62) depth = 0.25 + Math.random() * 0.25;      // far layer
        else if (r < 0.9) depth = 0.5 + Math.random() * 0.3;    // mid layer
        else depth = 0.85 + Math.random() * 0.35;               // near layer

        stars.push({
          x: Math.random() * width,
          y: Math.random() * height,
          depth,
          size: depth < 0.5 ? 0.6 + Math.random() * 0.55 : depth < 0.85 ? 0.95 + Math.random() * 0.8 : 1.35 + Math.random() * 1.1,
          baseAlpha: depth < 0.5 ? 0.22 + Math.random() * 0.3 : depth < 0.85 ? 0.4 + Math.random() * 0.38 : 0.62 + Math.random() * 0.34,
          twinkleSpeed: 0.45 + Math.random() * 1.25,
          twinklePhase: Math.random() * Math.PI * 2,
          driftX: (depth * 3.8 + Math.random() * 1.5) * speedMult,
          driftY: (depth * 1.1 + Math.random() * 0.6) * speedMult,
          halo: depth > 0.95 && Math.random() > 0.45
        });
      }
    }

    function createNebulae() {
      nebulae = [
        { rx: 0.26, ry: 0.28, radiusFrac: 0.46, alpha: 0.045, driftPhase: 0.2 },
        { rx: 0.74, ry: 0.62, radiusFrac: 0.52, alpha: 0.038, driftPhase: 2.1 },
        { rx: 0.52, ry: 0.16, radiusFrac: 0.38, alpha: 0.03, driftPhase: 4.0 }
      ];
    }

    function spawnMeteor(now) {
      const fromTop = Math.random() > 0.35;
      const startX = fromTop ? width * (0.1 + Math.random() * 0.85) : width * (0.65 + Math.random() * 0.35);
      const startY = fromTop ? -30 : height * (0.05 + Math.random() * 0.45);
      const angle = (Math.PI * 0.68) + (Math.random() - 0.5) * 0.22; // down-left diagonal
      const velocity = 460 + Math.random() * 340;
      const life = 0.65 + Math.random() * 0.55;

      meteors.push({
        x: startX,
        y: startY,
        vx: Math.cos(angle) * velocity,
        vy: Math.sin(angle) * velocity,
        length: 95 + Math.random() * 130,
        age: 0,
        life,
        width: 1 + Math.random() * 0.8
      });

      nextMeteorAt = now + 3200 + Math.random() * 5400;
    }

    function resize() {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      starfieldCanvas.width = Math.round(width * dpr);
      starfieldCanvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      createStars();
      createNebulae();
      if (prefersReducedMotion) drawFrame(0, 0);
    }

    function drawFrame(timeSec, dt) {
      ctx.fillStyle = "#000000";
      ctx.fillRect(0, 0, width, height);

      // Subtle drifting monochrome cosmic dust / nebula haze
      if (enableNebula) {
        const baseDim = Math.max(width, height);
        for (let i = 0; i < nebulae.length; i++) {
          const n = nebulae[i];
          const cx = width * n.rx + Math.sin(timeSec * 0.08 + n.driftPhase) * 28 - currentPx * 10;
          const cy = height * n.ry + Math.cos(timeSec * 0.06 + n.driftPhase) * 22 - currentPy * 10;
          const r = baseDim * n.radiusFrac;
          const grad = ctx.createRadialGradient(cx, cy, 0, cx, cy, r);
          grad.addColorStop(0, `rgba(255, 255, 255, ${n.alpha})`);
          grad.addColorStop(0.45, `rgba(205, 210, 220, ${n.alpha * 0.35})`);
          grad.addColorStop(1, "rgba(0, 0, 0, 0)");
          ctx.fillStyle = grad;
          ctx.fillRect(0, 0, width, height);
        }
      }

      // Smooth parallax interpolation
      if (enableParallax && dt > 0) {
        const ease = 1 - Math.exp(-dt * 3.2);
        currentPx += (targetPx - currentPx) * ease;
        currentPy += (targetPy - currentPy) * ease;
      }

      // Warp speed envelope (only active briefly when triggered by easter egg)
      const nowMs = timeSec * 1000;
      const warpTarget = !prefersReducedMotion && nowMs < warpUntil
        ? Math.min(1, (warpUntil - nowMs) / Math.max(400, warpDuration * 0.45))
        : 0;
      if (dt > 0) {
        const warpEase = warpTarget > warpBoost ? 1 - Math.exp(-dt * 9) : 1 - Math.exp(-dt * 2.8);
        warpBoost += (warpTarget - warpBoost) * warpEase;
        if (warpBoost < 0.004 && warpTarget === 0) warpBoost = 0;
      }
      const frameSpeed = 1 + warpBoost * 11;

      // Stars
      for (let i = 0; i < stars.length; i++) {
        const s = stars[i];
        if (!prefersReducedMotion && dt > 0) {
          s.x -= s.driftX * frameSpeed * dt;
          s.y += s.driftY * frameSpeed * dt;
          if (s.x < -8) s.x = width + 8;
          if (s.y > height + 8) s.y = -8;
        }

        const twinkle = prefersReducedMotion
          ? 1
          : 0.62 + 0.38 * Math.sin(timeSec * s.twinkleSpeed + s.twinklePhase);
        const alpha = Math.min(1, s.baseAlpha * (twinkle + warpBoost * 0.25));

        const drawX = s.x - currentPx * (s.depth * 24);
        const drawY = s.y - currentPy * (s.depth * 24);

        // Wrap parallax overflow cleanly
        const px = ((drawX % (width + 48)) + (width + 48)) % (width + 48) - 24;
        const py = ((drawY % (height + 48)) + (height + 48)) % (height + 48) - 24;

        if (warpBoost > 0.04) {
          const mag = Math.hypot(s.driftX, s.driftY) || 1;
          const streak = warpBoost * s.depth * 26;
          const sx = px + (s.driftX / mag) * streak;
          const sy = py - (s.driftY / mag) * streak;
          const sg = ctx.createLinearGradient(px, py, sx, sy);
          sg.addColorStop(0, `rgba(255, 255, 255, ${Math.min(1, alpha * 0.9)})`);
          sg.addColorStop(1, "rgba(255, 255, 255, 0)");
          ctx.strokeStyle = sg;
          ctx.lineWidth = Math.max(0.75, s.size * 0.9);
          ctx.lineCap = "round";
          ctx.beginPath();
          ctx.moveTo(px, py);
          ctx.lineTo(sx, sy);
          ctx.stroke();
        }

        if (s.halo) {
          const haloR = s.size * 4.2;
          const halo = ctx.createRadialGradient(px, py, 0, px, py, haloR);
          halo.addColorStop(0, `rgba(255, 255, 255, ${alpha * 0.35})`);
          halo.addColorStop(1, "rgba(255, 255, 255, 0)");
          ctx.fillStyle = halo;
          ctx.beginPath();
          ctx.arc(px, py, haloR, 0, Math.PI * 2);
          ctx.fill();
        }

        ctx.fillStyle = `rgba(255, 255, 255, ${alpha})`;
        ctx.beginPath();
        ctx.arc(px, py, s.size, 0, Math.PI * 2);
        ctx.fill();
      }

      // Shooting stars
      if (enableShooting && dt > 0) {
        if (nowMs >= nextMeteorAt) {
          spawnMeteor(nowMs);
        }

        for (let i = meteors.length - 1; i >= 0; i--) {
          const m = meteors[i];
          m.age += dt;
          if (m.age >= m.life) {
            meteors.splice(i, 1);
            continue;
          }

          m.x += m.vx * dt;
          m.y += m.vy * dt;

          const progress = m.age / m.life;
          const fade = Math.sin(progress * Math.PI);
          const mag = Math.hypot(m.vx, m.vy);
          const tailX = m.x - (m.vx / mag) * m.length;
          const tailY = m.y - (m.vy / mag) * m.length;

          const grad = ctx.createLinearGradient(m.x, m.y, tailX, tailY);
          grad.addColorStop(0, `rgba(255, 255, 255, ${0.9 * fade})`);
          grad.addColorStop(0.25, `rgba(255, 255, 255, ${0.42 * fade})`);
          grad.addColorStop(1, "rgba(255, 255, 255, 0)");

          ctx.strokeStyle = grad;
          ctx.lineWidth = m.width;
          ctx.lineCap = "round";
          ctx.beginPath();
          ctx.moveTo(m.x, m.y);
          ctx.lineTo(tailX, tailY);
          ctx.stroke();

          ctx.fillStyle = `rgba(255, 255, 255, ${0.95 * fade})`;
          ctx.beginPath();
          ctx.arc(m.x, m.y, m.width * 1.15, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    }

    function loop(now) {
      if (stopped) return;
      const dt = lastTime ? Math.min(0.05, (now - lastTime) / 1000) : 0.016;
      lastTime = now;
      drawFrame(now / 1000, dt);
      rafId = requestAnimationFrame(loop);
    }

    function onPointerMove(e) {
      if (!enableParallax || e.pointerType === "touch") return;
      targetPx = (e.clientX / Math.max(1, width) - 0.5) * 2;
      targetPy = (e.clientY / Math.max(1, height) - 0.5) * 2;
    }

    function onPointerLeave() {
      targetPx = 0;
      targetPy = 0;
    }

    function onVisibilityChange() {
      if (document.hidden) {
        if (rafId) {
          cancelAnimationFrame(rafId);
          rafId = null;
        }
        lastTime = 0;
      } else if (!stopped && !prefersReducedMotion && !rafId) {
        rafId = requestAnimationFrame(loop);
      }
    }

    let resizeTimer = null;
    function onResize() {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(resize, 120);
    }

    resize();
    window.addEventListener("resize", onResize);
    if (enableParallax) {
      window.addEventListener("pointermove", onPointerMove, { passive: true });
      document.addEventListener("mouseleave", onPointerLeave);
    }

    if (!prefersReducedMotion) {
      nextMeteorAt = performance.now() + 2000 + Math.random() * 2400;
      document.addEventListener("visibilitychange", onVisibilityChange);
      rafId = requestAnimationFrame(loop);
    }

    function triggerMeteors(count = 5) {
      if (stopped || prefersReducedMotion || spaceCfg.shootingStars === false) return false;
      const total = Math.min(12, Math.max(1, count));
      for (let i = 0; i < total; i++) {
        const delay = i * (180 + Math.random() * 140);
        const timer = setTimeout(() => {
          if (!stopped && !document.hidden) {
            spawnMeteor(performance.now());
          }
        }, delay);
        burstTimers.push(timer);
      }
      return true;
    }

    function triggerWarp(durationMs = 3200, meteorCount = 7) {
      if (stopped || prefersReducedMotion) return false;
      warpDuration = Math.max(1200, durationMs);
      warpUntil = performance.now() + warpDuration;
      if (meteorCount > 0) triggerMeteors(meteorCount);
      return true;
    }

    return {
      stop: () => {
        stopped = true;
        burstTimers.forEach((t) => clearTimeout(t));
        burstTimers = [];
        if (rafId) cancelAnimationFrame(rafId);
        window.removeEventListener("resize", onResize);
        window.removeEventListener("pointermove", onPointerMove);
        document.removeEventListener("mouseleave", onPointerLeave);
        document.removeEventListener("visibilitychange", onVisibilityChange);
        starfieldCanvas.classList.add("is-hidden");
      },
      warp: triggerWarp,
      meteors: triggerMeteors
    };
  }

  const starfield = initStarfield();

  // Toast helper
  let toastTimer = null;
  function showToast(message) {
    toastEl.textContent = message;
    toastEl.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.classList.remove("is-visible");
    }, 1800);
  }

  // Clipboard helper
  async function copyText(text) {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
        return true;
      }
    } catch (_) {
      // Fallback below
    }

    try {
      const textarea = document.createElement("textarea");
      textarea.value = text;
      textarea.setAttribute("readonly", "");
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      const ok = document.execCommand("copy");
      document.body.removeChild(textarea);
      return ok;
    } catch (_) {
      return false;
    }
  }

  function createIconSvg(name, cls) {
    const markup = ICONS[name] || ICONS.github;
    return `<svg class="${cls}" viewBox="0 0 24 24" aria-hidden="true">${markup}</svg>`;
  }

  function isItemVisible(item) {
    if (item.type === "copy") {
      return typeof item.value === "string" && item.value.trim() !== "";
    }
    return typeof item.url === "string" && item.url.trim() !== "";
  }

  function buildIconTile(item, delayMs) {
    const isCopy = item.type === "copy";
    const el = document.createElement(isCopy ? "button" : "a");
    el.className = "icon-tile";
    el.style.setProperty("--enter-delay", `${delayMs}ms`);
    const displayLabel = item.label || item.name;
    el.setAttribute("aria-label", `${item.name}${item.handle ? ` (${item.handle})` : ""}`);
    el.title = item.handle ? `${item.name} · ${item.handle}` : item.name;

    el.innerHTML = createIconSvg(item.icon, "service-icon");

    const labelEl = document.createElement("span");
    labelEl.className = "icon-label";
    labelEl.textContent = displayLabel;
    el.appendChild(labelEl);

    if (item.badge) {
      const badge = document.createElement("span");
      badge.className = "icon-badge";
      badge.textContent = item.badge;
      badge.setAttribute("aria-hidden", "true");
      el.appendChild(badge);
    }

    if (isCopy) {
      el.type = "button";
      const corner = document.createElement("span");
      corner.className = "copy-corner";
      corner.innerHTML = COPY_ICON;
      el.appendChild(corner);

      let resetTimer = null;
      el.addEventListener("click", async () => {
        const ok = await copyText(item.value);
        if (ok) {
          el.classList.add("is-copied");
          labelEl.textContent = cfg.ui.copiedText;
          corner.innerHTML = CHECK_ICON;
          showToast(cfg.ui.copiedText);
          clearTimeout(resetTimer);
          resetTimer = setTimeout(() => {
            el.classList.remove("is-copied");
            labelEl.textContent = displayLabel;
            corner.innerHTML = COPY_ICON;
          }, 1800);
        } else {
          showToast(cfg.ui.copyErrorText);
        }
      });
    } else {
      el.href = item.url;
      el.target = "_blank";
      el.rel = "noopener noreferrer";
    }

    return el;
  }

  function buildCard(item, delayMs) {
    const isCopy = item.type === "copy";
    const el = document.createElement(isCopy ? "button" : "a");
    el.className = `link-card ${isCopy ? "is-copy" : "is-link"}`;
    el.style.setProperty("--enter-delay", `${delayMs}ms`);

    el.innerHTML = createIconSvg(item.icon, "service-icon");

    const meta = document.createElement("span");
    meta.className = "card-meta";

    const primary = document.createElement("span");
    primary.className = "card-primary";

    const secondary = document.createElement("span");
    secondary.className = "card-secondary";

    const action = document.createElement("span");
    action.className = "card-action";

    if (isCopy) {
      el.type = "button";
      el.setAttribute("aria-label", `Copy ${item.name}: ${item.value}`);
      el.title = `Click to copy ${item.value}`;
      secondary.textContent = item.name;
      primary.textContent = item.value;
      meta.append(secondary, primary);
      action.innerHTML = COPY_ICON;
      el.append(meta, action);

      let resetTimer = null;
      el.addEventListener("click", async () => {
        const ok = await copyText(item.value);
        if (ok) {
          el.classList.add("is-copied");
          secondary.textContent = cfg.ui.copiedText;
          action.innerHTML = CHECK_ICON;
          showToast(cfg.ui.copiedText);
          clearTimeout(resetTimer);
          resetTimer = setTimeout(() => {
            el.classList.remove("is-copied");
            secondary.textContent = item.name;
            action.innerHTML = COPY_ICON;
          }, 1800);
        } else {
          showToast(cfg.ui.copyErrorText);
        }
      });
    } else {
      el.href = item.url;
      el.target = "_blank";
      el.rel = "noopener noreferrer";
      el.setAttribute("aria-label", `${item.name}${item.handle ? ` (${item.handle})` : ""}`);
      el.title = item.handle ? `${item.name} · ${item.handle}` : item.name;
      primary.textContent = item.name;
      meta.appendChild(primary);
      if (item.handle) {
        secondary.textContent = item.handle;
        meta.appendChild(secondary);
      }
      action.innerHTML = EXT_ICON;
      el.append(meta, action);
    }

    return el;
  }

  // Render categories
  let runningDelay = 160;
  (cfg.categories || []).forEach((category) => {
    const visibleItems = (category.items || []).filter(isItemVisible);
    if (visibleItems.length === 0) return;

    const section = document.createElement("section");
    section.className = "category reveal";
    section.id = `category-${category.id}`;
    section.style.setProperty("--delay", `${runningDelay}ms`);
    section.setAttribute("aria-labelledby", `heading-${category.id}`);

    const header = document.createElement("div");
    header.className = "category-header";
    header.innerHTML = '<span class="category-line" aria-hidden="true"></span>';

    const title = document.createElement("h2");
    title.className = "category-title";
    title.id = `heading-${category.id}`;
    title.textContent = category.title;

    const rightLine = document.createElement("span");
    rightLine.className = "category-line";
    rightLine.setAttribute("aria-hidden", "true");

    header.append(title, rightLine);

    const isIconLayout = category.layout === "icons";
    const grid = document.createElement(isIconLayout ? "nav" : "div");
    grid.className = isIconLayout ? "grid-icons" : "grid-cards";
    if (isIconLayout) {
      grid.setAttribute("aria-label", category.title);
      if (cfg.ui.showIconLabels === false) {
        grid.classList.add("is-icon-only");
      }
    }

    visibleItems.forEach((item, idx) => {
      const itemDelay = runningDelay + 40 + idx * 28;
      grid.appendChild(isIconLayout ? buildIconTile(item, itemDelay) : buildCard(item, itemDelay));
    });

    section.append(header, grid);
    categoriesRoot.appendChild(section);
    runningDelay += 140;
  });

  // Optional video setup (only runs when media.video is set in config.js; otherwise starfield runs cleanly)
  const videoSrc = (cfg.media.video || "").trim();
  if (videoSrc) {
    bgVideo.addEventListener("canplay", () => {
      bgVideo.classList.add("is-ready");
      if (starfield) starfield.stop();
    });
    bgVideo.addEventListener("error", () => {
      bgVideo.classList.add("is-hidden");
    });
    bgVideo.src = videoSrc;
    bgVideo.play().catch(() => {});
  } else {
    bgVideo.classList.add("is-hidden");
  }

  // Audio setup (tries immediate playback; unlocks on first click if browser blocks autoplay)
  const initialPct = Math.round(Math.min(1, Math.max(0, cfg.media.defaultVolume ?? 0.3)) * 100);
  let lastNonZeroPct = initialPct > 0 ? initialPct : 30;
  let audioAvailable = Boolean((cfg.media.audio || "").trim());
  let userPaused = false;
  let autoplayBlocked = false;

  function removeUnlockListeners() {
    document.removeEventListener("pointerdown", unlockAudioOnGesture);
    document.removeEventListener("keydown", unlockAudioOnGesture);
  }

  function updateAudioUI() {
    if (!audioAvailable) return;
    const effective = bgAudio.muted ? 0 : Math.round(bgAudio.volume * 100);
    volumeSlider.value = String(effective);
    volumeSlider.style.setProperty("--vol", `${effective}%`);
    volumeValue.textContent = `${effective}%`;

    const isPlaying = !bgAudio.paused && !bgAudio.muted && effective > 0;
    audioControl.classList.toggle("is-playing", isPlaying);
    audioControl.classList.toggle("is-waiting", autoplayBlocked && bgAudio.paused && !userPaused);

    if (bgAudio.paused && !userPaused && autoplayBlocked) {
      volIcon.innerHTML = PLAY_ICON;
      muteBtn.setAttribute("aria-label", cfg.ui.playLabel);
      muteBtn.title = cfg.ui.playLabel;
    } else if (bgAudio.muted || effective === 0 || bgAudio.paused) {
      volIcon.innerHTML = VOL_MUTE;
      muteBtn.setAttribute("aria-label", cfg.ui.unmuteLabel);
      muteBtn.title = cfg.ui.unmuteLabel;
    } else if (effective < 50) {
      volIcon.innerHTML = VOL_LOW;
      muteBtn.setAttribute("aria-label", cfg.ui.muteLabel);
      muteBtn.title = cfg.ui.muteLabel;
    } else {
      volIcon.innerHTML = VOL_HIGH;
      muteBtn.setAttribute("aria-label", cfg.ui.muteLabel);
      muteBtn.title = cfg.ui.muteLabel;
    }
  }

  function disableAudioControl() {
    audioAvailable = false;
    removeUnlockListeners();
    audioControl.classList.remove("is-playing", "is-waiting");
    audioControl.classList.add("is-unavailable");
    muteBtn.disabled = true;
    volumeSlider.disabled = true;
    volumeValue.textContent = "—";
    volIcon.innerHTML = VOL_MUTE;
    muteBtn.title = cfg.ui.audioMissingText;
  }

  function tryStartAudio() {
    if (!audioAvailable || userPaused) return;
    bgAudio
      .play()
      .then(() => {
        autoplayBlocked = false;
        removeUnlockListeners();
        updateAudioUI();
      })
      .catch(() => {
        autoplayBlocked = true;
        updateAudioUI();
      });
  }

  const eggCfg = cfg.easterEggs || {};
  const editableBioEnabled = eggCfg.enabled === true;

  function unlockAudioOnGesture(event) {
    if (!audioAvailable || userPaused) return;
    if (event.target && event.target.closest && event.target.closest("#audio-control")) return;
    if (editableBioEnabled) {
      if (event.type === "pointerdown" && event.target && event.target.closest && event.target.closest(".bio")) {
        return;
      }
      if (event.type === "keydown") {
        const tag = (event.target && event.target.tagName) ? event.target.tagName.toLowerCase() : "";
        const isBioTarget = event.target && event.target.closest && event.target.closest(".bio");
        if (isBioTarget || tag === "input" || tag === "textarea") return;
        const isTypingKey =
          !event.ctrlKey && !event.metaKey && !event.altKey &&
          (event.key.length === 1 || event.key === "Backspace" || event.key === "Delete" || event.key === "Enter" || event.key === "Escape");
        if (isTypingKey && eggCfg.allowTypingOnLoad !== false && tag !== "a" && tag !== "button") {
          return;
        }
      }
    }
    tryStartAudio();
  }

  bgAudio.volume = initialPct / 100;

  if (audioAvailable) {
    bgAudio.addEventListener("error", disableAudioControl);
    bgAudio.addEventListener("play", updateAudioUI);
    bgAudio.addEventListener("pause", updateAudioUI);
    bgAudio.src = cfg.media.audio;
    updateAudioUI();
    tryStartAudio();
    document.addEventListener("pointerdown", unlockAudioOnGesture);
    document.addEventListener("keydown", unlockAudioOnGesture);
  } else {
    disableAudioControl();
  }

  muteBtn.addEventListener("click", () => {
    if (!audioAvailable) return;
    if (bgAudio.paused || bgAudio.muted || bgAudio.volume === 0) {
      userPaused = false;
      autoplayBlocked = false;
      bgAudio.muted = false;
      if (bgAudio.volume === 0) bgAudio.volume = lastNonZeroPct / 100;
      removeUnlockListeners();
      bgAudio.play().catch(() => {});
    } else {
      const currentPct = Math.round(bgAudio.volume * 100);
      if (currentPct > 0) lastNonZeroPct = currentPct;
      userPaused = true;
      bgAudio.muted = true;
      bgAudio.pause();
    }
    updateAudioUI();
  });

  volumeSlider.addEventListener("input", () => {
    if (!audioAvailable) return;
    const pct = Number(volumeSlider.value);
    bgAudio.volume = pct / 100;
    if (pct === 0) {
      bgAudio.muted = true;
    } else {
      lastNonZeroPct = pct;
      bgAudio.muted = false;
      userPaused = false;
      if (bgAudio.paused) {
        autoplayBlocked = false;
        removeUnlockListeners();
        bgAudio.play().catch(() => {});
      }
    }
    updateAudioUI();
  });

  // Typewriter animation
  const defaultBio = String(cfg.profile.bio || "");
  let typewriterTimer = null;
  let typewriterDone = false;

  function finishTypewriterImmediately() {
    if (typewriterTimer) {
      clearTimeout(typewriterTimer);
      typewriterTimer = null;
    }
    if (!typewriterDone) {
      profileBio.textContent = defaultBio;
      typewriterDone = true;
      if (cursorEl) cursorEl.classList.add("is-done");
    }
  }

  function startTypewriter(text) {
    if (prefersReducedMotion) {
      profileBio.textContent = text;
      typewriterDone = true;
      return;
    }

    profileBio.textContent = "";
    let idx = 0;

    function tick() {
      if (typewriterDone) return;
      if (idx < text.length) {
        profileBio.textContent += text.charAt(idx);
        idx += 1;
        typewriterTimer = setTimeout(tick, 90);
      } else {
        typewriterTimer = null;
        typewriterDone = true;
        if (cursorEl) cursorEl.classList.add("is-done");
      }
    }

    typewriterTimer = setTimeout(tick, 220);
  }

  // ---------- Editable Bio Easter Egg ----------
  function initEditableBio() {
    if (!editableBioEnabled) return;

    const maxLen = Math.max(8, Math.min(48, Number(eggCfg.maxLength) || 28));
    const emptyResetDelay = Math.max(600, Number(eggCfg.emptyResetDelay) || 2400);
    const triggers = eggCfg.triggers || {};
    const sixSevenToasts =
      (triggers.sixSeven && Array.isArray(triggers.sixSeven.toasts) && triggers.sixSeven.toasts.length > 0)
        ? triggers.sixSeven.toasts
        : ["6-7 🤷"];

    bioContainer.classList.add("is-editable");
    profileBio.setAttribute("contenteditable", "true");
    profileBio.setAttribute("role", "textbox");
    profileBio.setAttribute("aria-label", defaultBio);
    profileBio.setAttribute("spellcheck", "false");
    profileBio.setAttribute("autocapitalize", "off");
    profileBio.setAttribute("autocomplete", "off");
    profileBio.setAttribute("autocorrect", "off");
    profileBio.setAttribute("enterkeyhint", "done");

    let emptyTimer = null;
    let typingTimer = null;
    let effectTimer = null;
    let bufferResetTimer = null;
    let typedBuffer = "";
    let sixSevenCount = 0;
    let lastFire = { id: "", at: 0 };

    function sanitizeText(raw) {
      return String(raw || "").replace(/[\r\n]+/g, " ").slice(0, maxLen);
    }

    function placeCaretAtEnd(el) {
      try {
        const range = document.createRange();
        const sel = window.getSelection();
        range.selectNodeContents(el);
        range.collapse(false);
        sel.removeAllRanges();
        sel.addRange(range);
      } catch (_) {}
    }

    function triggerBioEffect(cls, durationMs) {
      bioContainer.classList.remove("is-meme-67", "is-easter-flash");
      void bioContainer.offsetWidth;
      bioContainer.classList.add(cls);
      clearTimeout(effectTimer);
      effectTimer = setTimeout(() => {
        bioContainer.classList.remove(cls);
      }, durationMs);
    }

    function markTypingBriefly() {
      bioContainer.classList.add("is-typing");
      clearTimeout(typingTimer);
      typingTimer = setTimeout(() => {
        bioContainer.classList.remove("is-typing");
      }, 650);
    }

    function scheduleEmptyReset() {
      clearTimeout(emptyTimer);
      if (profileBio.textContent.trim() === "" && document.activeElement !== profileBio) {
        emptyTimer = setTimeout(() => {
          if (profileBio.textContent.trim() === "" && document.activeElement !== profileBio) {
            profileBio.textContent = defaultBio;
            typedBuffer = "";
            if (cursorEl) cursorEl.classList.add("is-done");
          }
        }, emptyResetDelay);
      }
    }

    function resetToDefault(showResetToast) {
      finishTypewriterImmediately();
      clearTimeout(emptyTimer);
      profileBio.textContent = defaultBio;
      typedBuffer = "";
      if (document.activeElement === profileBio) {
        profileBio.blur();
      }
      if (showResetToast && eggCfg.resetToast) {
        showToast(eggCfg.resetToast);
      }
    }

    function pushTypedBuffer(chunk) {
      typedBuffer = (typedBuffer + chunk.toLowerCase()).slice(-24);
      clearTimeout(bufferResetTimer);
      bufferResetTimer = setTimeout(() => {
        typedBuffer = "";
      }, 2800);
    }

    function fireTrigger(id, isEnter) {
      const now = Date.now();
      if (!isEnter && lastFire.id === id && now - lastFire.at < 1500) {
        return true;
      }
      lastFire = { id, at: now };

      if (id === "sixSeven") {
        const msg = sixSevenToasts[sixSevenCount % sixSevenToasts.length];
        sixSevenCount += 1;
        showToast(msg);
        triggerBioEffect("is-meme-67", 1200);
        if (starfield) starfield.meteors(2);
        return true;
      }

      if (id === "wysi") {
        showToast((triggers.wysi && triggers.wysi.toast) || "WYSI");
        triggerBioEffect("is-easter-flash", 700);
        return true;
      }

      if (id === "warp") {
        const dur = (triggers.warp && Number(triggers.warp.durationMs)) || 3200;
        const count = (triggers.warp && Number(triggers.warp.meteors)) || 7;
        const ran = starfield ? starfield.warp(dur, count) : false;
        showToast(
          ran
            ? ((triggers.warp && triggers.warp.toast) || "warp engaged")
            : (eggCfg.reducedMotionWarpToast || "warp skipped (reduced motion)")
        );
        triggerBioEffect("is-easter-flash", 700);
        return true;
      }

      if (id === "sudo") {
        showToast((triggers.sudo && triggers.sudo.toast) || "nice try");
        triggerBioEffect("is-easter-flash", 700);
        return true;
      }

      if (id === "help") {
        showToast((triggers.help && triggers.help.toast) || "no commands here");
        triggerBioEffect("is-easter-flash", 700);
        return true;
      }

      return false;
    }

    function matchTriggers(fullText, buffer, isEnter) {
      const fullNorm = fullText.trim().toLowerCase();
      const bufNorm = buffer.trim().toLowerCase();
      const candidates = isEnter ? [fullNorm] : [fullNorm, bufNorm];

      for (let i = 0; i < candidates.length; i++) {
        const s = candidates[i];
        if (!s) continue;
        if (triggers.sixSeven !== false && (/(?:^|\D)6[\s-]?7$/.test(s) || /(?:^|[^a-z])six[\s-]?seven$/.test(s))) {
          return fireTrigger("sixSeven", isEnter);
        }
        if (triggers.wysi !== false && (/(?:^|\D)727$/.test(s) || /(?:^|[^a-z])osu!?$/.test(s))) {
          return fireTrigger("wysi", isEnter);
        }
        if (triggers.warp !== false && /(?:^|[^a-z])(warp|hyper|space)$/.test(s)) {
          return fireTrigger("warp", isEnter);
        }
        if (triggers.sudo !== false && /(?:^|[^a-z])(sudo|admin|itsmarq)$/.test(s)) {
          return fireTrigger("sudo", isEnter);
        }
        if (triggers.help !== false && /(?:^|[^a-z])help$/.test(s)) {
          return fireTrigger("help", isEnter);
        }
      }
      return false;
    }

    function handleEnter(blurAfter) {
      finishTypewriterImmediately();
      const current = profileBio.textContent.trim();
      if (!current) {
        resetToDefault(false);
        return;
      }
      const matched = matchTriggers(current, typedBuffer, true);
      if (!matched && eggCfg.enterToast) {
        showToast(eggCfg.enterToast);
        triggerBioEffect("is-easter-flash", 550);
      }
      if (blurAfter && document.activeElement === profileBio) {
        profileBio.blur();
      }
    }

    // Focus / tap on the bio (works on mobile & desktop)
    bioContainer.addEventListener("pointerdown", () => {
      finishTypewriterImmediately();
    });

    profileBio.addEventListener("focus", () => {
      finishTypewriterImmediately();
      clearTimeout(emptyTimer);
      bioContainer.classList.add("is-focused");
    });

    profileBio.addEventListener("blur", () => {
      bioContainer.classList.remove("is-focused", "is-typing");
      const clean = sanitizeText(profileBio.textContent);
      if (profileBio.textContent !== clean) {
        profileBio.textContent = clean;
      }
      scheduleEmptyReset();
    });

    profileBio.addEventListener("paste", (e) => {
      e.preventDefault();
      finishTypewriterImmediately();
      const text = (e.clipboardData || window.clipboardData).getData("text/plain") || "";
      const cleanPaste = text.replace(/[\r\n]+/g, " ");
      const remaining = maxLen - profileBio.textContent.length;
      if (remaining <= 0) return;
      const insert = cleanPaste.slice(0, remaining);
      if (!insert) return;
      try {
        document.execCommand("insertText", false, insert);
      } catch (_) {
        profileBio.textContent = sanitizeText(profileBio.textContent + insert);
        placeCaretAtEnd(profileBio);
      }
      pushTypedBuffer(insert);
      matchTriggers(profileBio.textContent, typedBuffer, false);
    });

    profileBio.addEventListener("keydown", (e) => {
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      if (e.key === "Enter") {
        e.preventDefault();
        handleEnter(true);
        return;
      }
      if (e.key === "Escape") {
        e.preventDefault();
        resetToDefault(true);
        return;
      }
      if (e.key === "Backspace" || e.key === "Delete") {
        typedBuffer = "";
        return;
      }
      if (e.key.length === 1) {
        const sel = window.getSelection();
        const hasSelection = sel && !sel.isCollapsed;
        if (!hasSelection && profileBio.textContent.length >= maxLen) {
          e.preventDefault();
        }
      }
    });

    profileBio.addEventListener("input", (e) => {
      finishTypewriterImmediately();
      const raw = profileBio.textContent;
      const clean = sanitizeText(raw);
      if (raw !== clean) {
        profileBio.textContent = clean;
        placeCaretAtEnd(profileBio);
      }
      if (e.inputType && e.inputType.startsWith("delete")) {
        typedBuffer = "";
      } else if (e.data) {
        pushTypedBuffer(e.data);
      } else {
        typedBuffer = clean.slice(-24).toLowerCase();
      }
      matchTriggers(clean, typedBuffer, false);
    });

    // Desktop shortcut: allow typing/backspacing immediately without clicking the bio first
    if (eggCfg.allowTypingOnLoad !== false) {
      document.addEventListener("keydown", (e) => {
        if (e.defaultPrevented || e.ctrlKey || e.metaKey || e.altKey) return;
        if (document.activeElement === profileBio) return;

        const target = e.target;
        const tag = target && target.tagName ? target.tagName.toLowerCase() : "";
        if (tag === "input" || tag === "textarea" || tag === "select" || (target && target.isContentEditable)) {
          return;
        }
        // Keep keyboard accessibility on links and buttons intact
        if ((tag === "a" || tag === "button") && (e.key === " " || e.key === "Enter")) {
          return;
        }

        if (e.key === "Escape") {
          if (profileBio.textContent !== defaultBio) {
            e.preventDefault();
            resetToDefault(true);
          }
          return;
        }

        if (e.key === "Enter") {
          if (profileBio.textContent !== defaultBio || typedBuffer.length > 0) {
            e.preventDefault();
            handleEnter(false);
          }
          return;
        }

        if (e.key === "Backspace") {
          e.preventDefault();
          finishTypewriterImmediately();
          profileBio.textContent = profileBio.textContent.slice(0, -1);
          typedBuffer = "";
          markTypingBriefly();
          scheduleEmptyReset();
          return;
        }

        if (e.key.length === 1) {
          if (e.key === " " && !typewriterDone) return;
          e.preventDefault();
          finishTypewriterImmediately();
          if (profileBio.textContent.length < maxLen) {
            profileBio.textContent += e.key;
          }
          pushTypedBuffer(e.key);
          markTypingBriefly();
          scheduleEmptyReset();
          matchTriggers(profileBio.textContent, typedBuffer, false);
        }
      });
    }
  }

  // Trigger entrance immediately on load
  requestAnimationFrame(() => {
    document.body.classList.add("is-ready");
    startTypewriter(defaultBio);
    initEditableBio();
  });
})();
