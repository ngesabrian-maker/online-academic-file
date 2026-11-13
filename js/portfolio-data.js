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

          programme:
            "Clinical Medicine",

          icon:
            "🫀",

          description:
            "Teaching and learning activities covering structural organization, anatomical terminology, body cavities, body systems, organs, anatomical relationships and relevant clinical applications.",

          drive:
            "https://drive.google.com/drive/folders/19bOJSmZyMfe63AIvXq_CHO0h7Q7rxAL1?usp=drive_link"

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

          drive:
            "https://drive.google.com/drive/folders/1NcO0lsxnNREvD9jsm2qDCpFmeNaUmFrX?usp=drive_link"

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
            "https://drive.google.com/drive/folders/1Ii4t6bc4LDE2wHobSORdEZxRbR0E6a88?usp=drive_link"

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

      }

    }

  }

};
