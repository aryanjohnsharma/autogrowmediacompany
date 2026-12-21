import React, { useCallback, useEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { getCalApi } from '@calcom/embed-react';
import { HugeiconsIcon } from '@hugeicons/react';
import { ArrowUpRight01Icon, PlayIcon } from '@hugeicons/core-free-icons';
import { ClientShowcasePage } from './components/ClientShowcasePage';
import { FaqSection } from './components/FaqSection';
import { FooterGlow } from './components/FooterGlow';
import CardNav from './components/CardNav';
import { RimButton } from './components/rim-button';
import PixelCard from './components/PixelCard';
import { HeroVideoMarquee } from './components/HeroVideoMarquee';
import { WorkVideoGrid } from './components/WorkVideoGrid';
import { WorkGraphicsGrid } from './components/WorkGraphicsGrid';
import { WorkWebGrid } from './components/WorkWebGrid';
import { PageLoader } from './components/PageLoader';
import './styles.css';

const makeIcon = icon => function SiteIcon({ size = 16, strokeWidth = 1.7, fill, ...props }) {
  return <HugeiconsIcon icon={icon} size={size} strokeWidth={strokeWidth} {...props} />;
};
const ArrowUpRight = makeIcon(ArrowUpRight01Icon);
const Play = makeIcon(PlayIcon);
const CAL_BOOKING_LINK = 'autogrow-media-company-2qa4br/15min';
const CAL_NAMESPACE = '15min';
const CAL_CONFIG = '{"layout":"month_view","useSlotsViewOnSmallScreen":"true"}';
function CallCta({ label }) {
  return <RimButton withArrow aria-label={label} data-cal-namespace={CAL_NAMESPACE} data-cal-link={CAL_BOOKING_LINK} data-cal-config={CAL_CONFIG}>{label}</RimButton>;
}

const workCategories = [
  {
    id: 'Video',
    label: 'Video',
    priority: true,
    subsections: [
      {
        title: 'Talking Head',
        items: [
          {
            id: 'v-th-1',
            provider: 'vimeo',
            videoId: '1251955180',
            thumb: 'https://i.vimeocdn.com/video/2232958999-980489bbf843c979c4eb4bdba711c59d7e06bd593f5828b1b5198fb2b2cd9796-d_640',
            kind: 'portrait',
            vibe: 'Sunlit Kinetic',
            ariaLabel: 'Sunlit Kinetic — Waterfront Talking Head',
          },
          {
            id: 'v-th-2',
            provider: 'youtube',
            videoId: 'SS_YSWoF_Tk',
            si: '80qUSwMYzYgK76ou',
            kind: 'portrait',
            vibe: 'Casual Founder',
            ariaLabel: 'Casual Founder — ExtraShot NYC',
          },
          {
            id: 'v-th-3',
            provider: 'youtube',
            videoId: 'ALW8GWGObnY',
            si: 'dMK04jltkfFzBRif',
            kind: 'portrait',
            vibe: 'Raw BTS',
            ariaLabel: 'Raw BTS — ExtraShot NYC',
          },
          {
            id: 'v-th-4',
            provider: 'youtube',
            videoId: 'LrDubSFcWcg',
            si: 'lrN3UF1A80B8hl5V',
            kind: 'portrait',
            vibe: 'Studio Authority',
            ariaLabel: 'Studio Authority — ExtraShot NYC',
          },
          {
            id: 'v-th-5',
            provider: 'youtube',
            videoId: 'HDo6fDshSUQ',
            si: 'FcNUdtLijGrdHw8i',
            kind: 'portrait',
            vibe: 'Motion Explainer',
            ariaLabel: 'Motion Explainer — ExtraShot NYC',
          },
          {
            id: 'v-th-6',
            provider: 'youtube',
            videoId: 'o6KY1mqkZA8',
            si: 'Sfyz7MW2amEXTHHt',
            kind: 'portrait',
            vibe: 'Cafe Unfiltered',
            ariaLabel: 'Cafe Unfiltered — ExtraShot NYC',
          },
        ],
      },
      {
        title: 'Cinematic & Creative',
        items: [
          {
            id: 'v-cc-1',
            provider: 'vimeo',
            videoId: '1251954984',
            hash: 'd521eefcbe',
            thumb: 'https://i.vimeocdn.com/video/2232958735-6ecfa69fe903f03a87ae57eb6de3764337b54836c7bbc33be1853b458fc1fe2b-d_640',
            kind: 'portrait',
            vibe: 'Moody Grit',
            ariaLabel: 'Moody Grit — Cinematic Training Reel',
          },
          {
            id: 'v-cc-2',
            provider: 'vimeo',
            videoId: '1251954741',
            hash: 'd15190001a',
            thumb: 'https://i.vimeocdn.com/video/2232958642-19573e21f20d61834433d0ac3635cc2589e3be29ba29f22d91842b7fe038e66f-d_640',
            kind: 'portrait',
            vibe: 'Golden Hour Drive',
            ariaLabel: 'Golden Hour Drive — Athlete Reel',
          },
          {
            id: 'v-cc-3',
            provider: 'vimeo',
            videoId: '1251954740',
            hash: 'b9482614f1',
            thumb: 'https://i.vimeocdn.com/video/2232958555-ade399e5d92f26e2213fbe455b73f21e41bab09c567e2af8d9e6d4afd0320262-d_640',
            kind: 'portrait',
            vibe: 'Raw Discipline',
            ariaLabel: 'Raw Discipline — Athlete Reel',
          },
          {
            id: 'v-cc-4',
            provider: 'youtube',
            videoId: '2XsObHTThZ8',
            si: 'BsurIqHbkq-ofcTn',
            kind: 'portrait',
            vibe: 'Monochrome Film',
            ariaLabel: 'Monochrome Film — The Futbolist FC',
          },
          {
            id: 'v-cc-5',
            provider: 'youtube',
            videoId: 'CMxuiduHZm4',
            si: 'bbOSebULQbpCSC14',
            kind: 'landscape',
            vibe: 'Nocturnal Cafe',
            ariaLabel: 'Nocturnal Cafe — Cinematic & Creative',
          },
          {
            id: 'v-cc-6',
            provider: 'youtube',
            videoId: 'DYwh-V2wqDY',
            si: 'DtttVOAYHlO3ibUC',
            kind: 'landscape',
            vibe: 'Midnight Ride',
            ariaLabel: 'Midnight Ride — Cinematic & Creative',
          },
          {
            id: 'v-cc-7',
            provider: 'youtube',
            videoId: '2b60cQr16A8',
            si: 'cK4siYHRZtVMLfcj',
            kind: 'landscape',
            vibe: 'Crimson Horizon',
            ariaLabel: 'Crimson Horizon — Cinematic & Creative',
          },
          {
            id: 'v-cc-8',
            provider: 'youtube',
            videoId: 'itiZG5onYck',
            si: 'KX5oSWil6IDun30F',
            kind: 'landscape',
            vibe: 'Floodlight Drama',
            ariaLabel: 'Floodlight Drama — Cinematic & Creative',
          },
          {
            id: 'v-cc-9',
            provider: 'youtube',
            videoId: 'Zka0YfwwqqM',
            si: 'O-ibFattt0amdum1',
            kind: 'portrait',
            vibe: 'F1 Velocity',
            ariaLabel: 'F1 Velocity — Cinematic & Creative',
          },
          {
            id: 'v-cc-10',
            provider: 'youtube',
            videoId: 'vqe0PBj9wwQ',
            si: 'LAaxWJtEsOaqHDTU',
            kind: 'landscape',
            vibe: 'Golden Silhouette',
            ariaLabel: 'Golden Silhouette — Cinematic & Creative',
          },
          {
            id: 'v-cc-11',
            provider: 'youtube',
            videoId: 'J0MOg0QSAhM',
            si: 'wuklOjAeFovrIoDn',
            kind: 'portrait',
            vibe: 'Shadow Study',
            ariaLabel: 'Shadow Study — Cinematic & Creative',
          },
          {
            id: 'v-cc-12',
            provider: 'youtube',
            videoId: 'rcsQvGAU5BM',
            si: 'Y-hd7nKewvELAYVp',
            kind: 'landscape',
            vibe: 'Action Sequence',
            ariaLabel: 'Action Sequence — Cinematic & Creative',
          },
          {
            id: 'v-cc-13',
            provider: 'youtube',
            videoId: 'YASPaxDjMDc',
            si: 'bPPM--4nsWrSl54p',
            kind: 'landscape',
            vibe: 'Night Court',
            ariaLabel: 'Night Court — Cinematic & Creative',
          },
          {
            id: 'v-cc-14',
            provider: 'youtube',
            videoId: 'zG9Th6Kajfo',
            si: 'BLU-CRoaHxicSCR3',
            kind: 'portrait',
            vibe: 'Festival Euphoria',
            ariaLabel: 'Festival Euphoria — Cinematic & Creative',
          },
        ],
      },
      {
        title: 'VSL & Commercial',
        items: [
          {
            id: 'v-vc-1',
            provider: 'vimeo',
            videoId: '1251955809',
            thumb: 'https://i.vimeocdn.com/video/2232959699-3907277944e80fe656f55a2ab99b5a9678f7b5fb9ba86b39a389ea94d60f6a70-d_640',
            kind: 'landscape',
            vibe: 'High-Tempo Teaser',
            ariaLabel: 'High-Tempo Teaser — Fast Cut Brand Teaser',
          },
          {
            id: 'v-vc-2',
            provider: 'vimeo',
            videoId: '1251955808',
            thumb: 'https://i.vimeocdn.com/video/2232959724-ab8c964fda4243a7f3cca8188b3682ab18f772056d651b2d2804f5a81169b028-d_640',
            kind: 'landscape',
            vibe: 'Executive VSL',
            ariaLabel: 'Executive VSL — Headlines Edit',
          },
        ],
      },
      {
        title: 'Podcast',
        items: [
          {
            id: 'v-sb-1',
            provider: 'vimeo',
            videoId: '1251955810',
            thumb: 'https://i.vimeocdn.com/video/2232959779-037bfa992f12b8b2b5b45aad92c8c77a29483b48bb8e669ba23d8a3e9bc87bb8-d_640',
            kind: 'portrait',
            vibe: 'Visual Storytelling',
            ariaLabel: 'Visual Storytelling — Podcast Clipping Edit',
          },
          {
            id: 'v-sb-2',
            provider: 'vimeo',
            videoId: '1251955176',
            thumb: 'https://i.vimeocdn.com/video/2232959112-66a8e8d56ed24835a970599fcaafca2495e46dd3ddf5684be1f99e153395e8e4-d_640',
            kind: 'portrait',
            vibe: 'Co-Founder Banter',
            ariaLabel: 'Co-Founder Banter — Conversation Edit',
          },
          {
            id: 'v-sb-3',
            provider: 'youtube',
            videoId: '12Ci9PLKNxI',
            si: 'xOV_eaTFD0aU_HA8',
            kind: 'portrait',
            vibe: 'Rooftop Dialogue',
            ariaLabel: 'Rooftop Dialogue — ExtraShot NYC',
          },
          {
            id: 'v-sb-4',
            provider: 'youtube',
            videoId: 'GPzjfi5jH04',
            si: '3H2Wbquzx6Dy3V4c',
            kind: 'portrait',
            vibe: 'Sunset Banter',
            ariaLabel: 'Sunset Banter — ExtraShot NYC',
          },
        ],
      },
    ],
  },
  {
    id: 'Graphics',
    label: 'Graphics',
    items: [
      { id: 'g-1', src: '/graphics examples/Graphics_PRTFLO (1).png', alt: 'AutoGrow Graphic Design 01' },
      { id: 'g-2', src: '/graphics examples/Graphics_PRTFLO (2).png', alt: 'AutoGrow Graphic Design 02' },
      { id: 'g-3', src: '/graphics examples/Graphics_PRTFLO (3).png', alt: 'AutoGrow Graphic Design 03' },
      { id: 'g-4', src: '/graphics examples/Graphics_PRTFLO (4).png', alt: 'AutoGrow Graphic Design 04' },
      { id: 'g-5', src: '/graphics examples/Graphics_PRTFLO (5).png', alt: 'AutoGrow Graphic Design 05' },
      { id: 'g-6', src: '/graphics examples/Graphics_PRTFLO (6).png', alt: 'AutoGrow Graphic Design 06' },
      { id: 'g-7', src: '/graphics examples/Graphics_PRTFLO (7).png', alt: 'AutoGrow Graphic Design 07' },
      { id: 'g-8', src: '/graphics examples/Graphics_PRTFLO (8).png', alt: 'AutoGrow Graphic Design 08' },
    ],
  },
  {
    id: 'Web Design',
    label: 'Web Design',
    items: [
      {
        id: 'w-srtsidecar',
        title: 'SRT Sidecar',
        domain: 'srtsidecar.vercel.app',
        url: 'https://srtsidecar.vercel.app/',
        src: '/web-design/srtsidecar.jpg',
      },
      {
        id: 'w-reyouth',
        title: 'The ReYouth Company',
        domain: 'reyouth.vercel.app',
        url: 'https://reyouth.vercel.app/',
        src: '/web-design/reyouth.jpg',
      },
      {
        id: 'w-krrishsharma',
        title: 'Krrish Sharma',
        domain: 'krrishsharma.vercel.app',
        url: 'https://krrishsharma.vercel.app/',
        src: '/web-design/krrishsharma.jpg',
      },
      {
        id: 'w-nda',
        title: 'Many more (NDA)',
        subtitle: 'Private client builds & custom web experiences',
        nda: true,
      },
    ],
  },
];

const allVideoThumbUrls = (workCategories.find(c => c.id === 'Video')?.subsections || [])
  .flatMap(sub => sub.items)
  .map(item => item.thumb || `https://i.ytimg.com/vi/${item.videoId}/hqdefault.jpg`);

const clientele = [
  {
    id: 'xaviertainment',
    name: 'Xavier Smith',
    background: 'Relationship Coach & Creator',
    avatar: '/clientele/xaviertainment.jpg',
    url: 'https://www.instagram.com/xaviertainment?knvt=MXRxcm1pNXEya2ZyMA==',
    videos: [
      { id: '2lyqwYAYBj4', si: 'jTIq5_sjynKYwAGp', title: 'Honest Conversations' },
      { id: 'sxNTATCqeTY', si: 'NvPhRUH1NbxE4Zqj', title: 'Modern Dating Reality' },
      { id: 'xg_H2JtoH2I', si: '05pC-_1T3Hkq-IqS', title: 'Relationship Perspective' },
      { id: 'jIeRU7Cw0fk', si: 'sRZXpnvKsHqzxdcv', title: 'Real Talk Cut' },
      { id: 'ki6og9kLdVY', si: 'AzKZiEShPmZdiWMV', title: 'Emotional Clarity' },
      { id: 'WMGns3QWUgE', si: 'G4Pao-M212y4zAJx', title: 'Connection & Trust' },
      { id: 'avLsbmwm0Bs', si: 'JLzNPU5OoH5BUNVC', title: 'Love Unfiltered' },
      { id: 'yNwuTUPkROQ', si: '_r1bqGGGdgk5oreP', title: 'Hard Truths' },
      { id: 'TZSSsY0w03Y', si: '1dVEn_4ayGpJrcVY', title: 'Coach’s Takeaway' },
    ],
  },
  {
    id: 'hardikbhattt',
    name: 'Harddik Hemansu Bhhatt',
    background: 'Pro Footballer, East Bengal FC',
    avatar: '/clientele/hardikbhattt.jpg',
    url: 'https://www.instagram.com/hardikbhattt?avpt=MWh3MWl2b3I4dmo4dA==',
    videos: [
      { id: 'UsSkVpGQU3Y', si: 'ilTJ1ee7syaFpv9d', title: 'Matchday Pulse' },
      { id: 'uaKIp3Sjh1I', si: 'x3C5LQTjDD0NNnQA', title: 'Training Ground Cut' },
      { id: 'nIgBR6ZmDZw', si: 'SU3w5Vr-jztIrUwz', title: 'Pitchside Story' },
      { id: '_c4ByjLoYe4', si: 'GsgsALaBM3XSFJcN', title: 'Inside the Camp' },
      { id: 'wZ80EzrSIhc', si: 'XKtmmC9OlFhQPpGW', title: 'Game Focus' },
      { id: 'HasfQzpSJ6A', si: 'pt5-jcSY5UCFa5C0', title: 'Recovery & Rhythm' },
      { id: 'wqp71k6uRoc', si: 'bweyK1VflWmdDulo', title: 'Player Spotlight' },
      { id: 'o2eP2ZHzbgQ', si: 'Q3L9DzoFHjsEn69a', title: 'Behind the Badge' },
      { id: 'YK4c-rOpfZk', si: 'klpMZO36XVhrUKfo', title: 'Session Highlights' },
      { id: '_4oHEBG9_9Q', si: 'lxBB_8SCbYAOjwmE', title: 'Full-Time Feature' },
    ],
  },
  {
    id: 'thefutbolistfc',
    name: 'The Futbolist FC',
    background: 'Pro Football Team for Free Agents',
    avatar: '/clientele/thefutbolistfc.jpg',
    url: 'https://www.instagram.com/thefutbolistfc?dmpr=M3ppZGs5dzZucXVr',
    videos: [
      { id: 'zp7oC4YIsdA', si: '1EVFVo98Rh4EturB', title: 'Club Introduction' },
      { id: 'Lf4V36j0Npc', si: 'esjSM7518RyFhFmr', title: 'Squad Session' },
      { id: '2XsObHTThZ8', si: 'BsurIqHbkq-ofcTn', title: 'Road to Pro' },
      { id: 'P3w79cUpQP0', si: 'EiC9b6Ck3jc8Xtao', title: 'Trial Day Cut' },
      { id: 'XCb9oAQ93xM', si: '2YUY7eLQ56dI-nGI', title: 'Locker Room Energy' },
      { id: '6VPKRpX2LDc', si: 'cdPtbgZxnT8YqPZi', title: 'Matchday Reel' },
    ],
  },
  {
    id: 'extrashotnyc',
    name: 'EXTRASHOT NYC',
    background: 'NYC Founder Media Series',
    avatar: '/clientele/extrashotnyc.jpg',
    url: 'https://www.instagram.com/extrashotnyc?dmpr=MWxjcHo5Ym1zenZ1eQ==',
    videos: [
      { id: 'SS_YSWoF_Tk', si: '80qUSwMYzYgK76ou', title: 'Founder Spotlight' },
      { id: 'ALW8GWGObnY', si: 'dMK04jltkfFzBRif', title: 'Behind the Build' },
      { id: '12Ci9PLKNxI', si: 'xOV_eaTFD0aU_HA8', title: 'City Conversations' },
      { id: 'o6KY1mqkZA8', si: 'Sfyz7MW2amEXTHHt', title: 'Startup Unfiltered' },
      { id: 'LrDubSFcWcg', si: 'lrN3UF1A80B8hl5V', title: 'Inside the Studio' },
      { id: 'HDo6fDshSUQ', si: 'FcNUdtLijGrdHw8i', title: 'Operator Notes' },
      { id: 'GPzjfi5jH04', si: '3H2Wbquzx6Dy3V4c', title: 'Founder Takeaway' },
      { id: 'd2RiHQzjVzQ', si: 'z1SLRBgxPkLIUb53', title: 'The Extra Shot' },
    ],
  },
];

const heroVideos = [
  { id: '1251955810', title: 'PODCAST CLIPPING 1', format: 'portrait', poster: 'https://i.vimeocdn.com/video/2232959779-037bfa992f12b8b2b5b45aad92c8c77a29483b48bb8e669ba23d8a3e9bc87bb8-d_640' },
  { id: '1251955809', title: 'Fast Cut Teaser', format: 'landscape', poster: 'https://i.vimeocdn.com/video/2232959699-3907277944e80fe656f55a2ab99b5a9678f7b5fb9ba86b39a389ea94d60f6a70-d_640' },
  { id: '1251955808', title: 'VSL 2', format: 'landscape', poster: 'https://i.vimeocdn.com/video/2232959724-ab8c964fda4243a7f3cca8188b3682ab18f772056d651b2d2804f5a81169b028-d_640' },
  { id: '1251955176', title: 'TALKING HEAD 1', format: 'portrait', poster: 'https://i.vimeocdn.com/video/2232959112-66a8e8d56ed24835a970599fcaafca2495e46dd3ddf5684be1f99e153395e8e4-d_640' },
  { id: '1251955180', title: 'TALKING HEAD 5', format: 'portrait', poster: 'https://i.vimeocdn.com/video/2232958999-980489bbf843c979c4eb4bdba711c59d7e06bd593f5828b1b5198fb2b2cd9796-d_640' },
  { id: '1251954984', hash: 'd521eefcbe', title: 'IMG_4706', format: 'portrait', poster: 'https://i.vimeocdn.com/video/2232958735-6ecfa69fe903f03a87ae57eb6de3764337b54836c7bbc33be1853b458fc1fe2b-d_640' },
  { id: '1251954903', hash: '10431ac07a', title: 'IMG_3873', format: 'portrait', poster: 'https://i.vimeocdn.com/video/2232958704-3c4c487210439d89d4a39488b65e35d698285d2461d792ca9ed14be4ebdb6a87-d_640' },
  { id: '1251954882', hash: '57b61dd913', title: 'IMG_2368', format: 'portrait', poster: 'https://i.vimeocdn.com/video/2232958635-f86780b1d2db337200a6da1f90d936a57da96d676e845b1c0cf95e983ef63b53-d_640' },
  { id: '1251954741', hash: 'd15190001a', title: 'IMG_0080', format: 'portrait', poster: 'https://i.vimeocdn.com/video/2232958642-19573e21f20d61834433d0ac3635cc2589e3be29ba29f22d91842b7fe038e66f-d_640' },
  { id: '1251954898', hash: '32276964fc', title: 'IMG_3532', format: 'portrait', poster: 'https://i.vimeocdn.com/video/2232958660-54435008e1e6b55cc83a664ae442f706f6fb20def6229184ec6caf9b048fbb4c-d_640' },
  { id: '1251954740', hash: 'b9482614f1', title: 'IMG_2281', format: 'portrait', poster: 'https://i.vimeocdn.com/video/2232958555-ade399e5d92f26e2213fbe455b73f21e41bab09c567e2af8d9e6d4afd0320262-d_640' },
  { id: '1251955001', hash: 'd43ce07783', title: 'IMG_9865', format: 'portrait', poster: 'https://i.vimeocdn.com/video/2232958739-1aaa8d1f6ff97fb0cfc9835fb635be3d8cc92a341fcc43643117ab740487f0ee-d_640' },
  { id: '1251954744', hash: 'a3e13f0846', title: 'IMG_1491', format: 'portrait', poster: 'https://i.vimeocdn.com/video/2232958543-0c3b9ae94c9c2ffd7ce891c740c23463362a9fc22b9ef7982f7931e4ff7aad97-d_640' },
  { id: '1251954742', hash: '89aafe0cbc', title: 'IMG_0173', format: 'portrait', poster: 'https://i.vimeocdn.com/video/2232958532-5a5b127597b7034bfc583f6d898420dcf1e04fdec5934a5a6bbb01ea9ac4e936-d_640' },
];

const heroSublines = [
  'We do everything you would ever need to grow your brand online.',
  'We help founders & growing brands plan, create, and manage content that moves their business forward.',
];

function App() {
  const [light, setLight] = useState(true);
  const [heroSubIdx, setHeroSubIdx] = useState(0);
  const [activeClientId, setActiveClientId] = useState(() => {
    const m = window.location.hash.match(/^#client\/([^/?#]+)/);
    return m ? decodeURIComponent(m[1]) : null;
  });
  const [filter, setFilter] = useState('Video');
  const [subFilter, setSubFilter] = useState(0);
  const [videosReady, setVideosReady] = useState(false);
  const [heroBgReady, setHeroBgReady] = useState(false);
  const [revealPhase, setRevealPhase] = useState('loading');
  const heroBgIframeRef = useRef(null);
  const audioContext = useRef(null);
  const handleInitialVideosReady = useCallback(() => setVideosReady(true), []);
  const handleRevealStart = useCallback(() => setRevealPhase('revealing'), []);
  const handleRevealComplete = useCallback(() => setRevealPhase('settled'), []);
  const handleHeroBgLoad = useCallback(() => {
    const iframe = heroBgIframeRef.current;
    const markReady = () => setHeroBgReady(true);
    const fallback = window.setTimeout(markReady, 1800);
    const attach = () => {
      if (!iframe || !window.Vimeo?.Player) return false;
      const player = new window.Vimeo.Player(iframe);
      const onPlayFrame = (data) => {
        if (data?.seconds === undefined || data.seconds > 0.02) {
          window.clearTimeout(fallback);
          markReady();
        }
      };
      player.on('play', () => {
        window.clearTimeout(fallback);
        markReady();
      });
      player.on('timeupdate', onPlayFrame);
      player.setMuted(true).catch(() => {});
      player.play().catch(() => {});
      return true;
    };
    if (!attach()) {
      const poll = window.setInterval(() => {
        if (attach()) window.clearInterval(poll);
      }, 80);
      window.setTimeout(() => window.clearInterval(poll), 1800);
    }
  }, []);
  useEffect(() => {
    (async function initializeCalEmbed() {
      const cal = await getCalApi({ namespace: CAL_NAMESPACE });
      cal('ui', { hideEventTypeDetails: false, layout: 'month_view' });
    })();
  }, []);
  useEffect(() => {
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return undefined;
    const id = window.setInterval(() => {
      setHeroSubIdx(prev => (prev + 1) % heroSublines.length);
    }, 2500);
    return () => window.clearInterval(id);
  }, []);
  useEffect(() => {
    const syncHash = () => {
      const m = window.location.hash.match(/^#client\/([^/?#]+)/);
      setActiveClientId(m ? decodeURIComponent(m[1]) : null);
    };
    window.addEventListener('hashchange', syncHash);
    return () => window.removeEventListener('hashchange', syncHash);
  }, []);
  const activeClient = clientele.find(c => c.id === activeClientId && c.videos?.length) || null;
  const openClientPage = useCallback((clientId) => {
    window.location.hash = `#client/${clientId}`;
    setActiveClientId(clientId);
  }, []);
  const closeClientPage = useCallback(() => {
    window.location.hash = '#clientele';
    setActiveClientId(null);
    window.requestAnimationFrame(() => {
      window.setTimeout(() => document.getElementById('clientele')?.scrollIntoView({ behavior: 'smooth' }), 40);
    });
  }, []);
  const activeCategory = workCategories.find(cat => cat.id === filter) || workCategories[0];
  const visibleItems = activeCategory.subsections?.length
    ? (activeCategory.subsections[subFilter] || activeCategory.subsections[0]).items
    : (activeCategory.items || []);
  const playButtonSound = event => {
    const button = event.target.closest('button');
    if (!button || button.disabled || button.getAttribute('aria-disabled') === 'true') return;

    const AudioContext = window.AudioContext || window.webkitAudioContext;
    if (!AudioContext) return;

    const context = audioContext.current || (audioContext.current = new AudioContext());
    const play = () => {
      const now = context.currentTime;
      const primary = button.matches('.button-lime, .card-nav__cta, .dh-rim-button:not(.dh-rim-button--white)');
      const oscillator = context.createOscillator();
      const gain = context.createGain();
      oscillator.type = 'sine';
      oscillator.frequency.setValueAtTime(primary ? 620 : 780, now);
      oscillator.frequency.exponentialRampToValueAtTime(primary ? 390 : 510, now + 0.045);
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(primary ? 0.022 : 0.016, now + 0.006);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.055);
      oscillator.connect(gain);
      gain.connect(context.destination);
      oscillator.start(now);
      oscillator.stop(now + 0.06);
    };

    if (context.state === 'suspended') context.resume().then(play).catch(() => {});
    else play();
  };
  const navigationItems = [
    { label: 'How we can help', description: 'Answers to common questions.', links: [{ label: 'Questions & answers', href: '#contact' }, { label: 'Book a discovery call', href: '#contact' }] },
    { label: 'Our work', description: 'Video, graphics, and web design.', links: [{ label: 'Video & portfolio', href: '#work' }, { label: 'Our clientele', href: '#clientele' }] },
    { label: 'What we do', description: 'Strategy, editing, design, and management.', links: [{ label: 'Services', href: '#services' }] }
  ];

  const siteClass = [
    'site',
    light && 'light',
    revealPhase === 'loading' && 'is-preloading',
    revealPhase === 'revealing' && 'is-revealing',
  ].filter(Boolean).join(' ');

  return <>
    <PageLoader contentReady={heroBgReady || Boolean(activeClient)} onRevealStart={handleRevealStart} onRevealComplete={handleRevealComplete} />
    <div className={siteClass} onClickCapture={playButtonSound}>
    <header className="nav nav-shell">
      <CardNav className="site-card-nav" logo={<img className="brand-logo brand-logo-horizontal" src="/autogrow-main-logo.png" alt="Autogrow Media Company"/>} logoAlt="Autogrow Media Company home" logoHref="#top" items={navigationItems} menuLabel={false} theme={light ? 'light' : 'dark'} surface="solid" cardEffect="fade" openOn="click" bounce={0} accentColor={light ? '#73bd19' : '#b6f24a'} maxWidth={1000} style={{ '--cn-max': '1000px', '--cn-logo': '30px', '--cn-radius': '28px', '--cn-panel': light ? '#f0f0e9' : '#11120f', '--cn-solid': light ? '#f0f0e9' : '#11120f', '--cn-edge': light ? 'rgba(24,25,19,.12)' : 'rgba(255,255,255,.1)', '--cn-highlight': 'transparent', '--cn-tile': light ? '#e6e7de' : '#191a17', '--cn-tile-rim': 'none', '--cn-shadow': 'none', '--cn-cta': light ? '#73bd19' : '#b6f24a', '--cn-cta-ink': '#13150e', '--cn-cta-shadow': 'none' }} />
      <button className="theme-toggle nav-theme-toggle" onClick={() => setLight(!light)} aria-label={light ? 'Switch to dark mode' : 'Switch to light mode'}>{light ? (
        <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M21 12.79A9 9 0 1 1 11.21 3a7 7 0 0 0 9.79 9.79z"/></svg>
      ) : (
        <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"/></svg>
      )}</button>
    </header>

    {activeClient ? (
      <ClientShowcasePage client={activeClient} allClients={clientele} onBack={closeClientPage} onSelectClient={openClientPage} />
    ) : (
    <main id="top">
      <section className="hero">
        <div className="hero-bg-video" data-bg-ready={heroBgReady ? 'true' : undefined} aria-hidden="true">
          <img
            className="hero-bg-poster"
            src="https://i.vimeocdn.com/video/2239818457-8eecf16b9d8c6f60eb6cd40fdb6fa2be78617287a9a90426790d695f39e19867-d_1280"
            alt=""
            aria-hidden="true"
            fetchPriority="high"
            decoding="async"
          />
          <iframe
            ref={heroBgIframeRef}
            src="https://player.vimeo.com/video/1256735825?h=377b195a39&background=1&autoplay=1&muted=1&loop=1&autopause=0&controls=0&playsinline=1&quality=720p&dnt=1&app_id=58479"
            title="Hero background video"
            tabIndex={-1}
            loading="eager"
            allow="autoplay; fullscreen; picture-in-picture; clipboard-write; encrypted-media; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            onLoad={handleHeroBgLoad}
          />
        </div>
        <div className="hero-intro">
          <h1 className="reveal delay-1">Your Content Partner</h1>
          <div className="hero-rotating-sub reveal delay-2" aria-live="polite">
            {heroSublines.map((line, idx) => (
              <p
                key={line}
                className={idx === heroSubIdx ? 'hero-rotating-sub-line is-active' : 'hero-rotating-sub-line'}
                aria-hidden={idx !== heroSubIdx}
              >
                {line}
              </p>
            ))}
          </div>
          <div className="hero-actions reveal delay-2">
            <div className="hero-actions-primary">
              <CallCta label="Let’s Talk"/>
            </div>
            <div className="hero-actions-secondary">
              <RimButton white onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}>How we can help</RimButton>
              <RimButton white onClick={() => document.getElementById('work')?.scrollIntoView({ behavior: 'smooth' })}>Our Work</RimButton>
            </div>
          </div>
        </div>
        <button
          type="button"
          className="hero-scroll-cue reveal delay-2"
          aria-label="Scroll to selected video edits"
          onClick={() => document.getElementById('hero-reel')?.scrollIntoView({ behavior: 'smooth' })}
        >
          <span>Scroll</span>
          <span className="hero-scroll-line" aria-hidden="true"><i /></span>
        </button>
      </section>

      <div className="textured-sections">
      <div className="hero-showcase hero-showcase-band reveal delay-2" id="hero-reel" aria-label="Selected video edits">
        <div className="hero-reel-stage">
          <HeroVideoMarquee videos={heroVideos} enabled={heroBgReady} onInitialReady={handleInitialVideosReady} />
        </div>
      </div>
      <FaqSection />

      <section className="work-section section-pad" id="work">
        <div className="section-head work-head-centered reveal"><div><h2>Our work</h2></div></div>
        <div className="work-toolbar work-toolbar-centered reveal">
          <div className="filters" role="group" aria-label="Filter our work">
            {workCategories.map(cat => (
              <button
                key={cat.id}
                type="button"
                className={filter === cat.id ? 'active' : ''}
                aria-pressed={filter === cat.id}
                onClick={() => { setFilter(cat.id); setSubFilter(0); }}
              >
                {cat.label}
              </button>
            ))}
          </div>
          {activeCategory.subsections?.length > 0 && (
            <div className="work-subfilters" role="group" aria-label={`${activeCategory.label} sub-sections`}>
              {activeCategory.subsections.map((sub, idx) => (
                <button
                  key={sub.title}
                  type="button"
                  className={subFilter === idx ? 'active' : ''}
                  aria-pressed={subFilter === idx}
                  onClick={() => setSubFilter(idx)}
                >
                  {sub.title}
                </button>
              ))}
            </div>
          )}
        </div>
        {filter === 'Video' ? (
          <WorkVideoGrid
            items={visibleItems}
            preloadUrls={allVideoThumbUrls}
          />
        ) : filter === 'Graphics' ? (
          <WorkGraphicsGrid items={visibleItems} />
        ) : (
          <WorkWebGrid items={visibleItems} />
        )}

        <div className="work-clients" id="clientele">
          <div className="work-clients-head">
            <h3>Our Clientele</h3>
          </div>
          <div className="work-clientele-grid">
            {clientele.map(client => {
              const hasVideos = Array.isArray(client.videos) && client.videos.length > 0;
              return (
                <a
                  className="work-clientele-card"
                  key={client.id}
                  href={hasVideos ? `#client/${client.id}` : client.url}
                  target={hasVideos ? undefined : '_blank'}
                  rel={hasVideos ? undefined : 'noopener noreferrer'}
                  aria-label={hasVideos ? `View ${client.name} videos (${client.videos.length})` : `${client.name} — ${client.background} on Instagram`}
                  onClick={hasVideos ? (e) => { e.preventDefault(); openClientPage(client.id); } : undefined}
                >
                  <div className="work-clientele-top">
                    <img
                      className="work-clientele-avatar"
                      src={client.avatar}
                      alt={client.name}
                      loading="lazy"
                    />
                    <div className="work-clientele-meta">
                      <h4>{client.name}</h4>
                      <p>{client.background}</p>
                    </div>
                  </div>
                  <div className="work-clientele-foot">
                    {hasVideos ? (
                      <>
                        <span className="work-clientele-pill">
                          {client.videos.length} {client.videos.length === 1 ? 'video' : 'videos'}
                        </span>
                        <span className="work-clientele-cta">
                          <span>View profile</span>
                          <ArrowUpRight className="work-clientele-arrow" size={14} aria-hidden="true" />
                        </span>
                      </>
                    ) : (
                      <>
                        <span className="work-clientele-pill is-subtle">Instagram</span>
                        <span className="work-clientele-cta">
                          <span>Client profile</span>
                          <ArrowUpRight className="work-clientele-arrow" size={14} aria-hidden="true" />
                        </span>
                      </>
                    )}
                  </div>
                </a>
              );
            })}
          </div>
        </div>
      </section>

      <section className="services section-pad" id="services">
        <div className="vsl-heading reveal">
          <h2>What we do</h2>
        </div>
        <div className="service-list service-bento">
          {[
            {
              num: '01',
              title: 'Content Strategy & Creative Partnership',
              desc: 'We help you figure out what to say, how to say it, and where to take your content. From research and content planning to scripting, creative direction, and ongoing reviews, we work alongside you to build a content presence that moves your brand forward.',
              delay: 0,
            },
            {
              num: '02',
              title: 'Video Production & Editing',
              desc: 'We turn ideas and raw footage into compelling, high-quality video content. From short-form videos and long-form content to brand campaigns and advertisements, we handle the creative direction and execution that bring your vision to life.',
              delay: 90,
            },
            {
              num: '03',
              title: 'Branding & Graphic Design',
              desc: 'We help shape how your brand looks, feels, and communicates. From visual identities and brand assets to social media creatives and campaign designs, we create visuals that make your brand recognizable and consistent.',
              delay: 180,
            },
            {
              num: '04',
              title: 'Social Media Management',
              desc: 'We help you maintain a consistent and purposeful presence across your social platforms. From content planning and scheduling to publishing and performance tracking, we take care of the ongoing work that keeps your brand active and connected with its audience.',
              delay: 270,
            },
            {
              num: '05',
              title: 'Web Design & Digital Experiences',
              desc: 'We design websites and digital experiences that bring your brand to life online. From landing pages to complete websites, we focus on creating thoughtful, visually engaging experiences that communicate your value and turn visitors into potential customers.',
              delay: 360,
            },
          ].map(srv => (
            <article className="service-row reveal" key={srv.num}>
              <PixelCard
                className="service-pixel-card"
                colors={['#f8fafc', '#f1f5f9', '#38ff00']}
                glowColor="#cbd5e1"
                shape="square"
                origin="center"
                gap={5}
                pixelSize={2}
                speed={35}
                revealDuration={600}
                spotlight={0.5}
                glow={0.5}
                opacity={0.35}
                fade={0.7}
                trigger="hover"
                radius={24}
                clickPulse
                intro
                introDelay={srv.delay}
                theme={light ? 'light' : 'dark'}
              >
                <div className="service-card-content">
                  <div className="service-title">
                    <span className="service-num">{srv.num}</span>
                    <h3>{srv.title}</h3>
                  </div>
                  <div className="service-copy">
                    <p>{srv.desc}</p>
                  </div>
                </div>
              </PixelCard>
            </article>
          ))}
        </div>
        <aside className="service-note-bottom reveal">
          <span>Not sure where to start?</span>
          <p>You don’t have to choose every service. Tell us what’s getting in the way, and we’ll shape the right mix of support together.</p>
          <div className="service-note-cta">
            <CallCta label="Let’s Talk"/>
          </div>
        </aside>
      </section>

      </div>
    </main>
    )}
    <FooterGlow cta={<CallCta label="Book a Discovery Call" />} />
  </div>
  </>
}

createRoot(document.getElementById('root')).render(<App/>);
