# Pont JavaScript entre le site Bandito et l'appli : les méthodes doivent garder leur nom.
-keepclassmembers class com.bandito.app.ui.study.ActivityBridge {
    @android.webkit.JavascriptInterface <methods>;
}
