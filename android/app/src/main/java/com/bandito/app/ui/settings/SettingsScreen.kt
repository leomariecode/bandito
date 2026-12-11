package com.bandito.app.ui.settings

import androidx.compose.foundation.background
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.navigationBarsPadding
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.statusBarsPadding
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.verticalScroll
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.automirrored.filled.ArrowBack
import androidx.compose.material3.Icon
import androidx.compose.material3.IconButton
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Slider
import androidx.compose.material3.SliderDefaults
import androidx.compose.material3.Switch
import androidx.compose.material3.SwitchDefaults
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.unit.dp
import androidx.lifecycle.compose.LifecycleResumeEffect
import androidx.lifecycle.compose.collectAsStateWithLifecycle
import com.bandito.app.BuildConfig
import com.bandito.app.data.GuardStore
import com.bandito.app.domain.GuardPolicy
import com.bandito.app.domain.SocialApp
import com.bandito.app.guard.GuardStatus
import com.bandito.app.ui.BigButton
import com.bandito.app.ui.FrostCard
import com.bandito.app.ui.clockTime
import com.bandito.app.ui.plural
import com.bandito.app.ui.rememberNow
import com.bandito.app.ui.theme.Xmas

@Composable
fun SettingsScreen(store: GuardStore, onBack: () -> Unit) {
    val state by store.state.collectAsStateWithLifecycle()
    val context = LocalContext.current
    val now = rememberNow()
    var guardOn by remember { mutableStateOf(GuardStatus.isEnabled(context)) }
    LifecycleResumeEffect(Unit) {
        guardOn = GuardStatus.isEnabled(context)
        onPauseOrDispose { }
    }
    var hours by remember(state.unlockHours) { mutableStateOf(state.unlockHours.toFloat()) }

    Column(
        Modifier
            .fillMaxSize()
            .background(Xmas.sky)
            .statusBarsPadding()
            .navigationBarsPadding()
            .verticalScroll(rememberScrollState())
            .padding(horizontal = 20.dp, vertical = 8.dp),
        verticalArrangement = Arrangement.spacedBy(16.dp),
    ) {
        Row(verticalAlignment = Alignment.CenterVertically) {
            IconButton(onClick = onBack) {
                Icon(Icons.AutoMirrored.Filled.ArrowBack, contentDescription = "Retour", tint = Xmas.Snow)
            }
            Text("Réglages de l'atelier", style = MaterialTheme.typography.headlineSmall, color = Xmas.Snow)
        }

        FrostCard {
            Text("Durée de liberté", style = MaterialTheme.typography.titleMedium, color = Xmas.Snow)
            Text(
                "Après 15 minutes de révision, Instagram et X restent ouverts pendant " +
                    plural(hours.toInt(), "heure", "heures") + ".",
                style = MaterialTheme.typography.bodyMedium, color = Xmas.Muted,
            )
            Slider(
                value = hours,
                onValueChange = { hours = it },
                onValueChangeFinished = { store.update { GuardPolicy.withHours(it, hours.toInt()) } },
                valueRange = GuardPolicy.MIN_HOURS.toFloat()..GuardPolicy.MAX_HOURS.toFloat(),
                steps = GuardPolicy.MAX_HOURS - GuardPolicy.MIN_HOURS - 1,
                colors = SliderDefaults.colors(thumbColor = Xmas.Gold, activeTrackColor = Xmas.Gold, inactiveTrackColor = Xmas.Line),
            )
            Text(
                "Le changement vaut pour le prochain déverrouillage.",
                style = MaterialTheme.typography.bodyMedium, color = Xmas.Muted,
            )
        }

        FrostCard {
            Text("Applis gardées par les lutins", style = MaterialTheme.typography.titleMedium, color = Xmas.Snow)
            Spacer(Modifier.height(4.dp))
            for (app in SocialApp.entries) {
                Row(verticalAlignment = Alignment.CenterVertically, modifier = Modifier.padding(vertical = 4.dp)) {
                    Text(app.label, style = MaterialTheme.typography.bodyLarge, color = Xmas.Snow, modifier = Modifier.weight(1f))
                    Switch(
                        checked = app in state.blocked,
                        onCheckedChange = { on -> store.update { GuardPolicy.withBlocked(it, app, on) } },
                        colors = SwitchDefaults.colors(checkedTrackColor = Xmas.Berry, checkedThumbColor = Xmas.Snow),
                    )
                }
            }
        }

        FrostCard(border = if (guardOn) Xmas.PineLight else Xmas.Gold) {
            Text(
                if (guardOn) "🧝 Le lutin gardien veille" else "😴 Le lutin gardien dort",
                style = MaterialTheme.typography.titleMedium, color = Xmas.Snow,
            )
            Text(
                if (guardOn) "Le service d'accessibilité est actif." else "Active « Bandito · lutin gardien » dans l'accessibilité pour que le verrou fonctionne.",
                style = MaterialTheme.typography.bodyMedium, color = Xmas.Muted,
            )
            Spacer(Modifier.height(10.dp))
            BigButton("Ouvrir l'accessibilité", onClick = { context.startActivity(GuardStatus.accessibilitySettings()) }, color = Xmas.PineLight)
        }

        if (GuardPolicy.isUnlocked(state, now)) {
            FrostCard {
                Text("Libre jusqu'à ${clockTime(state.unlockedUntil)}", style = MaterialTheme.typography.titleMedium, color = Xmas.Snow)
                Text("Envie de te remettre au travail plus tôt ?", style = MaterialTheme.typography.bodyMedium, color = Xmas.Muted)
                Spacer(Modifier.height(10.dp))
                BigButton("Reverrouiller maintenant", onClick = { store.update(GuardPolicy::relock) })
            }
        }

        Text(
            "Seul le temps où tu touches, tapes ou fais défiler la page compte : au-delà d'une minute sans rien faire, le chrono se met en pause.\n" +
                "Bandito ${BuildConfig.VERSION_NAME} · ${plural(state.unlockCount, "déverrouillage mérité", "déverrouillages mérités")}",
            style = MaterialTheme.typography.bodyMedium, color = Xmas.Muted,
        )
        Spacer(Modifier.height(24.dp))
    }
}
