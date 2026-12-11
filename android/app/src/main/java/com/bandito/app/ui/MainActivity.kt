package com.bandito.app.ui

import android.content.Context
import android.content.Intent
import android.os.Bundle
import androidx.activity.ComponentActivity
import androidx.activity.SystemBarStyle
import androidx.activity.compose.BackHandler
import androidx.activity.compose.setContent
import androidx.activity.enableEdgeToEdge
import androidx.compose.animation.AnimatedContent
import androidx.compose.animation.fadeIn
import androidx.compose.animation.fadeOut
import androidx.compose.animation.togetherWith
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.setValue
import android.graphics.Color as AndroidColor
import com.bandito.app.BanditoApp
import com.bandito.app.ui.home.HomeScreen
import com.bandito.app.ui.settings.SettingsScreen
import com.bandito.app.ui.study.StudyScreen
import com.bandito.app.ui.theme.BanditoTheme

/** Les trois écrans de l'appli. */
enum class Screen { HOME, STUDY, SETTINGS }

class MainActivity : ComponentActivity() {
    private var screen by mutableStateOf(Screen.HOME)

    override fun onCreate(savedInstanceState: Bundle?) {
        enableEdgeToEdge(
            statusBarStyle = SystemBarStyle.dark(AndroidColor.TRANSPARENT),
            navigationBarStyle = SystemBarStyle.dark(AndroidColor.TRANSPARENT),
        )
        super.onCreate(savedInstanceState)
        savedInstanceState?.getString(KEY_SCREEN)?.let { name -> screen = Screen.valueOf(name) }
        handle(intent)
        val store = BanditoApp.store(this)
        setContent {
            BanditoTheme {
                BackHandler(enabled = screen != Screen.HOME) { screen = Screen.HOME }
                AnimatedContent(screen, transitionSpec = { fadeIn() togetherWith fadeOut() }, label = "nav") { s ->
                    when (s) {
                        Screen.HOME -> HomeScreen(
                            store = store,
                            onStudy = { screen = Screen.STUDY },
                            onSettings = { screen = Screen.SETTINGS },
                        )
                        Screen.STUDY -> StudyScreen(store = store, onBack = { screen = Screen.HOME })
                        Screen.SETTINGS -> SettingsScreen(store = store, onBack = { screen = Screen.HOME })
                    }
                }
            }
        }
    }

    override fun onNewIntent(intent: Intent) {
        super.onNewIntent(intent)
        handle(intent)
    }

    override fun onSaveInstanceState(outState: Bundle) {
        super.onSaveInstanceState(outState)
        outState.putString(KEY_SCREEN, screen.name)
    }

    private fun handle(intent: Intent?) {
        if (intent?.getBooleanExtra(EXTRA_STUDY, false) == true) {
            screen = Screen.STUDY
            intent.removeExtra(EXTRA_STUDY)
        }
    }

    companion object {
        private const val KEY_SCREEN = "screen"
        private const val EXTRA_STUDY = "open_study"

        /** Ouvre directement Bandito en mode travail (depuis l'écran de blocage). */
        fun studyIntent(context: Context): Intent =
            Intent(context, MainActivity::class.java)
                .putExtra(EXTRA_STUDY, true)
                .addFlags(Intent.FLAG_ACTIVITY_NEW_TASK or Intent.FLAG_ACTIVITY_CLEAR_TOP)
    }
}
