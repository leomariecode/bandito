package com.bandito.app.ui.christmas

import androidx.compose.foundation.Canvas
import androidx.compose.runtime.Composable
import androidx.compose.ui.Modifier
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.Path
import com.bandito.app.ui.theme.Xmas

/** Collines enneigées et sapins en silhouette, pour le bas des écrans. */
@Composable
fun PineForest(modifier: Modifier = Modifier) {
    Canvas(modifier) {
        val w = size.width
        val h = size.height
        val trees = listOf(0.06f to 0.55f, 0.17f to 0.8f, 0.3f to 0.5f, 0.68f to 0.65f, 0.8f to 0.95f, 0.93f to 0.6f)
        for ((x, scale) in trees) tree(x * w, h * 0.82f, h * 0.75f * scale)
        val hill = Path().apply {
            moveTo(0f, h * 0.8f)
            quadraticTo(w * 0.25f, h * 0.62f, w * 0.5f, h * 0.78f)
            quadraticTo(w * 0.75f, h * 0.92f, w, h * 0.72f)
            lineTo(w, h); lineTo(0f, h); close()
        }
        drawPath(hill, Color(0xFFDCE6F0))
    }
}

private fun androidx.compose.ui.graphics.drawscope.DrawScope.tree(cx: Float, baseY: Float, height: Float) {
    val dark = Color(0xFF0F3A2B)
    val tiers = 3
    for (i in 0 until tiers) {
        val tierTop = baseY - height + i * height * 0.25f
        val tierBottom = tierTop + height * 0.45f
        val half = height * (0.18f + i * 0.08f)
        val p = Path().apply {
            moveTo(cx, tierTop); lineTo(cx + half, tierBottom); lineTo(cx - half, tierBottom); close()
        }
        drawPath(p, dark)
        // neige sur les branches
        drawLine(Color.White.copy(alpha = 0.55f), Offset(cx - half * 0.7f, tierBottom - 2f), Offset(cx + half * 0.7f, tierBottom - 2f), strokeWidth = 3f)
    }
    drawRect(Xmas.Wood, topLeft = Offset(cx - height * 0.04f, baseY - height * 0.05f), size = androidx.compose.ui.geometry.Size(height * 0.08f, height * 0.1f))
}
