package com.bandito.app.domain

import java.time.LocalDate

/** Règles du verrou, sans dépendance Android : testées dans GuardPolicyTest. */
object GuardPolicy {
    /** 15 minutes de travail effectif pour libérer les réseaux. */
    const val TARGET_SECONDS = 15 * 60
    const val DEFAULT_HOURS = 2
    const val MIN_HOURS = 1
    const val MAX_HOURS = 12
    private const val HOUR_MS = 3_600_000L

    data class WorkResult(val state: GuardState, val unlockedNow: Boolean)

    fun isUnlocked(s: GuardState, now: Long): Boolean = now < s.unlockedUntil

    fun shouldBlock(s: GuardState, app: SocialApp, now: Long): Boolean =
        app in s.blocked && !isUnlocked(s, now)

    fun remainingSeconds(s: GuardState): Int = (TARGET_SECONDS - s.progressSeconds).coerceAtLeast(0)

    fun progressFraction(s: GuardState): Float = s.progressSeconds.toFloat() / TARGET_SECONDS

    /**
     * Ajoute du travail. Tant que les réseaux sont verrouillés, il compte pour le
     * prochain déverrouillage ; une fois les 15 minutes atteintes, ils sont libres
     * pendant [GuardState.unlockHours] heures et le compteur repart de zéro.
     */
    fun addWork(s: GuardState, seconds: Int, now: Long, today: LocalDate): WorkResult {
        if (seconds <= 0) return WorkResult(s, false)
        val key = today.toString()
        val yesterday = today.minusDays(1).toString()
        var next = s.copy(
            dayKey = key,
            todaySeconds = (if (s.dayKey == key) s.todaySeconds else 0) + seconds,
            totalSeconds = s.totalSeconds + seconds,
            lastStudyDay = key,
            streak = when (s.lastStudyDay) {
                key -> s.streak
                yesterday -> s.streak + 1
                else -> 1
            },
        )
        if (isUnlocked(next, now)) return WorkResult(next, false)
        val progress = next.progressSeconds + seconds
        if (progress < TARGET_SECONDS) return WorkResult(next.copy(progressSeconds = progress), false)
        next = next.copy(
            progressSeconds = 0,
            unlockedUntil = now + next.unlockHours * HOUR_MS,
            unlockCount = next.unlockCount + 1,
        )
        return WorkResult(next, true)
    }

    fun todaySeconds(s: GuardState, today: LocalDate): Int =
        if (s.dayKey == today.toString()) s.todaySeconds else 0

    /** La série tombe à zéro si ni aujourd'hui ni hier n'ont vu de travail. */
    fun currentStreak(s: GuardState, today: LocalDate): Int =
        if (s.lastStudyDay == today.toString() || s.lastStudyDay == today.minusDays(1).toString()) s.streak else 0

    fun withHours(s: GuardState, hours: Int): GuardState =
        s.copy(unlockHours = hours.coerceIn(MIN_HOURS, MAX_HOURS))

    fun withBlocked(s: GuardState, app: SocialApp, blocked: Boolean): GuardState =
        s.copy(blocked = if (blocked) s.blocked + app else s.blocked - app)

    fun relock(s: GuardState): GuardState = s.copy(unlockedUntil = 0L)
}
