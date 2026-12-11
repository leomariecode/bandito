package com.bandito.app.domain

import org.junit.Assert.assertEquals
import org.junit.Assert.assertFalse
import org.junit.Assert.assertTrue
import org.junit.Test
import java.time.LocalDate

class GuardPolicyTest {
    private val day = LocalDate.of(2026, 12, 11)
    private val t0 = 1_000_000L

    @Test fun `bloque par défaut`() {
        val s = GuardState()
        assertTrue(GuardPolicy.shouldBlock(s, SocialApp.INSTAGRAM, t0))
        assertTrue(GuardPolicy.shouldBlock(s, SocialApp.X, t0))
    }

    @Test fun `quinze minutes débloquent pour la durée choisie`() {
        var s = GuardPolicy.withHours(GuardState(), 3)
        repeat(GuardPolicy.TARGET_SECONDS - 1) { s = GuardPolicy.addWork(s, 1, t0, day).state }
        assertTrue(GuardPolicy.shouldBlock(s, SocialApp.INSTAGRAM, t0))
        val r = GuardPolicy.addWork(s, 1, t0, day)
        assertTrue(r.unlockedNow)
        assertEquals(t0 + 3 * 3_600_000L, r.state.unlockedUntil)
        assertEquals(0, r.state.progressSeconds)
        assertFalse(GuardPolicy.shouldBlock(r.state, SocialApp.INSTAGRAM, t0 + 1))
        assertTrue(GuardPolicy.shouldBlock(r.state, SocialApp.INSTAGRAM, r.state.unlockedUntil))
    }

    @Test fun `le travail pendant la liberté ne compte pas pour le prochain déblocage`() {
        val s = GuardState(unlockedUntil = t0 + 10_000, progressSeconds = 0)
        val r = GuardPolicy.addWork(s, 60, t0, day)
        assertFalse(r.unlockedNow)
        assertEquals(0, r.state.progressSeconds)
        assertEquals(60, r.state.todaySeconds)
    }

    @Test fun `une appli décochée n'est pas bloquée`() {
        val s = GuardPolicy.withBlocked(GuardState(), SocialApp.X, false)
        assertFalse(GuardPolicy.shouldBlock(s, SocialApp.X, t0))
        assertTrue(GuardPolicy.shouldBlock(s, SocialApp.INSTAGRAM, t0))
    }

    @Test fun `série de jours`() {
        var s = GuardPolicy.addWork(GuardState(), 10, t0, day).state
        assertEquals(1, s.streak)
        s = GuardPolicy.addWork(s, 10, t0, day).state
        assertEquals(1, s.streak)
        s = GuardPolicy.addWork(s, 10, t0, day.plusDays(1)).state
        assertEquals(2, s.streak)
        assertEquals(10, GuardPolicy.todaySeconds(s, day.plusDays(1)))
        assertEquals(2, GuardPolicy.currentStreak(s, day.plusDays(2)))
        assertEquals(0, GuardPolicy.currentStreak(s, day.plusDays(3)))
        s = GuardPolicy.addWork(s, 10, t0, day.plusDays(5)).state
        assertEquals(1, s.streak)
    }

    @Test fun `durée bornée et reverrouillage`() {
        assertEquals(GuardPolicy.MAX_HOURS, GuardPolicy.withHours(GuardState(), 99).unlockHours)
        assertEquals(GuardPolicy.MIN_HOURS, GuardPolicy.withHours(GuardState(), 0).unlockHours)
        val s = GuardPolicy.relock(GuardState(unlockedUntil = t0 + 5))
        assertTrue(GuardPolicy.shouldBlock(s, SocialApp.INSTAGRAM, t0))
    }

    @Test fun `paquets reconnus`() {
        assertEquals(SocialApp.INSTAGRAM, SocialApp.fromPackage("com.instagram.android"))
        assertEquals(SocialApp.X, SocialApp.fromPackage("com.twitter.android"))
        assertEquals(null, SocialApp.fromPackage("com.whatsapp"))
    }
}
