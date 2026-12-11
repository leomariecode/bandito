package com.bandito.app.ui

import java.time.LocalDate

/** Les petites phrases des lutins (une par jour). */
object Elves {
    private val lines = listOf(
        "« Un mot d'espagnol par jour, et l'hiver passe plus vite. » — Gruff, lutin bibliothécaire",
        "« Les lutins ne fabriquent pas les jouets en scrollant. Toi non plus, tes notes. »",
        "« Quinze minutes, c'est le temps qu'il faut pour que le chocolat chaud refroidisse. Au travail ! »",
        "« Le passé simple espagnol ? Un jeu d'enfant pour qui s'entraîne chaque soir. »",
        "« La finance verte, c'est comme un sapin : ça pousse lentement, mais ça dure. »",
        "« Chaque série de jours est une guirlande : ne laisse pas une ampoule s'éteindre. »",
        "« Instagram attendra. Le traîneau des examens, lui, n'attend pas. »",
        "« Brindille a révisé hier. Brindille est très fière. Sois comme Brindille. »",
        "« ¡Ánimo! Les lutins de l'atelier croient en toi. »",
        "« Un QCM réussi vaut mieux que cent Reels regardés. »",
    )

    fun ofTheDay(day: LocalDate = LocalDate.now()): String = lines[(day.toEpochDay() % lines.size).toInt()]
}
