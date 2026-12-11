package com.bandito.app.domain

/**
 * Tout l'état persistant de l'appli.
 *
 * @property unlockHours durée de liberté gagnée après 15 minutes de travail.
 * @property progressSeconds travail accumulé vers le prochain déverrouillage.
 * @property unlockedUntil instant (ms) jusqu'auquel Instagram et X sont libres.
 * @property dayKey jour (ISO) auquel se rapporte [todaySeconds].
 * @property lastStudyDay dernier jour (ISO) avec du travail, pour la série.
 */
data class GuardState(
    val unlockHours: Int = GuardPolicy.DEFAULT_HOURS,
    val progressSeconds: Int = 0,
    val unlockedUntil: Long = 0L,
    val blocked: Set<SocialApp> = SocialApp.entries.toSet(),
    val dayKey: String = "",
    val todaySeconds: Int = 0,
    val lastStudyDay: String = "",
    val streak: Int = 0,
    val totalSeconds: Long = 0L,
    val unlockCount: Int = 0,
)
