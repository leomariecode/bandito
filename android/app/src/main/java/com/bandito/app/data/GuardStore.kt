package com.bandito.app.data

import android.content.Context
import com.bandito.app.domain.GuardState
import com.bandito.app.domain.SocialApp
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.flow.asStateFlow

/**
 * Source unique de vérité : l'état vit en mémoire (lu instantanément par le
 * service gardien) et chaque changement est écrit dans les SharedPreferences.
 */
class GuardStore(context: Context) {
    private val prefs = context.getSharedPreferences("bandito_guard", Context.MODE_PRIVATE)
    private val _state = MutableStateFlow(read())
    val state: StateFlow<GuardState> = _state.asStateFlow()

    val current: GuardState get() = _state.value

    @Synchronized
    fun update(transform: (GuardState) -> GuardState): GuardState {
        val next = transform(_state.value)
        if (next != _state.value) {
            _state.value = next
            write(next)
        }
        return next
    }

    private fun read(): GuardState {
        val d = GuardState()
        return GuardState(
            unlockHours = prefs.getInt(K_HOURS, d.unlockHours),
            progressSeconds = prefs.getInt(K_PROGRESS, d.progressSeconds),
            unlockedUntil = prefs.getLong(K_UNTIL, d.unlockedUntil),
            blocked = prefs.getStringSet(K_BLOCKED, null)
                ?.mapNotNull { name -> SocialApp.entries.firstOrNull { it.name == name } }
                ?.toSet() ?: d.blocked,
            dayKey = prefs.getString(K_DAY, d.dayKey) ?: d.dayKey,
            todaySeconds = prefs.getInt(K_TODAY, d.todaySeconds),
            lastStudyDay = prefs.getString(K_LAST_DAY, d.lastStudyDay) ?: d.lastStudyDay,
            streak = prefs.getInt(K_STREAK, d.streak),
            totalSeconds = prefs.getLong(K_TOTAL, d.totalSeconds),
            unlockCount = prefs.getInt(K_UNLOCKS, d.unlockCount),
        )
    }

    private fun write(s: GuardState) {
        prefs.edit()
            .putInt(K_HOURS, s.unlockHours)
            .putInt(K_PROGRESS, s.progressSeconds)
            .putLong(K_UNTIL, s.unlockedUntil)
            .putStringSet(K_BLOCKED, s.blocked.map { it.name }.toSet())
            .putString(K_DAY, s.dayKey)
            .putInt(K_TODAY, s.todaySeconds)
            .putString(K_LAST_DAY, s.lastStudyDay)
            .putInt(K_STREAK, s.streak)
            .putLong(K_TOTAL, s.totalSeconds)
            .putInt(K_UNLOCKS, s.unlockCount)
            .apply()
    }

    private companion object {
        const val K_HOURS = "unlock_hours"
        const val K_PROGRESS = "progress_seconds"
        const val K_UNTIL = "unlocked_until"
        const val K_BLOCKED = "blocked_apps"
        const val K_DAY = "day_key"
        const val K_TODAY = "today_seconds"
        const val K_LAST_DAY = "last_study_day"
        const val K_STREAK = "streak"
        const val K_TOTAL = "total_seconds"
        const val K_UNLOCKS = "unlock_count"
    }
}
