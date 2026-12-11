package com.bandito.app.ui.theme

import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Typography
import androidx.compose.material3.darkColorScheme
import androidx.compose.runtime.Composable
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.text.TextStyle
import androidx.compose.ui.text.font.FontFamily
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.sp

/** Palette « nuit de Noël à l'atelier des lutins ». */
object Xmas {
    val Night = Color(0xFF0D1B2A)
    val NightDeep = Color(0xFF081320)
    val Raised = Color(0xFF16293D)
    val RaisedHigh = Color(0xFF1E3650)
    val Line = Color(0xFF2A4562)
    val Snow = Color(0xFFF5F1E8)
    val Muted = Color(0xFFA9B8C9)
    val Berry = Color(0xFFD2343F)
    val BerryDark = Color(0xFF9E2230)
    val Pine = Color(0xFF1E5E45)
    val PineLight = Color(0xFF2F8A63)
    val Gold = Color(0xFFE8B04A)
    val GoldSoft = Color(0xFFF6D58B)
    val Ice = Color(0xFF8EC9F0)
    val Skin = Color(0xFFF2C9A5)
    val Wood = Color(0xFF5A3A26)

    val sky = Brush.verticalGradient(listOf(NightDeep, Night, Color(0xFF12304A)))
}

private val Serif = FontFamily.Serif

private val typography = Typography(
    displaySmall = TextStyle(fontFamily = Serif, fontWeight = FontWeight.Bold, fontSize = 36.sp, lineHeight = 40.sp),
    headlineMedium = TextStyle(fontFamily = Serif, fontWeight = FontWeight.Bold, fontSize = 28.sp, lineHeight = 34.sp),
    headlineSmall = TextStyle(fontFamily = Serif, fontWeight = FontWeight.Bold, fontSize = 22.sp, lineHeight = 28.sp),
    titleMedium = TextStyle(fontWeight = FontWeight.SemiBold, fontSize = 17.sp, lineHeight = 22.sp),
    bodyLarge = TextStyle(fontSize = 16.sp, lineHeight = 23.sp),
    bodyMedium = TextStyle(fontSize = 14.sp, lineHeight = 20.sp),
    labelLarge = TextStyle(fontWeight = FontWeight.SemiBold, fontSize = 16.sp),
)

@Composable
fun BanditoTheme(content: @Composable () -> Unit) {
    MaterialTheme(
        colorScheme = darkColorScheme(
            primary = Xmas.Berry,
            onPrimary = Xmas.Snow,
            secondary = Xmas.Gold,
            onSecondary = Xmas.NightDeep,
            tertiary = Xmas.PineLight,
            background = Xmas.Night,
            onBackground = Xmas.Snow,
            surface = Xmas.Raised,
            onSurface = Xmas.Snow,
            surfaceVariant = Xmas.RaisedHigh,
            onSurfaceVariant = Xmas.Muted,
            outline = Xmas.Line,
        ),
        typography = typography,
        content = content,
    )
}
