$(function () {
  // Smoothly reveal the team cards when the home page loads.
  $(".member-card").each(function (index) {
    $(this).hide().delay(index * 100).fadeIn(350);
  });

  // Print the currently open resume or bio-data page.
  $("#printPage").on("click", function () {
    window.print();
  });

  // Small interaction for the mobile navigation menu.
  $("#menuToggle").on("click", function () {
    $(".nav-links").slideToggle(180);
  });
});
