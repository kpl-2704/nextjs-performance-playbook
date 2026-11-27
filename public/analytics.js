// The same 350 ms of "vendor" work as the /before page, split into small
// chunks that only run when the browser is idle, so it never blocks input.
(function () {
  var remaining = 350;
  var idle =
    window.requestIdleCallback ||
    function (cb) {
      return setTimeout(function () {
        cb({ timeRemaining: function () { return 8; } });
      }, 1);
    };

  function work(deadline) {
    while (remaining > 0 && deadline.timeRemaining() > 2) {
      var end = performance.now() + 2;
      while (performance.now() < end) {
        // busy-wait in 2 ms slices
      }
      remaining -= 2;
    }
    if (remaining > 0) idle(work);
  }

  idle(work);
})();
