package com.bandito.app.ui

import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.produceState
import kotlinx.coroutines.delay
import java.time.Instant
import java.time.ZoneId
import java.time.format.DateTimeFormatter

private val HOUR = DateTimeFormatter.ofPattern("HH'h'mm")

/** « 16h30 » */
fun clockTime(ms: Long): String = HOUR.format(Instant.ofEpochMilli(ms).atZone(ZoneId.systemDefault()))

/** « 9:05 » pour un compte à rebours en secondes. */
fun mmss(seconds: Int): String = "%d:%02d".format(seconds / 60, seconds % 60)

/** « 45 min », « 2 h », « 6 h 10 » */
fun duration(seconds: Long): String {
    val minutes = seconds / 60
    val h = minutes / 60
    val m = minutes % 60
    return when {
        h == 0L -> "$m min"
        m == 0L -> "$h h"
        else -> "$h h %02d".format(m)
    }
}

fun plural(n: Int, one: String, many: String) = "$n " + if (n > 1) many else one

/** L'heure courante, rafraîchie régulièrement pour les comptes à rebours. */
@Composable
fun rememberNow(periodMs: Long = 1_000L): Long {
    val now by produceState(System.currentTimeMillis()) {
        while (true) {
            delay(periodMs)
            value = System.currentTimeMillis()
        }
    }
    return now
}
