package com.bandito.app.ui.christmas

import androidx.compose.foundation.Canvas
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.produceState
import androidx.compose.runtime.withFrameMillis
import androidx.compose.ui.Modifier
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.graphics.Path
import androidx.compose.ui.graphics.drawscope.Stroke
import com.bandito.app.ui.theme.Xmas
import kotlin.math.sin

/** Guirlande lumineuse qui scintille en haut des écrans. */
@Composable
fun Garland(modifier: Modifier = Modifier, bulbs: Int = 11) {
    val time by produceState(0f) {
        val start = withFrameMillis { it }
        while (true) withFrameMillis { value = (it - start) / 1000f }
    }
    val colors = listOf(Xmas.Berry, Xmas.Gold, Xmas.PineLight, Xmas.Ice)
    Canvas(modifier) {
        val w = size.width
        val sag = size.height * 0.45f
        val top = size.height * 0.15f
        val wire = Path().apply {
            moveTo(0f, top)
            val seg = w / 3f
            for (i in 0 until 3) {
                quadraticTo(seg * i + seg / 2f, top + sag, seg * (i + 1), top)
            }
        }
        drawPath(wire, Xmas.Line, style = Stroke(width = size.height * 0.04f))
        val r = size.height * 0.13f
        for (i in 0 until bulbs) {
            val t = (i + 0.5f) / bulbs
            val x = t * w
            // Position sur l'arc de la guirlande (3 festons).
            val local = (t * 3f) % 1f
            val y = top + sag * 4f * local * (1f - local) * 0.5f
            val glow = 0.55f + 0.45f * sin(time * 2.2f + i * 1.7f)
            val c = colors[i % colors.size]
            drawCircle(c.copy(alpha = 0.25f * glow), radius = r * 2.2f, center = Offset(x, y + r * 1.3f))
            drawCircle(c.copy(alpha = 0.6f + 0.4f * glow), radius = r, center = Offset(x, y + r * 1.3f))
            drawRect(Xmas.Line, topLeft = Offset(x - r * 0.45f, y), size = androidx.compose.ui.geometry.Size(r * 0.9f, r * 0.5f))
        }
    }
}
