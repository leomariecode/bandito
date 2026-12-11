package com.bandito.app.ui.home

import androidx.compose.foundation.background
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.navigationBarsPadding
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.statusBarsPadding
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.foundation.verticalScroll
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.Settings
import androidx.compose.material3.Icon
import androidx.compose.material3.IconButton
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.OutlinedButton
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.unit.dp
import androidx.lifecycle.compose.LifecycleResumeEffect
import androidx.lifecycle.compose.collectAsStateWithLifecycle
import com.bandito.app.data.GuardStore
import com.bandito.app.domain.GuardPolicy
import com.bandito.app.domain.GuardState
import com.bandito.app.guard.GuardStatus
import com.bandito.app.ui.BigButton
import com.bandito.app.ui.Elves
import com.bandito.app.ui.FrostCard
import com.bandito.app.ui.christmas.Dwarf
import com.bandito.app.ui.christmas.DwarfMood
import com.bandito.app.ui.christmas.Garland
import com.bandito.app.ui.christmas.PineForest
import com.bandito.app.ui.christmas.ProgressRing
import com.bandito.app.ui.christmas.Snowfall
import com.bandito.app.ui.clockTime
import com.bandito.app.ui.duration
import com.bandito.app.ui.mmss
import com.bandito.app.ui.plural
import com.bandito.app.ui.rememberNow
import com.bandito.app.ui.theme.Xmas
import java.time.LocalDate

@Composable
fun HomeScreen(store: GuardStore, onStudy: () -> Unit, onSettings: () -> Unit) {
    val state by store.state.collectAsStateWithLifecycle()
    val now = rememberNow()
    val context = LocalContext.current
    var guardOn by remember { mutableStateOf(GuardStatus.isEnabled(context)) }
    LifecycleResumeEffect(Unit) {
        guardOn = GuardStatus.isEnabled(context)
        onPauseOrDispose { }
    }
    val unlocked = GuardPolicy.isUnlocked(state, now)
    val today = LocalDate.now()

    Box(Modifier.fillMaxSize().background(Xmas.sky)) {
        Snowfall(Modifier.fillMaxSize())
        PineForest(Modifier.align(Alignment.BottomCenter).fillMaxWidth().height(150.dp))
        Column(
            Modifier
                .fillMaxSize()
                .statusBarsPadding()
                .navigationBarsPadding()
                .verticalScroll(rememberScrollState())
                .padding(horizontal = 20.dp),
            verticalArrangement = Arrangement.spacedBy(16.dp),
        ) {
            Garland(Modifier.fillMaxWidth().height(44.dp))
            Header(onSettings)
            GuardCard(state, now, unlocked)
            BigButton(
                text = if (unlocked) "Continuer à réviser 🎄" else "Au travail avec les lutins ! 🎄",
                onClick = onStudy,
            )
            if (!guardOn) SetupCard()
            StatsRow(state, today)
            FrostCard(container = Xmas.Pine.copy(alpha = 0.35f), border = Xmas.PineLight.copy(alpha = 0.5f)) {
                Text(Elves.ofTheDay(today), style = MaterialTheme.typography.bodyLarge, color = Xmas.Snow)
            }
            Spacer(Modifier.height(120.dp))
        }
    }
}

@Composable
private fun Header(onSettings: () -> Unit) {
    Row(verticalAlignment = Alignment.CenterVertically) {
        Column(Modifier.weight(1f)) {
            Text("Bandito", style = MaterialTheme.typography.displaySmall, color = Xmas.Snow)
            Text("L'atelier des lutins · révisions", style = MaterialTheme.typography.bodyMedium, color = Xmas.GoldSoft)
        }
        IconButton(onClick = onSettings) {
            Icon(Icons.Filled.Settings, contentDescription = "Réglages", tint = Xmas.Snow)
        }
    }
}

@Composable
private fun GuardCard(state: GuardState, now: Long, unlocked: Boolean) {
    val apps = state.blocked.joinToString(" et ") { it.label.substringBefore(" (") }.ifEmpty { "Aucune appli" }
    FrostCard {
        Column(Modifier.fillMaxWidth(), horizontalAlignment = Alignment.CenterHorizontally) {
            ProgressRing(
                progress = if (unlocked) 1f else GuardPolicy.progressFraction(state),
                modifier = Modifier.size(230.dp),
            ) {
                Dwarf(Modifier.size(150.dp), mood = if (unlocked) DwarfMood.CHEER else DwarfMood.GUARD)
            }
            Spacer(Modifier.height(12.dp))
            if (unlocked) {
                Pill("🎁 Libre jusqu'à ${clockTime(state.unlockedUntil)}", Xmas.PineLight)
                Spacer(Modifier.height(10.dp))
                Text(
                    "$apps : encore ${duration((state.unlockedUntil - now) / 1000)} de liberté.",
                    style = MaterialTheme.typography.bodyLarge, color = Xmas.Muted, textAlign = TextAlign.Center,
                )
            } else {
                Pill("🔒 $apps ${if (state.blocked.size > 1) "gardés" else "gardé"} par les lutins", Xmas.Berry)
                Spacer(Modifier.height(10.dp))
                Text(
                    mmss(GuardPolicy.remainingSeconds(state)),
                    style = MaterialTheme.typography.headlineMedium, color = Xmas.Snow,
                )
                Text(
                    "de révision pour les libérer pendant ${plural(state.unlockHours, "heure", "heures")}",
                    style = MaterialTheme.typography.bodyLarge, color = Xmas.Muted, textAlign = TextAlign.Center,
                )
            }
        }
    }
}

@Composable
private fun Pill(text: String, color: androidx.compose.ui.graphics.Color) {
    Text(
        text,
        modifier = Modifier
            .background(color.copy(alpha = 0.22f), RoundedCornerShape(50))
            .padding(horizontal = 14.dp, vertical = 6.dp),
        color = Xmas.Snow,
        style = MaterialTheme.typography.titleMedium,
    )
}

@Composable
private fun StatsRow(state: GuardState, today: LocalDate) {
    Row(horizontalArrangement = Arrangement.spacedBy(10.dp)) {
        Stat("Aujourd'hui", duration(GuardPolicy.todaySeconds(state, today).toLong()), Modifier.weight(1f))
        Stat("Série", "🔥 " + plural(GuardPolicy.currentStreak(state, today), "jour", "jours"), Modifier.weight(1f))
        Stat("Total", duration(state.totalSeconds), Modifier.weight(1f))
    }
}

@Composable
private fun Stat(label: String, value: String, modifier: Modifier) {
    Column(
        modifier
            .background(Xmas.Raised.copy(alpha = 0.92f), RoundedCornerShape(18.dp))
            .padding(vertical = 14.dp, horizontal = 10.dp),
        horizontalAlignment = Alignment.CenterHorizontally,
    ) {
        Text(value, style = MaterialTheme.typography.titleMedium, color = Xmas.Snow, fontWeight = FontWeight.Bold, textAlign = TextAlign.Center)
        Text(label, style = MaterialTheme.typography.bodyMedium, color = Xmas.Muted)
    }
}

/** Mode d'emploi pour activer le service d'accessibilité (avec le piège d'Android 13+). */
@Composable
private fun SetupCard() {
    val context = LocalContext.current
    FrostCard(border = Xmas.Gold) {
        Text("Réveille le lutin gardien", style = MaterialTheme.typography.headlineSmall, color = Xmas.GoldSoft)
        Spacer(Modifier.height(6.dp))
        Text(
            "Pour verrouiller Instagram et X, active « Bandito · lutin gardien » dans les réglages d'accessibilité. " +
                "Il ne lit que le nom de l'appli ouverte, rien d'autre.",
            style = MaterialTheme.typography.bodyMedium, color = Xmas.Snow,
        )
        Spacer(Modifier.height(6.dp))
        Text(
            "Si Android affiche « Paramètre restreint » : ouvre la fiche de l'appli, touche ⋮ en haut à droite, " +
                "puis « Autoriser les paramètres restreints », et recommence.",
            style = MaterialTheme.typography.bodyMedium, color = Xmas.Muted,
        )
        Spacer(Modifier.height(12.dp))
        BigButton("Ouvrir l'accessibilité", onClick = { context.startActivity(GuardStatus.accessibilitySettings()) }, color = Xmas.PineLight)
        Spacer(Modifier.height(8.dp))
        OutlinedButton(
            onClick = { context.startActivity(GuardStatus.appDetails(context)) },
            modifier = Modifier.fillMaxWidth(),
        ) { Text("Fiche de l'appli (paramètres restreints)", color = Xmas.Snow) }
    }
}
