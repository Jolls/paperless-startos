import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '3.5.1:3',
  releaseNotes: {
    en_US: `Set Document Storage checks FileBrowser Quantum compatibility before moving documents there and offers a separate default for older consume folders. Setting up NextExplorer preserves the dependencies for saved folders. A successful move that leaves files behind in the old folder now reports success with a note.`,
    es_ES: `Establecer almacenamiento de documentos comprueba la compatibilidad de FileBrowser Quantum antes de mover documentos allí y propone una carpeta separada como opción predeterminada para carpetas de consumo antiguas. Configurar NextExplorer conserva las dependencias de las carpetas guardadas. Si el traslado se completa pero quedan archivos en la carpeta anterior, la acción informa del éxito con un aviso.`,
    de_DE: `„Dokumentenspeicher festlegen“ prüft vor dem Verschieben die Kompatibilität von FileBrowser Quantum und bietet bei älteren Konsum-Ordnern einen getrennten Standardordner an. Beim Einrichten von NextExplorer bleiben die Abhängigkeiten der gespeicherten Ordner erhalten. Wenn nach einem erfolgreichen Umzug Dateien im alten Ordner bleiben, meldet die Aktion den Erfolg mit einem Hinweis.`,
    pl_PL: `Ustaw przechowywanie dokumentów sprawdza zgodność FileBrowser Quantum przed przeniesieniem tam dokumentów i proponuje oddzielny folder domyślny przy starszych folderach konsumpcji. Konfigurowanie NextExplorer zachowuje zależności zapisanych folderów. Jeśli przenoszenie się powiedzie, ale w starym folderze pozostaną pliki, akcja zgłosi sukces z uwagą.`,
    fr_FR: `Définir le stockage des documents vérifie la compatibilité de FileBrowser Quantum avant d’y déplacer des documents et propose un dossier distinct par défaut pour les anciens dossiers de consommation. La configuration de NextExplorer conserve les dépendances des dossiers enregistrés. Si le déplacement réussit mais laisse des fichiers dans l’ancien dossier, l’action signale le succès avec un avertissement.`,
  },
  migrations: {
    up: async () => {},
    down: IMPOSSIBLE,
  },
})
