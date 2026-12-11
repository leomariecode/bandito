package com.bandito.app.guard

import android.accessibilityservice.AccessibilityService
import android.os.Handler
import android.os.Looper
import android.os.SystemClock
import android.view.accessibility.AccessibilityEvent
import com.bandito.app.BanditoApp
import com.bandito.app.domain.GuardPolicy
import com.bandito.app.domain.SocialApp
import com.bandito.app.ui.block.BlockActivity

/**
 * Le lutin gardien. Il ne regarde que le nom de l'appli qui passe au premier plan.
 * Si c'est Instagram ou X et que les 15 minutes ne sont pas faites, il renvoie à
 * l'écran d'accueil du téléphone et affiche l'écran de blocage.
 * Quand une période de liberté se termine pendant qu'on est sur l'appli, il la
 * referme aussi.
 */
class GuardAccessibilityService : AccessibilityService() {
    private val handler = Handler(Looper.getMainLooper())
    private var foregroundPackage: String? = null
    private var lastBlockAt = 0L
    private val recheck = Runnable { checkForeground() }

    override fun onServiceConnected() {
        super.onServiceConnected()
        checkForeground()
    }

    override fun onAccessibilityEvent(event: AccessibilityEvent?) {
        if (event?.eventType != AccessibilityEvent.TYPE_WINDOW_STATE_CHANGED) return
        val pkg = event.packageName?.toString() ?: return
        if (pkg in TRANSIENT_PACKAGES) return
        foregroundPackage = pkg
        checkForeground()
    }

    private fun checkForeground() {
        handler.removeCallbacks(recheck)
        val app = foregroundPackage?.let(SocialApp::fromPackage) ?: return
        val store = BanditoApp.store(this)
        val now = System.currentTimeMillis()
        val state = store.current
        if (GuardPolicy.shouldBlock(state, app, now)) {
            block(app)
        } else if (app in state.blocked) {
            // Libre pour l'instant : on repasse quand la liberté expire.
            handler.postDelayed(recheck, state.unlockedUntil - now + 1_000L)
        }
    }

    private fun block(app: SocialApp) {
        val t = SystemClock.elapsedRealtime()
        if (t - lastBlockAt < 1_200L) return
        lastBlockAt = t
        performGlobalAction(GLOBAL_ACTION_HOME)
        startActivity(BlockActivity.intent(this, app))
    }

    override fun onInterrupt() = Unit

    override fun onDestroy() {
        handler.removeCallbacksAndMessages(null)
        super.onDestroy()
    }

    private companion object {
        /** Fenêtres qui passent par-dessus une appli sans la quitter. */
        val TRANSIENT_PACKAGES = setOf(
            "com.android.systemui",
            "com.google.android.inputmethod.latin",
            "com.samsung.android.honeyboard",
            "com.touchtype.swiftkey",
        )
    }
}
