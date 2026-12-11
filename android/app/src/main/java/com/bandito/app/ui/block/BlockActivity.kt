package com.bandito.app.ui.block

import android.content.Context
import android.content.Intent
import android.os.Bundle
import androidx.activity.ComponentActivity
import androidx.activity.SystemBarStyle
import androidx.activity.compose.BackHandler
import androidx.activity.compose.setContent
import androidx.activity.enableEdgeToEdge
import androidx.compose.foundation.background
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.navigationBarsPadding
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.statusBarsPadding
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Text
import androidx.compose.material3.TextButton
import androidx.compose.runtime.getValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.unit.dp
import androidx.lifecycle.compose.collectAsStateWithLifecycle
import android.graphics.Color as AndroidColor
import com.bandito.app.BanditoApp
import com.bandito.app.domain.GuardPolicy
import com.bandito.app.domain.SocialApp
import com.bandito.app.ui.BigButton
import com.bandito.app.ui.MainActivity
import com.bandito.app.ui.christmas.Dwarf
import com.bandito.app.ui.christmas.DwarfMood
import com.bandito.app.ui.christmas.PineForest
import com.bandito.app.ui.christmas.ProgressRing
import com.bandito.app.ui.christmas.Snowfall
import com.bandito.app.ui.mmss
import com.bandito.app.ui.plural
import com.bandito.app.ui.theme.BanditoTheme
import com.bandito.app.ui.theme.Xmas

/** « Halte-là ! » : l'écran qui remplace Instagram ou X tant que le travail n'est pas fait. */
class BlockActivity : ComponentActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        enableEdgeToEdge(
            statusBarStyle = SystemBarStyle.dark(AndroidColor.TRANSPARENT),
            navigationBarStyle = SystemBarStyle.dark(AndroidColor.TRANSPARENT),
        )
        super.onCreate(savedInstanceState)
        val app = intent.getStringExtra(EXTRA_APP)?.let { n -> SocialApp.entries.firstOrNull { it.name == n } } ?: SocialApp.INSTAGRAM
        val store = BanditoApp.store(this)
        setContent {
            BanditoTheme {
                val state by store.state.collectAsStateWithLifecycle()
                BackHandler { goHome() }
                Box(Modifier.fillMaxSize().background(Xmas.sky)) {
                    Snowfall(Modifier.fillMaxSize(), count = 90)
                    PineForest(Modifier.align(Alignment.BottomCenter).fillMaxWidth().height(170.dp))
                    Column(
                        Modifier.fillMaxSize().statusBarsPadding().navigationBarsPadding().padding(28.dp),
                        horizontalAlignment = Alignment.CenterHorizontally,
                        verticalArrangement = Arrangement.Center,
                    ) {
                        Text("Halte-là !", style = MaterialTheme.typography.displaySmall, color = Xmas.Snow)
                        Spacer(Modifier.height(4.dp))
                        Text(
                            "${app.label.substringBefore(" (")} est gardé par les lutins de Bandito.",
                            style = MaterialTheme.typography.bodyLarge, color = Xmas.GoldSoft, textAlign = TextAlign.Center,
                        )
                        Spacer(Modifier.height(20.dp))
                        ProgressRing(GuardPolicy.progressFraction(state), Modifier.size(220.dp)) {
                            Dwarf(Modifier.size(150.dp), mood = DwarfMood.GUARD)
                        }
                        Spacer(Modifier.height(16.dp))
                        Text(
                            "Encore ${mmss(GuardPolicy.remainingSeconds(state))} de révision et la porte s'ouvre pendant " +
                                plural(state.unlockHours, "heure", "heures") + ".",
                            style = MaterialTheme.typography.titleMedium, color = Xmas.Snow, textAlign = TextAlign.Center,
                        )
                        Spacer(Modifier.height(28.dp))
                        BigButton("Réviser maintenant 📚", onClick = {
                            startActivity(MainActivity.studyIntent(this@BlockActivity))
                            finish()
                        })
                        Spacer(Modifier.height(8.dp))
                        TextButton(onClick = { goHome() }) { Text("Plus tard", color = Xmas.Muted) }
                    }
                }
            }
        }
    }

    private fun goHome() {
        startActivity(Intent(Intent.ACTION_MAIN).addCategory(Intent.CATEGORY_HOME).addFlags(Intent.FLAG_ACTIVITY_NEW_TASK))
        finish()
    }

    companion object {
        private const val EXTRA_APP = "app"

        fun intent(context: Context, app: SocialApp): Intent =
            Intent(context, BlockActivity::class.java)
                .putExtra(EXTRA_APP, app.name)
                .addFlags(Intent.FLAG_ACTIVITY_NEW_TASK or Intent.FLAG_ACTIVITY_CLEAR_TOP or Intent.FLAG_ACTIVITY_NO_ANIMATION)
    }
}
