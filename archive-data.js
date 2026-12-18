/**
 * ARŞİV VERİSİ — İÇ SES & GÜNLÜK SORULAR
 *
 * yeniden eskiye sıralı, proje soruları da projenin yapıldığı yıla
 * göre yerleştirildi (2024 – 2026).
 *
 * alanlar:
 * - id: tekil kimlik (ör. "q-2026-01")
 * - date: görünen tarih ya da yıl (ör. "2026" ya da "19 October 2026")
 * - time: biliniyorsa 24 saat formatında saat, yoksa boş ""
 * - question: asıl soru ya da düşünce (zorunlu)
 * - reflection: isteğe bağlı not (tasarım gereği boş bırakıyorum)
 * - tags: 3d soru uzayındaki uçlar (body, space, memory, daily-life, ecology, ai),
 *   sorunun o uzaydaki yerinden geliyor, en güçlü olan önce
 * - relatedProject: null ya da { id: string, title: string, url: string }
 */

window.ARCHIVE_QUESTIONS = [
    // --- 2026: GÜNCEL PRATİK & GÜNLÜK SORULAR ---
    {
        id: "q-2026-12-14-02",
        date: "14 December 2026",
        time: "18:39",
        question: "When access to knowledge is this political, what makes an intelligent person intelligent?",
        reflection: "",
        tags: ["daily-life", "ai"],
        relatedProject: null
    },
    {
        id: "q-2026-12-14-01",
        date: "14 December 2026",
        time: "18:12",
        question: "Why is everything political? Even our names?",
        reflection: "",
        tags: ["daily-life", "body"],
        relatedProject: null
    },
    {
        id: "q-2026-12-04-01",
        date: "4 December 2026",
        time: "17:02",
        question: "Why is even being able to use AI political and class-based?",
        reflection: "",
        tags: ["ai", "daily-life"],
        relatedProject: null
    },
    {
        id: "q-2026-11-23-01",
        date: "23 November 2026",
        time: "10:00",
        question: "Is \"standard\" an imposition?",
        reflection: "",
        tags: ["daily-life", "body"],
        relatedProject: null
    },
    {
        id: "q-2026-11-09-01",
        date: "9 November 2026",
        time: "",
        question: "Once something is \"seen,\" we commodify and stratify it. But what if there is far more beyond those boundaries?",
        reflection: "",
        tags: ["daily-life", "ai"],
        relatedProject: null
    },
    {
        id: "q-2026-11-02-01",
        date: "2 November 2026",
        time: "",
        question: "Social media. Is there an unsocial media that we call it social media?",
        reflection: "",
        tags: ["daily-life", "ai"],
        relatedProject: null
    },
    {
        id: "q-2026-10-24-02",
        date: "24 October 2026",
        time: "21:09",
        question: "Hiç savaşta ölmüş bir soylunun mezarını gördün mü? (Have you ever seen the grave of a noble who died in war?)",
        reflection: "",
        tags: ["body", "memory"],
        relatedProject: null,
        link: "https://medium.com/@sivendly/have-you-ever-seen-the-grave-of-a-noble-who-died-in-war-0fec0b6b6d34"
    },
    {
        id: "q-2026-10-24-01",
        date: "24 October 2026",
        time: "21:07",
        question: "Ölüm sınıfsal mı? (Is death class-based?)",
        reflection: "",
        tags: ["body", "daily-life", "ecology"],
        relatedProject: null
    },
    {
        id: "q-2026-10-20-02",
        date: "20 October 2026",
        time: "13:20",
        question: "When we preserve the structure of a factory, do we also preserve the memory of the people who worked there?",
        reflection: "",
        tags: ["memory"],
        relatedProject: {
            id: "emek-museum",
            title: "EMEK MUSEUM",
            url: "./projects/emek-museum/"
        }
    },
    {
        id: "q-2026-10-20-01",
        date: "20 October 2026",
        time: "13:12",
        question: "Is being affected by fire political?",
        reflection: "",
        tags: ["body", "ai", "daily-life"],
        relatedProject: {
            id: "fire-escape-simulation",
            title: "FIRE ESCAPE SIMULATION",
            url: "./projects/fire-escape-simulation/"
        }
    },
    {
        id: "q-2026-10-19-02",
        date: "19 October 2026",
        time: "23:38",
        question: "Is voice the only difference between a female and male AI chatbot, or does it also shape the conversational flow?",
        reflection: "",
        tags: ["ai", "daily-life"],
        relatedProject: null
    },
    {
        id: "q-2026-10-19-03",
        date: "19 October 2026",
        time: "23:33",
        question: "Why are robot bodies so often designed as female, while the default voices of AI tools are male?",
        reflection: "",
        tags: ["ai", "body"],
        relatedProject: null
    },
    {
        id: "q-2026-emek",
        date: "2026",
        time: "",
        question: "What light costs?",
        reflection: "The gasholders once made the gas that lit the city. Here the logic is turned around: every life lost at work takes a little more light out of the space.",
        tags: ["memory", "space"],
        relatedProject: {
            id: "emek-museum",
            title: "EMEK MUSEUM",
            url: "./projects/emek-museum/"
        }
    },
    {
        id: "q-2026-fire",
        date: "2026",
        time: "",
        question: "Can you escape the fire?",
        reflection: "",
        tags: ["space", "ai"],
        relatedProject: {
            id: "fire-escape-simulation",
            title: "FIRE ESCAPE SIMULATION",
            url: "./projects/fire-escape-simulation/"
        }
    },
    {
        id: "q-2026-01",
        date: "2026",
        time: "",
        question: "When does something become a memory?",
        reflection: "",
        tags: ["memory"],
        relatedProject: null
    },
    {
        id: "q-2026-02",
        date: "2026",
        time: "",
        question: "What do we leave behind when we navigate a digital space?",
        reflection: "",
        tags: ["ai", "space", "memory"],
        relatedProject: null
    },
    {
        id: "q-2026-03",
        date: "2026",
        time: "",
        question: "How do you highlight beauty without stealing its spotlight?",
        reflection: "",
        tags: ["space", "ecology"],
        relatedProject: {
            id: "bajo-la-fresca",
            title: "BAJO LA FRESCA",
            url: "./projects/bajo-la-fresca/"
        }
    },
    {
        id: "q-2026-04",
        date: "2026",
        time: "",
        question: "How does a culinary ritual shape a social atmosphere?",
        reflection: "",
        tags: ["daily-life"],
        relatedProject: {
            id: "millieu",
            title: "MILLIEU",
            url: "./projects/millieu/"
        }
    },
    {
        id: "q-2026-05",
        date: "2026",
        time: "",
        question: "Is there life because there is death?",
        reflection: "",
        tags: ["daily-life", "ecology", "body"],
        relatedProject: {
            id: "the-earthen",
            title: "THE EARTHEN",
            url: "./projects/the-earthen/"
        }
    },
    {
        id: "q-2026-06",
        date: "2026",
        time: "",
        question: "Why do we always look at a window from the inside?",
        reflection: "",
        tags: ["space", "daily-life"],
        relatedProject: null
    },

    // --- 2025: MALZEME DÖNÜŞÜMÜ & YURTTAŞ VARLIĞI ---
    {
        id: "q-2025-01",
        date: "2025",
        time: "",
        question: "How many microplastics can we eat in a day?",
        reflection: "",
        tags: ["body", "ecology", "daily-life"],
        relatedProject: {
            id: "bio-decay",
            title: "BIO-DECAY",
            url: "./projects/bio-decay/"
        }
    },
    {
        id: "q-2025-02",
        date: "2025",
        time: "",
        question: "Can a city exhibit itself?",
        reflection: "",
        tags: ["space", "memory"],
        relatedProject: {
            id: "chronoclines",
            title: "CHRONOCLINES",
            url: "./projects/chronoclines/"
        }
    },
    {
        id: "q-2025-03",
        date: "2025",
        time: "",
        question: "Is doing nothing doing something?",
        reflection: "",
        tags: ["daily-life"],
        relatedProject: {
            id: "stray",
            title: "STRAY",
            url: "./projects/stray/"
        }
    },

    // --- 2024: 1. SINIF TASARLA-YAP & BİYOMALZEME KÖKLERİ ---
    {
        id: "q-2024-01",
        date: "2024",
        time: "",
        question: "Can one space hold both play and quiet?",
        reflection: "",
        tags: ["space"],
        relatedProject: {
            id: "ara-sira",
            title: "ARA-SIRA",
            url: "./projects/ara-sira/"
        }
    },
    {
        id: "q-2024-02",
        date: "2024",
        time: "",
        question: "When does waste become a place?",
        reflection: "",
        tags: ["ecology", "space"],
        relatedProject: {
            id: "wood-weave",
            title: "WOOD WEAVE",
            url: "./projects/wood-weave/"
        }
    },
    {
        id: "q-2024-03",
        date: "2024",
        time: "",
        question: "Can we build without displacing life?",
        reflection: "",
        tags: ["ecology", "space"],
        relatedProject: {
            id: "sprouting-garden",
            title: "SPROUTING GARDEN",
            url: "./projects/sprouting-garden/"
        }
    }
];
