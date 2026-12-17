import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { useLanguage } from "../i18n/useLanguage";

const SITE_URL = "https://www.narayanpurhighschool.edu.bd";
const SOCIAL_IMAGE = `${SITE_URL}/school.jpg`;

const pageMetadata = {
  "/": {
    en: {
      title: "Narayanpur High School | Quality Education in Cumilla",
      description:
        "Discover Narayanpur High School in Chauddagram, Cumilla. Find admissions, school notices, routines, results, and information about our school.",
    },
    bn: {
      title: "নারায়ণপুর উচ্চ বিদ্যালয় | কুমিল্লায় মানসম্মত শিক্ষা",
      description:
        "কুমিল্লার চৌদ্দগ্রামে নারায়ণপুর উচ্চ বিদ্যালয় সম্পর্কে জানুন। ভর্তি, নোটিশ, রুটিন, ফলাফল ও বিদ্যালয়ের তথ্য দেখুন।",
    },
  },
  "/documents": {
    en: {
      title: "Admission Information | Narayanpur High School",
      description:
        "Review admission requirements, fees, and required documents for Narayanpur High School.",
    },
    bn: {
      title: "ভর্তি তথ্য | নারায়ণপুর উচ্চ বিদ্যালয়",
      description:
        "নারায়ণপুর উচ্চ বিদ্যালয়ে ভর্তির যোগ্যতা, ফি ও প্রয়োজনীয় কাগজপত্র সম্পর্কে জানুন।",
    },
  },
  "/notice-approved": {
    en: {
      title: "School Notices | Narayanpur High School",
      description:
        "Read the latest approved notices and announcements from Narayanpur High School.",
    },
    bn: {
      title: "বিদ্যালয়ের নোটিশ | নারায়ণপুর উচ্চ বিদ্যালয়",
      description:
        "নারায়ণপুর উচ্চ বিদ্যালয়ের সর্বশেষ অনুমোদিত নোটিশ ও ঘোষণা পড়ুন।",
    },
  },
  "/gallery": {
    en: {
      title: "School Gallery | Narayanpur High School",
      description:
        "Explore campus life, school events, students, and activities in the Narayanpur High School photo gallery.",
    },
    bn: {
      title: "ছবির গ্যালারি | নারায়ণপুর উচ্চ বিদ্যালয়",
      description:
        "নারায়ণপুর উচ্চ বিদ্যালয়ের ক্যাম্পাস, অনুষ্ঠান, শিক্ষার্থী ও কার্যক্রমের ছবি দেখুন।",
    },
  },
  "/teacher": {
    en: {
      title: "Teachers | Narayanpur High School",
      description:
        "Meet the teachers and educators at Narayanpur High School in Chauddagram, Cumilla.",
    },
    bn: {
      title: "শিক্ষকবৃন্দ | নারায়ণপুর উচ্চ বিদ্যালয়",
      description:
        "কুমিল্লার চৌদ্দগ্রামে নারায়ণপুর উচ্চ বিদ্যালয়ের শিক্ষক ও শিক্ষাবিদদের সঙ্গে পরিচিত হন।",
    },
  },
  "/staffs": {
    en: {
      title: "School Staff | Narayanpur High School",
      description:
        "Find information about the staff who support Narayanpur High School.",
    },
    bn: {
      title: "কর্মচারীবৃন্দ | নারায়ণপুর উচ্চ বিদ্যালয়",
      description:
        "নারায়ণপুর উচ্চ বিদ্যালয়ের কর্মচারীদের সম্পর্কে জানুন।",
    },
  },
  "/governing-body": {
    en: {
      title: "Governing Body | Narayanpur High School",
      description:
        "Learn about the governing body of Narayanpur High School.",
    },
    bn: {
      title: "পরিচালনা পর্ষদ | নারায়ণপুর উচ্চ বিদ্যালয়",
      description: "নারায়ণপুর উচ্চ বিদ্যালয়ের পরিচালনা পর্ষদ সম্পর্কে জানুন।",
    },
  },
  "/routine": {
    en: {
      title: "Class Routine | Narayanpur High School",
      description:
        "View class schedules and routine information for Narayanpur High School.",
    },
    bn: {
      title: "ক্লাস রুটিন | নারায়ণপুর উচ্চ বিদ্যালয়",
      description: "নারায়ণপুর উচ্চ বিদ্যালয়ের ক্লাসের সময়সূচি দেখুন।",
    },
  },
  "/syllabus": {
    en: {
      title: "Syllabus | Narayanpur High School",
      description:
        "Browse syllabus and curriculum resources from Narayanpur High School.",
    },
    bn: {
      title: "পাঠ্যসূচি | নারায়ণপুর উচ্চ বিদ্যালয়",
      description: "নারায়ণপুর উচ্চ বিদ্যালয়ের পাঠ্যসূচি ও শিক্ষাসামগ্রী দেখুন।",
    },
  },
  "/results": {
    en: {
      title: "Exam Results | Narayanpur High School",
      description:
        "Find examination results and result information for Narayanpur High School students.",
    },
    bn: {
      title: "পরীক্ষার ফলাফল | নারায়ণপুর উচ্চ বিদ্যালয়",
      description: "নারায়ণপুর উচ্চ বিদ্যালয়ের পরীক্ষার ফলাফল ও তথ্য দেখুন।",
    },
  },
  "/portal": {
    en: {
      title: "Student Portal | Narayanpur High School",
      description:
        "Browse class and student information in the Narayanpur High School student portal.",
    },
    bn: {
      title: "শিক্ষার্থী পোর্টাল | নারায়ণপুর উচ্চ বিদ্যালয়",
      description:
        "নারায়ণপুর উচ্চ বিদ্যালয়ের শিক্ষার্থী পোর্টালে শ্রেণি ও শিক্ষার্থী-সংক্রান্ত তথ্য দেখুন।",
    },
  },
  "/contact": {
    en: {
      title: "Contact | Narayanpur High School",
      description:
        "Contact Narayanpur High School in Chauddagram, Cumilla, and find school location and contact details.",
    },
    bn: {
      title: "যোগাযোগ | নারায়ণপুর উচ্চ বিদ্যালয়",
      description:
        "কুমিল্লার চৌদ্দগ্রামে নারায়ণপুর উচ্চ বিদ্যালয়ের ঠিকানা ও যোগাযোগের তথ্য দেখুন।",
    },
  },
};

const noIndexPrefixes = [
  "/profile",
  "/login",
  "/fund",
  "/notice-pending",
  "/notices-create",
  "/update-routine",
  "/add-result",
  "/student",
  "/add-staffs",
  "/addteacher",
  "/add-message",
  "/change-pass",
  "/class",
];

function setMeta(attribute, key, content) {
  let element = document.head.querySelector(`meta[${attribute}="${key}"]`);
  if (!element) {
    element = document.createElement("meta");
    element.setAttribute(attribute, key);
    document.head.append(element);
  }
  element.setAttribute("content", content);
}

function setCanonical(url) {
  let element = document.head.querySelector('link[rel="canonical"]');
  if (!element) {
    element = document.createElement("link");
    element.setAttribute("rel", "canonical");
    document.head.append(element);
  }
  element.setAttribute("href", url);
}

export default function SeoMetadata() {
  const { pathname } = useLocation();
  const { language } = useLanguage();

  useEffect(() => {
    const path = pathname === "/" ? "/" : pathname.replace(/\/+$/, "");
    const isNotice = path.startsWith("/notices/");
    const metadata = pageMetadata[path] || (isNotice
      ? {
          en: {
            title: "School Notice | Narayanpur High School",
            description:
              "Read school notices and announcements from Narayanpur High School.",
          },
          bn: {
            title: "বিদ্যালয়ের নোটিশ | নারায়ণপুর উচ্চ বিদ্যালয়",
            description:
              "নারায়ণপুর উচ্চ বিদ্যালয়ের নোটিশ ও ঘোষণা পড়ুন।",
          },
        }
      : pageMetadata["/"]);
    const content = metadata[language];
    const canonicalUrl = `${SITE_URL}${path}`;
    const shouldIndex = !noIndexPrefixes.some(
      (prefix) => path === prefix || path.startsWith(`${prefix}/`)
    );
    const robots = shouldIndex ? "index, follow" : "noindex, nofollow";

    document.title = content.title;
    setMeta("name", "description", content.description);
    setMeta("name", "robots", robots);
    setMeta("name", "googlebot", robots);
    setMeta("property", "og:type", "website");
    setMeta("property", "og:site_name", "Narayanpur High School");
    setMeta("property", "og:title", content.title);
    setMeta("property", "og:description", content.description);
    setMeta("property", "og:url", canonicalUrl);
    setMeta("property", "og:image", SOCIAL_IMAGE);
    setMeta("property", "og:locale", language === "bn" ? "bn_BD" : "en_US");
    setMeta("name", "twitter:card", "summary_large_image");
    setMeta("name", "twitter:title", content.title);
    setMeta("name", "twitter:description", content.description);
    setMeta("name", "twitter:image", SOCIAL_IMAGE);
    setCanonical(canonicalUrl);
  }, [language, pathname]);

  return null;
}
