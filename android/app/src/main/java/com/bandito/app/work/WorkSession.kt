package com.bandito.app.work

import com.bandito.app.data.GuardStore
import com.bandito.app.domain.GuardPolicy
import kotlinx.coroutines.delay
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.flow.asStateFlow
import java.time.LocalDate

/**
 * Chronomètre de travail effectif. Une seconde ne compte que si l'écran Bandito
 * est au premier plan ([track] tourne) et que l'élève a touché, tapé ou fait défiler
 * la page dans la dernière minute : laisser l'appli ouverte sans rien faire ne
 * débloque rien.
 */
class WorkSession(
    private val store: GuardStore,
    private val clock: () -> Long = System::currentTimeMillis,
) {
    @Volatile
    private var lastActivity = 0L

    private val _active = MutableStateFlow(false)
    val active: StateFlow<Boolean> = _active.asStateFlow()

    /** Appelé à chaque interaction avec la page (toucher, clavier, défilement). */
    fun ping() {
        lastActivity = clock()
        _active.value = true
    }

    /** Boucle à lancer pendant que l'écran est visible ; [onUnlocked] reçoit l'heure de fin de liberté. */
    suspend fun track(onUnlocked: (Long) -> Unit) {
        ping() // ouvrir l'écran compte comme le début d'une séance
        while (true) {
            delay(TICK_MS)
            val now = clock()
            val isActive = now - lastActivity <= IDLE_LIMIT_MS
            _active.value = isActive
            if (!isActive) continue
            var unlockedUntil = 0L
            store.update { s ->
                val r = GuardPolicy.addWork(s, 1, now, LocalDate.now())
                if (r.unlockedNow) unlockedUntil = r.state.unlockedUntil
                r.state
            }
            if (unlockedUntil > 0) onUnlocked(unlockedUntil)
        }
    }

    companion object {
        const val TICK_MS = 1_000L
        const val IDLE_LIMIT_MS = 60_000L
    }
}
