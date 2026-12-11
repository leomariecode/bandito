package com.bandito.app.ui.study

import android.webkit.JavascriptInterface
import com.bandito.app.work.WorkSession

/** Exposé à la page Bandito sous le nom `BanditoAndroid` : signale une interaction. */
class ActivityBridge(private val session: WorkSession) {
    @JavascriptInterface
    fun ping() = session.ping()

    companion object {
        const val NAME = "BanditoAndroid"

        /** Branché après chaque chargement : clics, frappe et défilement comptent comme du travail. */
        const val SCRIPT = """
(function () {
  if (window.__banditoPing) return;
  window.__banditoPing = true;
  var last = 0;
  function ping() {
    var n = Date.now();
    if (n - last < 2000) return;
    last = n;
    try { BanditoAndroid.ping(); } catch (e) {}
  }
  ['keydown', 'input', 'click', 'touchstart', 'scroll'].forEach(function (t) {
    document.addEventListener(t, ping, { passive: true, capture: true });
  });
})();
"""
    }
}
