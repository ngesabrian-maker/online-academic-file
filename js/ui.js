/* =========================================================
   SECTION NAVIGATION
========================================================= */

function showSection(
  sectionId,
  button
) {


  document
    .querySelectorAll(
      ".section"
    )
    .forEach(function(section) {

      section.classList.remove(
        "active"
      );

    });


  const selected =
    document.getElementById(
      sectionId
    );

  if (!selected) {

    return;

  }


  selected.classList.add(
    "active"
  );


  document
    .querySelectorAll(
      ".nav-button"
    )
    .forEach(function(navButton) {

      navButton.removeAttribute(
        "aria-current"
      );

    });


  document
    .querySelectorAll(
      ".nav-button"
    )
    .forEach(function(btn) {

      btn.classList.remove(
        "active"
      );

    });


  if (button) {

    button.classList.add(
      "active"
    );

    button.setAttribute(
      "aria-current",
      "page"
    );

  }


  window.scrollTo({

    top:
      0,

    behavior:
      "smooth"

  });

}


/* =========================================================
   OPEN SECTION FROM OTHER BUTTONS
========================================================= */

function showSectionById(
  sectionId
) {


  const buttons =
    document.querySelectorAll(
      ".nav-button"
    );


  let matchingButton =
    null;


  buttons.forEach(
    function(button) {


      const onclickValue =
        button.getAttribute(
          "onclick"
        );


      if (
        onclickValue &&
        onclickValue.includes(
          "'" +
          sectionId +
          "'"
        )
      ) {

        matchingButton =
          button;

      }

    }
  );


  showSection(
    sectionId,
    matchingButton
  );

}


/* =========================================================
   SEARCH ASSESSMENTS
========================================================= */

function searchAssessments() {


  const input =
    document.getElementById(
      "assessmentSearch"
    );


  if (!input) {

    return;

  }


  const filter =
    input.value
      .toLowerCase()
      .trim();


  const rows =
    document.querySelectorAll(
      "#assessmentTable tbody tr"
    );


  rows.forEach(
    function(row) {


      const text =
        row.textContent
          .toLowerCase();


      row.style.display =
        text.includes(
          filter
        )
        ? ""
        : "none";

    }
  );

}


/* =========================================================
   INITIALIZE
========================================================= */

document.addEventListener(
  "DOMContentLoaded",
  function() {

    if (typeof applyTeacherProfile === "function") {
      applyTeacherProfile();
    }

    renderTermSelector();

    renderPortfolio();

  }
);
