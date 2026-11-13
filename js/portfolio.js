/* =========================================================
   SELECTED TERM

   Term 3 2026 is the default because the current
   academic period is September–December.
========================================================= */

let selectedTerm =
  PORTFOLIO.currentTerm;

function applyTeacherProfile() {
  const profile = window.TEACHER_PROFILE;
  if (!profile) {
    throw new Error("Teacher profile data was not loaded. Check js/teacher-profile.js.");
  }

  const nameEl = document.getElementById("teacherName");
  const titleEl = document.getElementById("teacherPortfolioTitle");
  const institutionEl = document.getElementById("headerInstitution");
  const roleEl = document.getElementById("headerProfessionalTitle");
  const subjectAreasEl = document.getElementById("headerSubjectAreas");
  const logoEl = document.getElementById("institutionLogo");
  const eyebrowEl = document.getElementById("heroEyebrow");
  const experienceYearsEl = document.getElementById("experienceYears");
  const experienceLabelEl = document.getElementById("experienceLabel");

  if (nameEl) nameEl.textContent = profile.name || "Teacher";
  if (titleEl) titleEl.textContent = profile.portfolioTitle || "Teaching & Academic Portfolio";
  if (institutionEl) institutionEl.textContent = profile.institution || "";
  if (roleEl) roleEl.textContent = profile.professionalTitle || "";
  if (subjectAreasEl) subjectAreasEl.textContent = profile.subjectAreas || "";
  if (eyebrowEl) eyebrowEl.textContent = profile.heroEyebrow || "Teaching & Learning";
  if (experienceYearsEl) experienceYearsEl.textContent = profile.experienceYears || "—";
  if (experienceLabelEl) experienceLabelEl.textContent = profile.experienceLabel || "Years of Experience";
  if (logoEl) {
    logoEl.alt = profile.logoAlt || profile.institution || "Institution logo";
    if (profile.logoPath) {
      logoEl.src = profile.logoPath;
      logoEl.style.display = "block";
      logoEl.parentElement.classList.remove("logo-fallback");
    } else {
      logoEl.removeAttribute("src");
      logoEl.style.display = "none";
      logoEl.parentElement.classList.add("logo-fallback");
    }
  }

  const descriptionMeta = document.querySelector('meta[name="description"]');
  if (descriptionMeta && profile.metaDescription) {
    descriptionMeta.setAttribute("content", profile.metaDescription);
  }

  const ogTitleMeta = document.querySelector('meta[property="og:title"]');
  if (ogTitleMeta && profile.socialTitle) {
    ogTitleMeta.setAttribute("content", profile.socialTitle);
  }

  const ogDescriptionMeta = document.querySelector('meta[property="og:description"]');
  if (ogDescriptionMeta && profile.socialDescription) {
    ogDescriptionMeta.setAttribute("content", profile.socialDescription);
  }

  const twitterTitleMeta = document.querySelector('meta[name="twitter:title"]');
  if (twitterTitleMeta && profile.socialTitle) {
    twitterTitleMeta.setAttribute("content", profile.socialTitle);
  }

  const twitterDescriptionMeta = document.querySelector('meta[name="twitter:description"]');
  if (twitterDescriptionMeta && profile.socialDescription) {
    twitterDescriptionMeta.setAttribute("content", profile.socialDescription);
  }

  const themeColorMeta = document.querySelector('meta[name="theme-color"]');
  if (themeColorMeta && profile.themeColor) {
    themeColorMeta.setAttribute("content", profile.themeColor);
  }

  const siteNameMeta = document.querySelector('meta[property="og:site_name"]');
  if (siteNameMeta) {
    siteNameMeta.setAttribute("content", profile.name + " | Teaching Portfolio");
  }

  const ogImageMeta = document.querySelector('meta[property="og:image"]');
  const twitterImageMeta = document.querySelector('meta[name="twitter:image"]');
  const ogImageAltMeta = document.querySelector('meta[property="og:image:alt"]');
  const twitterImageAltMeta = document.querySelector('meta[name="twitter:image:alt"]');
  const logoUrl = profile.logoPath ? encodeURI(profile.logoPath) : "";
  if (ogImageMeta) ogImageMeta.setAttribute("content", logoUrl);
  if (twitterImageMeta) twitterImageMeta.setAttribute("content", logoUrl);
  if (ogImageAltMeta) ogImageAltMeta.setAttribute("content", profile.logoAlt || "Institution logo");
  if (twitterImageAltMeta) twitterImageAltMeta.setAttribute("content", profile.logoAlt || "Institution logo");

  document.querySelectorAll('link[rel="icon"], link[rel="apple-touch-icon"]').forEach(function(link) {
    if (profile.logoPath) link.setAttribute("href", encodeURI(profile.logoPath));
  });

  const root = document.documentElement;
  if (profile.primaryColor) root.style.setProperty("--primary", profile.primaryColor);
  if (profile.primaryDark) root.style.setProperty("--primary-dark", profile.primaryDark);
  if (profile.secondaryColor) root.style.setProperty("--secondary", profile.secondaryColor);

  if (profile.socialTitle) {
    document.title = profile.socialTitle;
  }

  const footerName = document.getElementById("footerTeacherName");
  if (footerName) footerName.textContent = profile.name || "Teacher";

  const footerPortfolio = document.getElementById("footerPortfolioTitle");
  if (footerPortfolio) footerPortfolio.textContent = profile.portfolioTitle || "Teaching & Academic Portfolio";

  const footerInstitution = document.getElementById("footerInstitutionText");
  if (footerInstitution) {
    footerInstitution.textContent = profile.institution
      ? "Academic records for " + profile.institution + " are organized by year and term."
      : "Academic records are organized by year and term.";
  }

  const footerCopyright = document.getElementById("footerCopyright");
  if (footerCopyright) footerCopyright.textContent = "© " + new Date().getFullYear() + " " + (profile.name || "Teacher");

  const profileSections = document.getElementById("profileSections");
  if (profileSections) {
    profileSections.replaceChildren();
    const sections = Array.isArray(profile.profileSections) ? profile.profileSections : [];
    sections.forEach(function(section) {
      if (!section.title || !section.text) return;

      const heading = document.createElement("h3");
      heading.textContent = section.title;
      const paragraph = document.createElement("p");
      paragraph.textContent = section.text;
      profileSections.append(heading, paragraph);
    });
  }
}

/* =========================================================
   GET SELECTED TERM
========================================================= */

function getCurrentTerm() {

  return PORTFOLIO.terms[selectedTerm];

}


/* =========================================================
   CHANGE TERM
========================================================= */

function changeTerm(termId) {


  if (!PORTFOLIO.terms[termId]) {

    return;

  }


  selectedTerm =
    termId;


  renderPortfolio();


  window.scrollTo({

    top:
      0,

    behavior:
      "smooth"

  });

}


/* =========================================================
   RENDER COMPLETE PORTFOLIO
========================================================= */

function renderPortfolio() {


  const term =
    getCurrentTerm();


  if (!term) {

    return;

  }


  updateTermDisplay(term);

  renderTermCompleteFile(term);

  renderTeachingUnits(term);

  renderAssessments(term);

  updateTermStats(term);

  updateResourceLinks(term);

  renderUnitEvidence(term);

  updateTermNotices(term);

}


/* =========================================================
   UPDATE TERM DISPLAY
========================================================= */

function updateTermDisplay(term) {


  document
    .querySelectorAll(".selected-term")
    .forEach(function(element) {

      element.textContent =
        term.label;

    });


  const status =
    document.getElementById(
      "termStatus"
    );


  if (status) {

    status.textContent =
      term.status;


    status.className =
      "term-badge";


    if (
      term.status ===
      "No Record"
    ) {

      status.classList.add(
        "gray"
      );

    }

  }

}


/* =========================================================
   TERM SELECTOR
========================================================= */

function renderTermSelector() {


  const selector =
    document.getElementById(
      "termSelector"
    );


  if (!selector) {

    return;

  }


  selector.innerHTML =
    "";


  Object.keys(
    PORTFOLIO.terms
  ).forEach(function(termId) {


    const term =
      PORTFOLIO.terms[termId];


    const option =
      document.createElement(
        "option"
      );


    option.value =
      termId;


    option.textContent =
      term.label;


    if (
      termId ===
      selectedTerm
    ) {

      option.selected =
        true;

    }


    selector.appendChild(
      option
    );

  });

}


/* =========================================================
   TERM NOTICES
========================================================= */

function updateTermNotices(term) {


  const teachingNotice =
    document.getElementById(
      "teachingNotice"
    );


  const resourceNotice =
    document.getElementById(
      "resourceNotice"
    );


  const evidenceNotice =
    document.getElementById(
      "evidenceNotice"
    );


  if (
    term.status ===
    "No Record"
  ) {


    const notice = `

      <div class="archive-notice">

        <strong>
          Archived Academic Period
        </strong>

        <p>

          No teaching, assessment or supporting
          portfolio records are currently entered
          for ${escapeHTML(term.label)}.

          This does not imply that no teaching
          activities occurred; it indicates that
          a portfolio record has not yet been
          entered for this period.

        </p>

      </div>

    `;


    if (teachingNotice) {

      teachingNotice.innerHTML =
        notice;

    }


    if (resourceNotice) {

      resourceNotice.innerHTML =
        notice;

    }


    if (evidenceNotice) {

      evidenceNotice.innerHTML =
        notice;

    }


  } else {


    const notice = `

      <div class="current-term-notice">

        <strong>
          Current Academic Period
        </strong>

        <p>

          This is the active teaching period:
          ${escapeHTML(term.period)}.

          Records added here belong specifically
          to ${escapeHTML(term.label)}.

        </p>

      </div>

    `;


    if (teachingNotice) {

      teachingNotice.innerHTML =
        notice;

    }


    if (resourceNotice) {

      resourceNotice.innerHTML =
        notice;

    }


    if (evidenceNotice) {

      evidenceNotice.innerHTML =
        notice;

    }

  }

}

/* =========================================================
   RENDER COMPLETE TERM FILE

   Displays the main academic folder for the selected
   academic term immediately before the individual
   teaching-unit records.
========================================================= */

function renderTermCompleteFile(term) {

  const container =
    document.getElementById(
      "termCompleteFile"
    );


  if (!container) {

    return;

  }


  container.innerHTML =
    "";


  const hasFile =
    term.completeFile &&
    typeof term.completeFile === "string" &&
    !term.completeFile.startsWith(
      "PASTE_"
    );


  if (!hasFile) {

    container.innerHTML = `

      <div class="archive-notice">

        <strong>
          Complete Term File Not Available
        </strong>

        <p>

          A complete academic folder has not yet
          been linked for ${escapeHTML(
            term.label
          )}.

        </p>

      </div>

    `;

    return;

  }


  container.innerHTML = `

    <div class="term-complete-file">


      <div class="file-icon">

        📁

      </div>


      <div class="file-content">


        <h3>

          Complete ${escapeHTML(
            term.year
          )} ${escapeHTML(
            term.term
          )} File

        </h3>


        <p>

          Open the complete academic folder for
          this term before accessing the individual
          unit records below.

        </p>


        <a
          class="button"
          href="${escapeAttribute(
            term.completeFile
          )}"
          target="_blank"
          rel="noopener noreferrer">

          Open Complete Term File

        </a>


      </div>


    </div>

  `;

}
/* =========================================================
   RENDER TEACHING UNITS
========================================================= */

function renderTeachingUnits(term) {


  const container =
    document.getElementById(
      "teachingUnits"
    );


  if (!container) {

    return;

  }


  container.innerHTML =
    "";


  if (
    !term.units ||
    term.units.length === 0
  ) {


    container.innerHTML = `

      <div class="empty-record">

        <div class="empty-icon">
          📋
        </div>

        <h3>
          No Teaching Record
        </h3>

        <p>

          There are currently no teaching units
          entered for ${escapeHTML(term.label)}.

          The academic record can be updated later
          without changing the structure of the
          portfolio.

        </p>

      </div>

    `;


    return;

  }


  term.units.forEach(
    function(unit) {


      const card =
        document.createElement(
          "div"
        );


      card.className =
        "card";


      const hasDrive =
        unit.drive &&
        !unit.drive.startsWith(
          "PASTE_"
        );

      const recordTypes = [
        "CATs",
        "Exams",
        "Lesson plans",
        "Session plans",
        "Learning resources"
      ];

      const unitRecords = recordTypes.map(
        function(recordType) {

          return hasDrive
            ? `
              <li>
                <a
                  href="${escapeAttribute(unit.drive)}"
                  target="_blank"
                  rel="noopener noreferrer">
                  <span>${escapeHTML(recordType)}</span>
                  <span class="unit-record-action">Open folder</span>
                </a>
              </li>
            `
            : `
              <li class="unit-record-unavailable">
                <span>${escapeHTML(recordType)}</span>
                <span class="unit-record-action">Not available</span>
              </li>
            `;

        }
      ).join("");


      card.innerHTML = `

        <div class="card-icon">

          ${escapeHTML(
            unit.icon ||
            "📚"
          )}

        </div>


        <h3>

          ${escapeHTML(
            unit.name
          )}

        </h3>


        <div class="card-meta">

          <strong>

            ${escapeHTML(
              unit.code ||
              "Unit code not entered"
            )}

          </strong>

          <br>

          ${escapeHTML(
            unit.programme ||
            "Programme not entered"
          )}

        </div>


        <p>

          ${escapeHTML(
            unit.description
          )}

        </p>

        <div class="unit-records">

          <h4>Records in this unit</h4>

          <p>Each link opens this unit's folder. Select the matching document inside.</p>

          <ul>
            ${unitRecords}
          </ul>

        </div>

      `;


      container.appendChild(
        card
      );

    }
  );

}


/* =========================================================
   RENDER UNIT-BASED TEACHING EVIDENCE
========================================================= */

function renderUnitEvidence(term) {

  const container =
    document.getElementById(
      "unitEvidence"
    );


  if (!container) {

    return;

  }


  container.innerHTML =
    "";


  if (
    !term.units ||
    term.units.length === 0
  ) {

    container.innerHTML = `
      <div class="empty-record">
        <div class="empty-icon">📋</div>
        <h3>No unit evidence for this term</h3>
        <p>Teaching evidence will appear here when units are added for ${escapeHTML(term.label)}.</p>
      </div>
    `;

    return;

  }


  const evidenceTypes = [
    "Lesson plans",
    "Session plans",
    "Teaching preparation",
    "Academic reports",
    "Student activities",
    "Professional development"
  ];


  term.units.forEach(
    function(unit) {

      const card =
        document.createElement(
          "article"
        );


      card.className =
        "card evidence-unit-card";


      const hasDrive =
        unit.drive &&
        !unit.drive.startsWith(
          "PASTE_"
        );


      const evidenceLinks =
        evidenceTypes.map(
          function(evidenceType) {

            return hasDrive
              ? `
                <li>
                  <a
                    href="${escapeAttribute(unit.drive)}"
                    target="_blank"
                    rel="noopener noreferrer">
                    <span>${escapeHTML(evidenceType)}</span>
                    <span class="unit-record-action">Open folder</span>
                  </a>
                </li>
              `
              : `
                <li class="unit-record-unavailable">
                  <span>${escapeHTML(evidenceType)}</span>
                  <span class="unit-record-action">Not available</span>
                </li>
              `;

          }
        ).join("");


      card.innerHTML = `
        <div class="card-icon">${escapeHTML(unit.icon || "📚")}</div>
        <h3>${escapeHTML(unit.name)}</h3>
        <div class="card-meta">
          <strong>${escapeHTML(unit.code || "Unit code not entered")}</strong><br>
          ${escapeHTML(unit.programme || "Programme not entered")}
        </div>
        <div class="unit-records">
          <h4>Supporting evidence</h4>
          <p>Each link opens this unit's folder. Select the matching document inside.</p>
          <ul>${evidenceLinks}</ul>
        </div>
      `;


      container.appendChild(
        card
      );

    }
  );

}


/* =========================================================
   RENDER ASSESSMENTS
========================================================= */

function renderAssessments(term) {


  const tbody =
    document.querySelector(
      "#assessmentTable tbody"
    );


  if (!tbody) {

    return;

  }


  tbody.innerHTML =
    "";


  if (
    !term.assessments ||
    term.assessments.length === 0
  ) {


    tbody.innerHTML = `

      <tr>

        <td colspan="5">

          No assessment records have been
          entered for ${escapeHTML(
            term.label
          )}.

        </td>

      </tr>

    `;


    return;

  }


  term.assessments.forEach(
    function(item) {


      const row =
        document.createElement(
          "tr"
        );


      const hasDocument =
        item.document &&
        !item.document.startsWith(
          "PASTE_"
        );


      row.innerHTML = `

        <td>

          ${escapeHTML(
            item.unit
          )}

        </td>


        <td>

          ${escapeHTML(
            item.assessment
          )}

        </td>


        <td>

          ${escapeHTML(
            item.programme
          )}

        </td>


        <td>

          ${
            hasDocument

            ?

            `

              <a
                class="button warning"
                href="${escapeAttribute(
                  item.document
                )}"
                target="_blank"
                rel="noopener noreferrer">

                Open

              </a>

            `

            :

            `

              <span class="document-status pending">

                Not uploaded

              </span>

            `
          }

        </td>


        <td>

          <span class="document-status">

            Drive Controlled

          </span>

        </td>

      `;


      tbody.appendChild(
        row
      );

    }
  );

}


/* =========================================================
   UPDATE STATISTICS
========================================================= */

function updateTermStats(term) {


  const unitCount =
    document.getElementById(
      "unitCount"
    );


  const assessmentCount =
    document.getElementById(
      "assessmentCount"
    );


  if (unitCount) {

    unitCount.textContent =
      term.units
        ? term.units.length
        : 0;

  }


  if (assessmentCount) {

    assessmentCount.textContent =
      term.assessments
        ? term.assessments.length
        : 0;

  }

}


/* =========================================================
   UPDATE RESOURCE LINKS
========================================================= */

function updateResourceLinks(term) {


  const resources =
    term.resources || {};


  setLink(
    "lectureNotesLink",
    resources.lectureNotes,
    "Open Course Notes"
  );


  setLink(
    "multimediaLink",
    resources.multimedia,
    "View Resources"
  );


  setLink(
    "presentationsLink",
    resources.presentations,
    "View Presentations"
  );


  setLink(
    "revisionLink",
    resources.revision,
    "View Materials"
  );

}


/* =========================================================
   SAFE LINK SETTER
========================================================= */

function setLink(
  id,
  url,
  label
) {


  const element =
    document.getElementById(id);


  if (!element) {

    return;

  }


  const valid =
    url &&
    typeof url === "string" &&
    !url.startsWith(
      "PASTE_"
    );


  let status =
    element.parentElement.querySelector(
      ".link-status"
    );


  if (!status) {

    status =
      document.createElement(
        "span"
      );


    status.className =
      "document-status pending link-status";


    status.textContent =
      "Not yet available for this term";


    element.parentElement.appendChild(
      status
    );

  }


  if (valid) {


    element.href =
      url;


    element.style.display =
      "inline-flex";


    status.hidden =
      true;


    if (label) {

      element.textContent =
        label;

    }


  } else {


    element.removeAttribute(
      "href"
    );


    element.style.display =
      "none";


    status.hidden =
      false;

  }

}


/* =========================================================
   HTML ESCAPING
========================================================= */

function escapeHTML(value) {


  return String(
    value ?? ""
  )

    .replace(
      /&/g,
      "&amp;"
    )

    .replace(
      /</g,
      "&lt;"
    )

    .replace(
      />/g,
      "&gt;"
    )

    .replace(
      /"/g,
      "&quot;"
    )

    .replace(
      /'/g,
      "&#039;"
    );

}


/* =========================================================
   ATTRIBUTE ESCAPING
========================================================= */

function escapeAttribute(value) {


  return String(
    value ?? ""
  )

    .replace(
      /&/g,
      "&amp;"
    )

    .replace(
      /"/g,
      "&quot;"
    )

    .replace(
      /</g,
      "&lt;"
    )

    .replace(
      />/g,
      "&gt;"
    );

}
