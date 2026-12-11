package com.bandito.app.ui.study

import android.annotation.SuppressLint
import android.content.Context
import android.content.Intent
import android.graphics.Bitmap
import android.net.ConnectivityManager
import android.net.NetworkCapabilities
import android.net.Uri
import android.view.MotionEvent
import android.webkit.WebResourceError
import android.webkit.WebResourceRequest
import android.webkit.WebSettings
import android.webkit.WebView
import android.webkit.WebViewClient
import androidx.activity.compose.BackHandler
import androidx.compose.foundation.background
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.imePadding
import androidx.compose.foundation.layout.navigationBarsPadding
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.statusBarsPadding
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.automirrored.filled.ArrowBack
import androidx.compose.material3.AlertDialog
import androidx.compose.material3.Icon
import androidx.compose.material3.IconButton
import androidx.compose.material3.LinearProgressIndicator
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Text
import androidx.compose.material3.TextButton
import androidx.compose.runtime.Composable
import androidx.compose.runtime.DisposableEffect
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableLongStateOf
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.platform.LocalContext
import androidx.lifecycle.compose.LocalLifecycleOwner
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.unit.dp
import androidx.compose.ui.viewinterop.AndroidView
import androidx.lifecycle.Lifecycle
import androidx.lifecycle.compose.collectAsStateWithLifecycle
import androidx.lifecycle.repeatOnLifecycle
import com.bandito.app.data.GuardStore
import com.bandito.app.domain.GuardPolicy
import com.bandito.app.ui.BigButton
import com.bandito.app.ui.christmas.Dwarf
import com.bandito.app.ui.christmas.DwarfMood
import com.bandito.app.ui.clockTime
import com.bandito.app.ui.duration
import com.bandito.app.ui.mmss
import com.bandito.app.ui.rememberNow
import com.bandito.app.ui.theme.Xmas
import com.bandito.app.work.WorkSession
import java.time.LocalDate

const val SITE_URL = "https://leomariecode.github.io/bandito/"
private const val SITE_HOST = "leomariecode.github.io"
private const val SITE_PATH = "/bandito"

/** Bandito dans l'appli, avec le chrono de travail en haut. */
@Composable
fun StudyScreen(store: GuardStore, onBack: () -> Unit) {
    val context = LocalContext.current
    val state by store.state.collectAsStateWithLifecycle()
    val session = remember { WorkSession(store) }
    val active by session.active.collectAsStateWithLifecycle()
    val now = rememberNow()
    var celebrateUntil by remember { mutableLongStateOf(0L) }
    var loadError by remember { mutableStateOf(false) }
    val webView = remember { createWebView(context, session) { loadError = it } }

    // Le chrono ne tourne que lorsque l'écran est réellement visible.
    val lifecycle = LocalLifecycleOwner.current.lifecycle
    LaunchedEffect(session) {
        lifecycle.repeatOnLifecycle(Lifecycle.State.RESUMED) {
            session.track { until -> celebrateUntil = until }
        }
    }
    DisposableEffect(webView) {
        onDispose { webView.destroy() }
    }
    BackHandler {
        if (webView.canGoBack()) webView.goBack() else onBack()
    }

    Column(
        Modifier
            .fillMaxSize()
            .background(Xmas.Night)
            .statusBarsPadding()
            .navigationBarsPadding()
            .imePadding(),
    ) {
        StudyBar(
            unlocked = GuardPolicy.isUnlocked(state, now),
            progress = GuardPolicy.progressFraction(state),
            remaining = GuardPolicy.remainingSeconds(state),
            unlockedUntil = state.unlockedUntil,
            todaySeconds = GuardPolicy.todaySeconds(state, LocalDate.now()),
            active = active,
            onBack = onBack,
        )
        Box(Modifier.weight(1f).fillMaxWidth()) {
            AndroidView(factory = { webView }, modifier = Modifier.fillMaxSize())
            if (loadError) OfflineOverlay(onRetry = {
                loadError = false
                webView.settings.cacheMode = cacheMode(context)
                webView.reload()
            })
        }
    }

    if (celebrateUntil > 0) {
        AlertDialog(
            onDismissRequest = { celebrateUntil = 0 },
            containerColor = Xmas.Raised,
            icon = { Dwarf(Modifier.size(120.dp), mood = DwarfMood.CHEER) },
            title = { Text("Bravo, 15 minutes !", style = MaterialTheme.typography.headlineSmall, color = Xmas.Snow) },
            text = {
                Text(
                    "Les lutins ouvrent la porte : Instagram et X sont libres jusqu'à ${clockTime(celebrateUntil)}. " +
                        "Tu peux continuer à réviser, ça compte quand même pour ta série.",
                    color = Xmas.Muted, textAlign = TextAlign.Center,
                )
            },
            confirmButton = {
                TextButton(onClick = { celebrateUntil = 0 }) { Text("Merci les lutins 🎁", color = Xmas.GoldSoft) }
            },
        )
    }
}

@Composable
private fun StudyBar(
    unlocked: Boolean,
    progress: Float,
    remaining: Int,
    unlockedUntil: Long,
    todaySeconds: Int,
    active: Boolean,
    onBack: () -> Unit,
) {
    Column(Modifier.fillMaxWidth().background(Xmas.Raised).padding(end = 16.dp, bottom = 10.dp)) {
        Row(verticalAlignment = Alignment.CenterVertically) {
            IconButton(onClick = onBack) {
                Icon(Icons.AutoMirrored.Filled.ArrowBack, contentDescription = "Retour", tint = Xmas.Snow)
            }
            Dwarf(Modifier.size(34.dp), mood = if (unlocked) DwarfMood.CHEER else DwarfMood.STUDY)
            Spacer(Modifier.size(10.dp))
            Column(Modifier.weight(1f)) {
                Text(
                    if (unlocked) "Libre jusqu'à ${clockTime(unlockedUntil)}" else "Encore ${mmss(remaining)} pour libérer tes réseaux",
                    style = MaterialTheme.typography.titleMedium, color = Xmas.Snow,
                )
                Text(
                    if (active) "Aujourd'hui : ${duration(todaySeconds.toLong())} de révision"
                    else "⏸ En pause : touche la page pour reprendre le chrono",
                    style = MaterialTheme.typography.bodyMedium,
                    color = if (active) Xmas.Muted else Xmas.GoldSoft,
                )
            }
        }
        if (!unlocked) {
            LinearProgressIndicator(
                progress = { progress },
                modifier = Modifier.fillMaxWidth().padding(start = 16.dp).height(6.dp),
                color = Xmas.Gold,
                trackColor = Xmas.Line,
                strokeCap = androidx.compose.ui.graphics.StrokeCap.Round,
                gapSize = 0.dp,
                drawStopIndicator = {},
            )
        }
    }
}

@Composable
private fun OfflineOverlay(onRetry: () -> Unit) {
    Column(
        Modifier.fillMaxSize().background(Xmas.Night).padding(32.dp),
        verticalArrangement = Arrangement.Center,
        horizontalAlignment = Alignment.CenterHorizontally,
    ) {
        Dwarf(Modifier.size(160.dp), mood = DwarfMood.STUDY)
        Spacer(Modifier.height(16.dp))
        Text("Pas de réseau dans l'atelier", style = MaterialTheme.typography.headlineSmall, color = Xmas.Snow)
        Text(
            "Bandito a besoin d'internet la première fois. Ensuite, les pages déjà vues restent disponibles.",
            color = Xmas.Muted, textAlign = TextAlign.Center,
            modifier = Modifier.padding(vertical = 12.dp),
        )
        BigButton("Réessayer", onClick = onRetry)
    }
}

private fun cacheMode(context: Context): Int {
    val cm = context.getSystemService(ConnectivityManager::class.java)
    val online = cm?.getNetworkCapabilities(cm.activeNetwork)?.hasCapability(NetworkCapabilities.NET_CAPABILITY_INTERNET) == true
    return if (online) WebSettings.LOAD_DEFAULT else WebSettings.LOAD_CACHE_ELSE_NETWORK
}

private fun isBandito(uri: Uri?): Boolean =
    uri?.host == SITE_HOST && (uri.path ?: "").startsWith(SITE_PATH)

@SuppressLint("SetJavaScriptEnabled", "ClickableViewAccessibility")
private fun createWebView(context: Context, session: WorkSession, onError: (Boolean) -> Unit): WebView =
    WebView(context).apply {
        setBackgroundColor(android.graphics.Color.parseColor("#FAF5EE"))
        settings.javaScriptEnabled = true
        settings.domStorageEnabled = true
        settings.cacheMode = cacheMode(context)
        settings.mediaPlaybackRequiresUserGesture = false
        addJavascriptInterface(ActivityBridge(session), ActivityBridge.NAME)
        setOnTouchListener { _, event ->
            if (event.actionMasked == MotionEvent.ACTION_DOWN || event.actionMasked == MotionEvent.ACTION_MOVE) session.ping()
            false
        }
        webViewClient = object : WebViewClient() {
            override fun shouldOverrideUrlLoading(view: WebView, request: WebResourceRequest): Boolean {
                if (isBandito(request.url)) return false
                // Les liens externes s'ouvrent dans le navigateur, pas dans l'appli.
                runCatching { view.context.startActivity(Intent(Intent.ACTION_VIEW, request.url).addFlags(Intent.FLAG_ACTIVITY_NEW_TASK)) }
                return true
            }

            override fun onPageStarted(view: WebView, url: String?, favicon: Bitmap?) {
                onError(false)
            }

            override fun onPageFinished(view: WebView, url: String?) {
                if (isBandito(url?.let(Uri::parse))) view.evaluateJavascript(ActivityBridge.SCRIPT, null)
            }

            override fun onReceivedError(view: WebView, request: WebResourceRequest, error: WebResourceError) {
                if (request.isForMainFrame) onError(true)
            }
        }
        loadUrl(SITE_URL)
    }
