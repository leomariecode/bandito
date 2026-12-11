# Bandito pour Android

Appli de révision au thème de Noël : les lutins gardent Instagram et X.
Tant que tu n'as pas fait **15 minutes de travail actif** sur Bandito, ces applis sont verrouillées ;
ensuite elles sont libres pendant une durée réglable (1 à 12 h, 2 h par défaut).

## Installer

1. Sur le téléphone, télécharge l'APK :
   https://github.com/leomariecode/bandito/releases/latest/download/bandito.apk
2. Ouvre-le et autorise l'installation depuis ton navigateur si Android le demande.
3. Ouvre Bandito et touche « Ouvrir l'accessibilité », puis active **Bandito · lutin gardien**.
4. Si Android affiche « Paramètre restreint » (Android 13 et plus) : Réglages › Applis › Bandito,
   menu ⋮ en haut à droite › « Autoriser les paramètres restreints », puis recommence l'étape 3.

Pour mettre à jour, télécharge à nouveau l'APK : il s'installe par-dessus sans perdre ta progression.

## Fonctionnement

- Le service d'accessibilité ne lit que le nom de l'appli au premier plan. S'il voit Instagram ou X
  pendant que c'est verrouillé, il revient à l'accueil du téléphone et affiche l'écran « Halte-là ! ».
- Le chrono ne compte que lorsque l'écran Bandito est ouvert et que tu as touché, tapé ou fait défiler
  la page dans la dernière minute.
- Le site est chargé en ligne (https://leomariecode.github.io/bandito/), donc tout nouveau contenu
  du site apparaît dans l'appli sans la réinstaller.

## Architecture

```
app/src/main/java/com/bandito/app/
  domain/   GuardPolicy (règles pures, testées), GuardState, SocialApp
  data/     GuardStore : état en mémoire + SharedPreferences
  work/     WorkSession : chrono de travail actif
  guard/    GuardAccessibilityService (le lutin gardien), GuardStatus
  ui/       MainActivity (accueil, révision, réglages), block/BlockActivity, christmas/ (lutin, neige, guirlande dessinés en code)
```

L'APK est construit par `.github/workflows/android.yml` à chaque push touchant `android/` :
release `android` depuis `main`, préversion `android-preview` depuis les autres branches.
