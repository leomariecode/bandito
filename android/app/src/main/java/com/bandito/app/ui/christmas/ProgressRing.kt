package com.bandito.app.ui.christmas

import androidx.compose.animation.core.animateFloatAsState
import androidx.compose.animation.core.tween
import androidx.compose.foundation.Canvas
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.BoxScope
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.geometry.Size
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.graphics.StrokeCap
import androidx.compose.ui.graphics.drawscope.Stroke
import com.bandito.app.ui.theme.Xmas
import kotlin.math.cos
import kotlin.math.sin

/** Anneau de progression doré, avec une étoile au bout. */
@Composable
fun ProgressRing(progress: Float, modifier: Modifier = Modifier, content: @Composable BoxScope.() -> Unit) {
    val p by animateFloatAsState(progress.coerceIn(0f, 1f), tween(600), label = "ring")
    Box(modifier, contentAlignment = Alignment.Center) {
        Canvas(Modifier.fillMaxSize()) {
            val stroke = size.minDimension * 0.06f
            val d = size.minDimension - stroke * 2
            val topLeft = Offset((size.width - d) / 2f, (size.height - d) / 2f)
            drawArc(Xmas.Line, 0f, 360f, false, topLeft, Size(d, d), style = Stroke(stroke))
            drawArc(
                Brush.sweepGradient(listOf(Xmas.Gold, Xmas.GoldSoft, Xmas.Gold)),
                -90f, 360f * p, false, topLeft, Size(d, d), style = Stroke(stroke, cap = StrokeCap.Round),
            )
            if (p > 0f) {
                val a = Math.toRadians((-90.0 + 360.0 * p))
                val c = Offset(size.width / 2f + (d / 2f) * cos(a).toFloat(), size.height / 2f + (d / 2f) * sin(a).toFloat())
                star(c, stroke * 1.1f)
            }
        }
        content()
    }
}

private fun androidx.compose.ui.graphics.drawscope.DrawScope.star(c: Offset, r: Float) {
    val path = androidx.compose.ui.graphics.Path()
    for (i in 0 until 10) {
        val rad = if (i % 2 == 0) r else r * 0.45f
        val a = Math.toRadians(-90.0 + i * 36.0)
        val x = c.x + rad * cos(a).toFloat()
        val y = c.y + rad * sin(a).toFloat()
        if (i == 0) path.moveTo(x, y) else path.lineTo(x, y)
    }
    path.close()
    drawPath(path, Xmas.Snow)
}
