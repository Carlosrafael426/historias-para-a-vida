import { FacebookIcon } from "../components/FacebookIcon";
import { InstagramIcon } from "../components/InstagramIcon";
import { TikTokIcon } from "../components/TikTokIcon";
import { YoutubeIcon } from "../components/YoutubeIcon";
import {
  FACEBOOK_URL,
  INSTAGRAM_URL,
  TIKTOK_URL,
  YOUTUBE_URL,
} from "../constants";

export const SOCIAL_LINKS = [
  { label: "Instagram", href: INSTAGRAM_URL, Icon: InstagramIcon },
  { label: "TikTok", href: TIKTOK_URL, Icon: TikTokIcon },
  { label: "Facebook", href: FACEBOOK_URL, Icon: FacebookIcon },
  { label: "YouTube", href: YOUTUBE_URL, Icon: YoutubeIcon },
];
