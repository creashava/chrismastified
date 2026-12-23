/* The settings you are most likely to change. Save the file and refresh the page. */
const SETTINGS = {
  // Links from the Google Form. Each opens the form with that choice already made.
  form: {
    free: "https://docs.google.com/forms/d/e/1FAIpQLSd6CRCQPx7SA6O6MZvCtvilbCsUnhFF6KzjOFQYfYDX2SYCBA/viewform?usp=pp_url&entry.1643200733=Free+entry+(%E2%82%B90)",
    coffeeHot: "https://docs.google.com/forms/d/e/1FAIpQLSd6CRCQPx7SA6O6MZvCtvilbCsUnhFF6KzjOFQYfYDX2SYCBA/viewform?usp=pp_url&entry.1643200733=Coffee+pass,+%E2%82%B9199+(coffee+included)&entry.244003820=Hot",
    coffeeCold: "https://docs.google.com/forms/d/e/1FAIpQLSd6CRCQPx7SA6O6MZvCtvilbCsUnhFF6KzjOFQYfYDX2SYCBA/viewform?usp=pp_url&entry.1643200733=Coffee+pass,+%E2%82%B9199+(coffee+included)&entry.244003820=Cold",
    snackHot: "https://docs.google.com/forms/d/e/1FAIpQLSd6CRCQPx7SA6O6MZvCtvilbCsUnhFF6KzjOFQYfYDX2SYCBA/viewform?usp=pp_url&entry.1643200733=Coffee+%2B+Snack+pass,+%E2%82%B9299+(coffee+and+snack+included)&entry.244003820=Hot",
    snackCold: "https://docs.google.com/forms/d/e/1FAIpQLSd6CRCQPx7SA6O6MZvCtvilbCsUnhFF6KzjOFQYfYDX2SYCBA/viewform?usp=pp_url&entry.1643200733=Coffee+%2B+Snack+pass,+%E2%82%B9299+(coffee+and+snack+included)&entry.244003820=Cold",
  },

  // After this moment the buttons stop offering passes. The form closes itself at the same time.
  closes: "2026-12-26T21:00:00+05:30",

  // Copied by "Copy the UPI ID". If this ever changes, the two QR pictures (assets/pay-199.png and pay-299.png) must change too.
  upi: "7411198298-2@ibl",
};
