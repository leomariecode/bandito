package com.bandito.app.domain

/** Les applis que le lutin gardien verrouille, avec leurs noms de paquet Android. */
enum class SocialApp(val label: String, val packages: Set<String>) {
    INSTAGRAM("Instagram", setOf("com.instagram.android", "com.instagram.lite")),
    X("X (Twitter)", setOf("com.twitter.android", "com.twitter.android.lite"));

    companion object {
        fun fromPackage(pkg: String): SocialApp? = entries.firstOrNull { pkg in it.packages }
    }
}
