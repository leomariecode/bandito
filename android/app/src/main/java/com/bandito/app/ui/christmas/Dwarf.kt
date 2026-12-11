package com.bandito.app.ui.christmas

import androidx.compose.animation.core.RepeatMode
import androidx.compose.animation.core.animateFloat
import androidx.compose.animation.core.infiniteRepeatable
import androidx.compose.animation.core.rememberInfiniteTransition
import androidx.compose.animation.core.tween
import androidx.compose.foundation.Canvas
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.ui.Modifier
import androidx.compose.ui.geometry.CornerRadius
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.geometry.Size
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.Path
import androidx.compose.ui.graphics.PathEffect
import androidx.compose.ui.graphics.StrokeCap
import androidx.compose.ui.graphics.drawscope.DrawScope
import androidx.compose.ui.graphics.drawscope.Stroke
import androidx.compose.ui.graphics.drawscope.withTransform
import com.bandito.app.ui.theme.Xmas

/** Humeurs du lutin : il garde la porte, travaille avec toi, ou fête ta victoire. */
enum class DwarfMood { GUARD, STUDY, CHEER }

/**
 * Le lutin de Bandito, dessiné entièrement en code (illustration originale) :
 * bonnet rouge à pompon, grande barbe blanche, tunique sapin.
 */
@Composable
fun Dwarf(modifier: Modifier = Modifier, mood: DwarfMood = DwarfMood.STUDY, hat: Color = Xmas.Berry) {
    val bob by rememberInfiniteTransition(label = "dwarf").animateFloat(
        initialValue = 0f, targetValue = 1f,
        animationSpec = infiniteRepeatable(tween(if (mood == DwarfMood.CHEER) 450 else 1600), RepeatMode.Reverse),
        label = "bob",
    )
    Canvas(modifier) {
        val s = minOf(size.width / W, size.height / H)
        val dx = (size.width - W * s) / 2f
        val dy = (size.height - H * s) / 2f
        withTransform({
            translate(dx, dy)
            scale(s, s, pivot = Offset.Zero)
        }) {
            drawDwarf(mood, hat, bob)
        }
    }
}

private const val W = 200f
private const val H = 240f

private val Beard = Xmas.Snow
private val BeardShade = Color(0xFFE3DDD0)
private val Ink = Color(0xFF2A1D17)
private val Nose = Color(0xFFE8877A)
private val Tunic = Xmas.Pine
private val TunicDark = Color(0xFF174A37)
private val Boot = Color(0xFF3B2618)

private fun DrawScope.drawDwarf(mood: DwarfMood, hat: Color, bob: Float) {
    val hop = if (mood == DwarfMood.CHEER) -8f * bob else -2f * bob
    // ombre au sol
    drawOval(Color.Black.copy(alpha = 0.25f), topLeft = Offset(45f, 226f), size = Size(110f, 12f))

    withTransform({ translate(0f, hop) }) {
        if (mood == DwarfMood.GUARD) candyCane()
        // bottes
        drawOval(Boot, topLeft = Offset(60f, 214f), size = Size(40f, 18f))
        drawOval(Boot, topLeft = Offset(100f, 214f), size = Size(40f, 18f))
        // tunique
        drawRoundRect(Tunic, topLeft = Offset(58f, 138f), size = Size(84f, 86f), cornerRadius = CornerRadius(32f, 32f))
        // ceinture et boucle dorée
        drawRect(Xmas.Wood, topLeft = Offset(58f, 192f), size = Size(84f, 12f))
        drawRect(Xmas.Gold, topLeft = Offset(91f, 189f), size = Size(18f, 18f), style = Stroke(4f))
        arms(mood, bob)
        // visage
        drawCircle(Xmas.Skin, radius = 30f, center = Offset(100f, 96f))
        // barbe
        val beard = Path().apply {
            moveTo(66f, 98f)
            cubicTo(60f, 150f, 82f, 188f, 100f, 200f)
            cubicTo(118f, 188f, 140f, 150f, 134f, 98f)
            cubicTo(122f, 112f, 78f, 112f, 66f, 98f)
            close()
        }
        drawPath(beard, Beard)
        drawLine(BeardShade, Offset(92f, 135f), Offset(96f, 175f), strokeWidth = 3f, cap = StrokeCap.Round)
        drawLine(BeardShade, Offset(108f, 135f), Offset(104f, 175f), strokeWidth = 3f, cap = StrokeCap.Round)
        if (mood == DwarfMood.STUDY) book()
        // moustache
        drawOval(BeardShade, topLeft = Offset(78f, 106f), size = Size(24f, 12f))
        drawOval(BeardShade, topLeft = Offset(98f, 106f), size = Size(24f, 12f))
        // joues et nez
        drawCircle(Nose.copy(alpha = 0.35f), radius = 6f, center = Offset(80f, 101f))
        drawCircle(Nose.copy(alpha = 0.35f), radius = 6f, center = Offset(120f, 101f))
        drawCircle(Nose, radius = 8f, center = Offset(100f, 103f))
        eyes(mood)
        hat(hat)
    }
}

private fun DrawScope.eyes(mood: DwarfMood) {
    when (mood) {
        DwarfMood.CHEER -> {
            // yeux plissés de joie
            for (x in listOf(88f, 112f)) {
                drawArc(Ink, 200f, 140f, false, topLeft = Offset(x - 6f, 88f), size = Size(12f, 10f), style = Stroke(3f, cap = StrokeCap.Round))
            }
        }
        DwarfMood.GUARD -> {
            drawCircle(Ink, radius = 3.5f, center = Offset(88f, 93f))
            drawCircle(Ink, radius = 3.5f, center = Offset(112f, 93f))
            // sourcils froncés
            drawLine(Ink, Offset(81f, 84f), Offset(94f, 88f), strokeWidth = 3.5f, cap = StrokeCap.Round)
            drawLine(Ink, Offset(119f, 84f), Offset(106f, 88f), strokeWidth = 3.5f, cap = StrokeCap.Round)
        }
        DwarfMood.STUDY -> {
            // regard baissé vers le livre
            drawCircle(Ink, radius = 3.2f, center = Offset(88f, 96f))
            drawCircle(Ink, radius = 3.2f, center = Offset(112f, 96f))
            drawLine(Ink, Offset(83f, 87f), Offset(93f, 86f), strokeWidth = 2.5f, cap = StrokeCap.Round)
            drawLine(Ink, Offset(107f, 86f), Offset(117f, 87f), strokeWidth = 2.5f, cap = StrokeCap.Round)
        }
    }
}

private fun DrawScope.hat(color: Color) {
    val cone = Path().apply {
        moveTo(66f, 80f)
        cubicTo(64f, 40f, 98f, 10f, 140f, 14f)
        cubicTo(160f, 16f, 170f, 34f, 164f, 52f)
        cubicTo(152f, 36f, 134f, 38f, 128f, 48f)
        cubicTo(132f, 58f, 136f, 70f, 134f, 80f)
        close()
    }
    drawPath(cone, color)
    drawPath(Path().apply {
        moveTo(80f, 72f); cubicTo(82f, 46f, 100f, 28f, 122f, 22f)
    }, Color.White.copy(alpha = 0.15f), style = Stroke(5f, cap = StrokeCap.Round))
    drawRoundRect(Beard, topLeft = Offset(60f, 72f), size = Size(80f, 16f), cornerRadius = CornerRadius(8f, 8f))
    drawCircle(Beard, radius = 10f, center = Offset(164f, 55f))
}

private fun DrawScope.arms(mood: DwarfMood, bob: Float) {
    val sleeve = Stroke(16f, cap = StrokeCap.Round)
    when (mood) {
        DwarfMood.CHEER -> {
            val lift = 6f * bob
            drawLine(Tunic, Offset(66f, 152f), Offset(36f, 108f - lift), strokeWidth = 16f, cap = StrokeCap.Round)
            drawLine(Tunic, Offset(134f, 152f), Offset(164f, 108f - lift), strokeWidth = 16f, cap = StrokeCap.Round)
            drawCircle(Xmas.Skin, 9f, Offset(34f, 102f - lift))
            drawCircle(Xmas.Skin, 9f, Offset(166f, 102f - lift))
        }
        DwarfMood.GUARD -> {
            // bras croisés, la main droite sur le sucre d'orge
            drawRoundRect(TunicDark, topLeft = Offset(60f, 160f), size = Size(80f, 20f), cornerRadius = CornerRadius(10f, 10f))
            drawPath(Path().apply { moveTo(136f, 150f); lineTo(160f, 160f) }, Tunic, style = sleeve)
            drawCircle(Xmas.Skin, 9f, Offset(164f, 160f))
            drawCircle(Xmas.Skin, 8f, Offset(62f, 170f))
        }
        DwarfMood.STUDY -> {
            drawLine(Tunic, Offset(64f, 150f), Offset(70f, 178f), strokeWidth = 16f, cap = StrokeCap.Round)
            drawLine(Tunic, Offset(136f, 150f), Offset(130f, 178f), strokeWidth = 16f, cap = StrokeCap.Round)
        }
    }
}

/** Livre ouvert tenu à deux mains. */
private fun DrawScope.book() {
    drawRoundRect(Xmas.BerryDark, topLeft = Offset(62f, 160f), size = Size(76f, 42f), cornerRadius = CornerRadius(4f, 4f))
    drawRect(Color(0xFFFFF8EA), topLeft = Offset(66f, 162f), size = Size(33f, 36f))
    drawRect(Color(0xFFF3EAD6), topLeft = Offset(101f, 162f), size = Size(33f, 36f))
    for (i in 0 until 4) {
        val y = 168f + i * 7f
        drawLine(Color(0xFFB9AE98), Offset(70f, y), Offset(94f, y), strokeWidth = 1.6f)
        drawLine(Color(0xFFB9AE98), Offset(106f, y), Offset(130f, y), strokeWidth = 1.6f)
    }
    drawCircle(Xmas.Skin, 8f, Offset(66f, 186f))
    drawCircle(Xmas.Skin, 8f, Offset(134f, 186f))
}

/** Sucre d'orge du gardien, rayé rouge et blanc. */
private fun DrawScope.candyCane() {
    val cane = Path().apply {
        moveTo(166f, 226f)
        lineTo(166f, 116f)
        cubicTo(166f, 94f, 192f, 94f, 192f, 116f)
    }
    drawPath(cane, Color.White, style = Stroke(9f, cap = StrokeCap.Round))
    drawPath(
        cane, Xmas.Berry,
        style = Stroke(9f, cap = StrokeCap.Butt, pathEffect = PathEffect.dashPathEffect(floatArrayOf(8f, 8f))),
    )
}
