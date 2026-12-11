/* =========================================================
   PORTFOLIO DATA STRUCTURE

   Academic calendar:

   TERM 1
   January – April

   TERM 2
   May – August

   TERM 3
   September – December


   IMPORTANT:

   Do NOT move records between terms simply because
   the units change.

   Each academic term has its own permanent record.

========================================================= */


const PORTFOLIO = {


  currentTerm:
    "2026-T3",


  terms: {


    /* =======================================================
       2026 TERM 1

       JANUARY – APRIL

       NO RECORD CURRENTLY AVAILABLE
    ======================================================== */

    "2026-T1": {

      year:
        "2026",

      term:
        "Term 1",

      period:
        "January – April",

      label:
        "2026 Term 1 • January–April",

      startDate:
        "2026-01-01",

      endDate:
        "2026-04-30",

      status:
        "No Record",

      current:
        false,

      completeFile: "",

      units:
        [],

      assessments:
        [],

      resources: {

        lectureNotes:
          "",

        multimedia:
          "",

        presentations:
          "",

        revision:
          ""

      },

      evidence: {

        lessonPlans:
          "",

        preparation:
          "",

        reports:
          "",

        studentActivities:
          "",

        cpd:
          ""

      }

    },


    /* =======================================================
       2026 TERM 2

       MAY – AUGUST

       NO RECORD CURRENTLY AVAILABLE
    ======================================================== */

    "2026-T2": {

      year:
        "2026",

      term:
        "Term 2",

      period:
        "May – August",

      label:
        "2026 Term 2 • May–August",

      startDate:
        "2026-05-01",

      endDate:
        "2026-08-31",

      status:
        "No Record",

      current:
        false,

      completeFile: "",

      units:
        [],

      assessments:
        [],

      resources: {

        lectureNotes:
          "",

        multimedia:
          "",

        presentations:
          "",

        revision:
          ""

      },

      evidence: {

        lessonPlans:
          "",

        preparation:
          "",

        reports:
          "",

        studentActivities:
          "",

        cpd:
          ""

      }

    },


    /* =======================================================
       2026 TERM 3

       SEPTEMBER – DECEMBER

       CURRENT TERM
    ======================================================== */

    "2026-T3": {

      year:
        "2026",

      term:
        "Term 3",

      period:
        "September – December",

      label:
        "2026 Term 3 • September–December",

      startDate:
        "2026-09-01",

      endDate:
        "2026-12-31",

      status:
        "Current Term",

      current:
        true,

      completeFile:
  "https://drive.google.com/drive/folders/1jmwocvrTD9jzdSRrx5OjpxNe1G-j7HqH?usp=sharing",
      /* -------------------------------------------------------
         CURRENT TEACHING RECORD

         Edit this list whenever your confirmed Term 3
         teaching assignments change.
      -------------------------------------------------------- */

      units: [


        {
          code:
            "ANAT 107",

          name:
            "Human Anatomy",

          planTitle:
            "Anatomy",

          programme:
            "Clinical Medicine",

          icon:
            "🫀",

          description:
            "Teaching and learning activities covering structural organization, anatomical terminology, body cavities, body systems, organs, anatomical relationships and relevant clinical applications.",

          drive:
            "https://drive.google.com/drive/folders/19bOJSmZyMfe63AIvXq_CHO0h7Q7rxAL1?usp=drive_link",

          learningPlanEmbed:
            "https://docs.google.com/document/d/e/2PACX-1vSax8P7ThbO58JGUewLV9Ga-aPQhEkXOQ3iUPca19EoOzslrPSsRdaRYhToZ8Yb1Q/pub?embedded=true",

          sessionPlanEmbed:
            "https://docs.google.com/document/d/e/2PACX-1vRE9ESqFBuQXE3SJbedQiYDVHRujzA_nMZ2DmqXGr5LVAN8swCwRM31tpb8PfwHQQ/pub?embedded=true"

        },


        {
          code:
            "BES 106",

          name:
            "Behavioural Sciences",

          programme:
            "Clinical Medicine",

          icon:
            "🧠",

          description:
            "Teaching resources covering psychology, sociology, anthropology, personality, motivation, learning, behaviour and their application in healthcare.",

          drive:
            "https://drive.google.com/drive/folders/1NFSGTTo4ZhVOxd9YT2n5unofNjU8LBjz?usp=drive_link"

        },


        {
          code:
            "",

          name:
            "Pharmacology",

          programme:
            "Clinical Medicine",

          icon:
            "💊",

          description:
            "Learning materials covering pharmacokinetics, pharmacodynamics, drug classification, adverse effects, dependence, addiction and related principles of medicine use.",

          planTitle:
            "Basic Pharmacology",

          drive:
            "https://drive.google.com/drive/folders/1NcO0lsxnNREvD9jsm2qDCpFmeNaUmFrX?usp=drive_link",

          learningPlanEmbed:
            "https://docs.google.com/document/d/e/2PACX-1vR0IHO-ULWimYJiHyHZXLwHDDkYkVne7qQXRyPru2elfTVFpkPY7ta-wKc0vNnzLw/pub?embedded=true",

          sessionPlanEmbed:
            "https://docs.google.com/document/d/e/2PACX-1vTflARnq9XiwPZEtWjE9admKcn3vS0BSuC6tZv3TbHWd1w917mkwfgiQRdhtVaH6g/pub?embedded=true"

        },


        {
          code:
            "",

          name:
            "Pharmaceutics",

          programme:
            "Diploma Pharmacy",

          icon:
            "💊",

          description:
            "Teaching materials covering pharmaceutical dosage forms, formulation principles, routes of administration, preparation, packaging, storage and quality considerations.",

          drive:
            "https://drive.google.com/drive/folders/13Z7wEQqLQser1JPpU4s1EQjOVf4IrcgG?usp=drive_link"

        },


        {
          code:
            "",

          name:
            "Pharmacy Law & Ethics",

          programme:
            "Diploma Pharmacy",

          icon:
            "⚖️",

          description:
            "Learning resources addressing professional conduct, ethical principles, legal responsibilities and professional practice.",

          drive:
            "https://drive.google.com/drive/folders/1tT0DdrDTT9TqOmmTYIEvDL3nR_2sE_FW?usp=drive_link"

        },


        {
          code:
            "",

          name:
            "Nosocomial Infection Prevention",

          programme:
            "Perioperative Theatre Technician",

          icon:
            "🏥",

          description:
            "Resources covering healthcare-associated infections, transmission prevention, hand hygiene, personal protective equipment, environmental cleaning, sterilization, isolation precautions and infection-control practices in healthcare settings.",

          drive:
            "https://drive.google.com/drive/folders/1Ii4t6bc4LDE2wHobSORdEZxRbR0E6a88?usp=drive_link",

          learningPlanEmbed:
            "https://docs.google.com/document/d/e/2PACX-1vT1gKezmi-Foj03RRh7QTNrWnEdyJZKZxSkrP4Nl2EMQKHLl3T99oIWCjq5VFGxuw/pub?embedded=true",

          sessionPlanEmbed:
            "https://docs.google.com/document/d/e/2PACX-1vScvkYdIPIzqMbRtf41m1beGV-ay_wcFkh52pFaXZ0gHDSbPjmYG6M9N9NXFtwqWg/pub?embedded=true"

        }

      ],


      /* -------------------------------------------------------
         TERM 3 ASSESSMENTS

         Keep empty until the actual CAT/examination
         documents have been prepared and linked.
      -------------------------------------------------------- */

      assessments:
        [],


      /* -------------------------------------------------------
         TERM 3 LEARNING RESOURCES
      -------------------------------------------------------- */

      resources: {

        lectureNotes:
          "https://medical-notes-eight.vercel.app/",

        multimedia:
          "",

        presentations:
          "",

        revision:
          ""

      },


      /* -------------------------------------------------------
         TERM 3 TEACHING EVIDENCE
      -------------------------------------------------------- */

      evidence: {

        lessonPlans:
          "",

        preparation:
          "",

        reports:
          "",

        studentActivities:
          "",

        cpd:
          ""

      },

    },

    /* =======================================================
       2027 TERM 1

       JANUARY – APRIL
    ======================================================== */

    "2027-T1": {

      year:
        "2027",

      term:
        "Term 1",

      period:
        "January – April",

      label:
        "2027 Term 1 • January–April",

      startDate:
        "2027-01-01",

      endDate:
        "2027-04-30",

      status:
        "Upcoming Term",

      current:
        false,

      completeFile: "",

      units: [

        {
          code:
            "",

          name:
            "Human Anatomy 1",

          programme:
            "Clinical Medicine",

          icon:
            "🫀",

          description:
            "Foundational study of human structures, anatomical terminology, body organization and the relationships between organs and systems."

        },

        {
          code:
            "",

          name:
            "Pharmaceutics",

          programme:
            "Diploma Pharmacy",

          icon:
            "💊",

          description:
            "Study of pharmaceutical dosage forms, formulation principles, routes of administration, preparation, packaging, storage and quality."

        },

        {
          code:
            "",

          name:
            "Pharmacy Law & Ethics",

          programme:
            "Diploma Pharmacy",

          icon:
            "⚖️",

          description:
            "Study of pharmacy legislation, professional responsibilities, ethical principles and standards of pharmacy practice."

        },

        {
          code:
            "",

          name:
            "Human Anatomy 2",

          programme:
            "Clinical Medicine",

          icon:
            "🫀",

          description:
            "Further study of human body systems, organs, anatomical relationships and their relevance to clinical practice."

        },

        {
          code:
            "",

          name:
            "Medical Microbiology 1",

          programme:
            "Clinical Medicine",

          icon:
            "🦠",

          description:
            "Introduction to medically important microorganisms, infection, transmission, host response and principles of disease prevention."

        },

        {
          code:
            "",

          name:
            "Community Based Health Care",

          programme:
            "Clinical Medicine",

          icon:
            "🏥",

          description:
            "Study of primary health care, community health needs, health promotion and delivery of health services within communities."

        },

        {
          code:
            "",

          name:
            "Behavioural Sciences",

          programme:
            "Clinical Medicine",

          icon:
            "🧠",

          description:
            "Study of psychology, sociology, human behaviour, learning and their application in health care."

        }

      ],

      assessments: [],

      resources: {
        lectureNotes: "",
        multimedia: "",
        presentations: "",
        revision: ""
      },

      evidence: {
        lessonPlans: "",
        preparation: "",
        reports: "",
        studentActivities: "",
        cpd: ""
      }

    },


    /* =======================================================
       2027 TERM 2

       MAY – AUGUST
    ======================================================== */

    "2027-T2": {

      year: "2027",
      term: "Term 2",
      period: "May – August",
      label: "2027 Term 2 • May–August",
      startDate: "2027-05-01",
      endDate: "2027-08-31",
      status: "Upcoming Term",
      current: false,
      completeFile: "",
      units: [],
      assessments: [],
      resources: {
        lectureNotes: "",
        multimedia: "",
        presentations: "",
        revision: ""
      },
      evidence: {
        lessonPlans: "",
        preparation: "",
        reports: "",
        studentActivities: "",
        cpd: ""
      }

    },


    /* =======================================================
       2027 TERM 3

       SEPTEMBER – DECEMBER
    ======================================================== */

    "2027-T3": {

      year: "2027",
      term: "Term 3",
      period: "September – December",
      label: "2027 Term 3 • September–December",
      startDate: "2027-09-01",
      endDate: "2027-12-31",
      status: "Upcoming Term",
      current: false,
      completeFile: "",
      units: [],
      assessments: [],
      resources: {
        lectureNotes: "",
        multimedia: "",
        presentations: "",
        revision: ""
      },
      evidence: {
        lessonPlans: "",
        preparation: "",
        reports: "",
        studentActivities: "",
        cpd: ""
      }

    }

  }

};
