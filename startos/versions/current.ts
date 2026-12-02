import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '3.5.1:3',
  releaseNotes: {
    en_US: `Set Consume Folder and Set Document Storage now refuse FileBrowser Quantum until it is installed. A failed Set Document Storage restores the declared dependencies, and a switch that moved the documents but could not empty the old folder now reports success with a note instead of an error. The storage form no longer pre-fills a FileBrowser Quantum folder that sits inside an older consume folder.`,
    es_ES: `Establecer carpeta de consumo y Establecer almacenamiento de documentos ahora rechazan FileBrowser Quantum hasta que esté instalado. Un fallo en Establecer almacenamiento de documentos restablece las dependencias declaradas, y un cambio que movió los documentos pero no pudo vaciar la carpeta anterior ahora informa éxito con un aviso en lugar de un error. El formulario de almacenamiento ya no propone una carpeta de FileBrowser Quantum situada dentro de una carpeta de consumo anterior.`,
    de_DE: `„Konsum-Ordner festlegen“ und „Dokumentenspeicher festlegen“ lehnen FileBrowser Quantum jetzt ab, bis es installiert ist. Ein fehlgeschlagenes „Dokumentenspeicher festlegen“ stellt die deklarierten Abhängigkeiten wieder her, und ein Wechsel, der die Dokumente verschoben hat, den alten Ordner aber nicht leeren konnte, meldet jetzt Erfolg mit einem Hinweis statt eines Fehlers. Das Speicherformular schlägt keinen FileBrowser-Quantum-Ordner mehr vor, der in einem älteren Konsum-Ordner liegt.`,
    pl_PL: `Ustaw folder konsumpcji i Ustaw przechowywanie dokumentów odrzucają teraz FileBrowser Quantum, dopóki nie zostanie zainstalowany. Nieudane Ustaw przechowywanie dokumentów przywraca zadeklarowane zależności, a zmiana, która przeniosła dokumenty, ale nie zdołała opróżnić starego folderu, zgłasza teraz sukces z uwagą zamiast błędu. Formularz przechowywania nie podpowiada już folderu FileBrowser Quantum leżącego wewnątrz starszego folderu konsumpcji.`,
    fr_FR: `Définir le dossier de consommation et Définir le stockage des documents refusent désormais FileBrowser Quantum tant qu'il n'est pas installé. Un échec de Définir le stockage des documents rétablit les dépendances déclarées, et un changement qui a déplacé les documents sans pouvoir vider l'ancien dossier signale désormais un succès avec une remarque plutôt qu'une erreur. Le formulaire de stockage ne propose plus un dossier FileBrowser Quantum situé dans un ancien dossier de consommation.`,
  },
  migrations: {
    up: async () => {},
    down: IMPOSSIBLE,
  },
})
