/**
 * The experiences on the Journal's opening screen, each with three places we
 * would pick for it.
 */
import type { ImageMetadata } from "astro";
import { getCollection } from "astro:content";
import type { AnyEnArticle } from "~/lib/content";
import outdoorsPhoto from "~/assets/peru/salkantay-pass.JPG";
import historicPhoto from "~/assets/israel/jerusalem-dome-of-the-rock-2.jpg";
import wondersPhoto from "~/assets/brazil/iguazu-brasil.jpg";
import culturesPhoto from "~/assets/peru/cusco-celebration.JPG";
import urbanPhoto from "~/assets/japan/osaka-dotonbori-6.jpg";
import gemsPhoto from "~/assets/uruguay/colonia-street.jpg";
import elChaltenCard from "~/assets/argentina/laguna-de-los-tres.jpg";
import samarkandCard from "~/assets/uzbekistan/registan-3.jpg";
import kyotoCard from "~/assets/japan/kyoto-fushimi-inari.JPG";
import dubaiCard from "~/assets/uae/dubai-burj-khalifa2.JPG";
import hongKongCard from "~/assets/hong-kong/victoria-peak-dusk.JPG";
import essaouiraCard from "~/assets/morocco/essaouira-street-6.JPG";

/** One of the three cards on the opening screen: a place, linking to an article. */
export interface ExperiencePick {
  /** Article id (file name). Stories and spotlights only. */
  article: string;
  /** Place name without the country, true to the photo. "Buenos Aires" is about as long as fits. */
  place: string;
  /** When the article's cover doesn't suit a tall card or shows another place. */
  photo?: ImageMetadata;
  /** CSS object-position, when the centre of the photo is the wrong part. */
  position?: string;
}

export interface Experience {
  id: string;
  title: string;
  /** 55 to 62 characters keeps it on two rows on every screen. */
  line: string;
  photo: ImageMetadata;
  picks: ExperiencePick[];
}

const EXPERIENCES: Experience[] = [
  {
    id: "outdoors",
    title: "Outdoor adventures",
    line: "Head out on the trail with nothing but nature around you.",
    photo: outdoorsPhoto,
    picks: [
      { article: "dolomites-beginners-guide", place: "Dolomites" },
      { article: "salkantay-trek-machu-picchu", place: "Salkantay" },
      {
        article: "el-chalten-patagonia-hikes",
        place: "El Chaltén",
        photo: elChaltenCard,
      },
    ],
  },
  {
    id: "historic-cities",
    title: "Historic cities",
    line: "Wander through centuries of art, architecture and faith.",
    photo: historicPhoto,
    picks: [
      {
        article: "uzbekistan-tilework",
        place: "Samarkand",
        photo: samarkandCard,
      },
      {
        article: "kyoto-travel-guide",
        place: "Kyoto",
        photo: kyotoCard,
      },
      { article: "strasbourg-travel-guide", place: "Strasbourg" },
    ],
  },
  {
    id: "world-wonders",
    title: "World wonders",
    line: "Stand next to the most breathtaking places on the planet.",
    photo: wondersPhoto,
    picks: [
      { article: "petra-wadi-rum", place: "Petra" },
      { article: "angkor-wat-temples-guide", place: "Angkor Wat" },
      {
        article: "iguazu-falls-argentina-vs-brazil",
        place: "Iguazu Falls",
      },
    ],
  },
  {
    id: "cultures",
    title: "Cultures and people",
    line: "Get lost in the music, colors and stories of a new place.",
    photo: culturesPhoto,
    picks: [
      { article: "festivals-in-cusco", place: "Cusco" },
      { article: "sapa-vietnam-guide", place: "Sa Pa" },
      { article: "penang-street-art", place: "Penang" },
    ],
  },
  {
    id: "urban-jungles",
    title: "Urban jungles",
    line: "Time to feel small in the busiest and brightest cities.",
    photo: urbanPhoto,
    picks: [
      { article: "singapore-by-night", place: "Singapore" },
      { article: "dubai-skyline-photos", place: "Dubai", photo: dubaiCard },
      { article: "hong-kong-3-days", place: "Hong Kong", photo: hongKongCard },
    ],
  },
  {
    id: "hidden-gems",
    title: "Hidden gems",
    line: "Underrated places that can give you some of your best travel days.",
    photo: gemsPhoto,
    picks: [
      {
        article: "essaouira-port-town",
        place: "Essaouira",
        photo: essaouiraCard,
      },
      { article: "da-nang-vietnam-beach-guide", place: "Da Nang" },
      { article: "ghent-travel-guide", place: "Ghent" },
    ],
  },
];

export type ExperienceWithArticles = Omit<Experience, "picks"> & {
  picks: (Omit<ExperiencePick, "article"> & { article: AnyEnArticle })[];
};

/**
 * The experiences with their articles filled in. Drafts are left out until
 * they are published. An id that is not a story or spotlight fails the build.
 */
export async function experiencesWithArticles(
  feed: AnyEnArticle[],
): Promise<ExperienceWithArticles[]> {
  const all = await Promise.all([
    getCollection("stories"),
    getCollection("spotlights"),
  ]);
  const known = new Set(all.flat().map((a) => a.id));
  const published = new Map(feed.map((a) => [a.id, a] as const));

  return EXPERIENCES.map((experience) => ({
    ...experience,
    picks: experience.picks.flatMap((pick) => {
      if (!known.has(pick.article)) {
        throw new Error(
          `Experience "${experience.id}" lists an unknown article: ${pick.article}`,
        );
      }
      const article = published.get(pick.article);
      return article ? [{ ...pick, article }] : [];
    }),
  })).filter((experience) => experience.picks.length > 0);
}
