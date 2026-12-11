package com.bandito.app.ui.christmas

import androidx.compose.foundation.Canvas
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.produceState
import androidx.compose.runtime.remember
import androidx.compose.ui.Modifier
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.platform.LocalDensity
import androidx.compose.runtime.withFrameMillis
import kotlin.math.sin
import kotlin.random.Random

private class Flake(val x: Float, val y: Float, val r: Float, val speed: Float, val sway: Float, val phase: Float, val alpha: Float)

/** Neige qui tombe doucement, dessinée à la main (aucune image). */
@Composable
fun Snowfall(modifier: Modifier = Modifier, count: Int = 70) {
    val flakes = remember(count) {
        val rnd = Random(25)
        List(count) {
            Flake(
                x = rnd.nextFloat(), y = rnd.nextFloat(),
                r = 1.2f + rnd.nextFloat() * 2.6f,
                speed = 0.025f + rnd.nextFloat() * 0.05f,
                sway = 6f + rnd.nextFloat() * 14f,
                phase = rnd.nextFloat() * 6.28f,
                alpha = 0.35f + rnd.nextFloat() * 0.55f,
            )
        }
    }
    val time by produceState(0f) {
        val start = withFrameMillis { it }
        while (true) withFrameMillis { value = (it - start) / 1000f }
    }
    val density = LocalDensity.current.density
    Canvas(modifier) {
        for (f in flakes) {
            val y = ((f.y + time * f.speed) % 1f) * (size.height + 20f) - 10f
            val x = f.x * size.width + sin(time * 0.8f + f.phase) * f.sway * density
            drawCircle(Color.White.copy(alpha = f.alpha), radius = f.r * density, center = Offset(x, y))
        }
    }
}
