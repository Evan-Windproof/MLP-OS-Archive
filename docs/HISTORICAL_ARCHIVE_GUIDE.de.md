# Leitfaden zur historischen Archivierung

## Recherche und Belege

Sieh zuerst auf der Website, im Repository, in Ankündigungen, Versionshinweisen und Dateiverzeichnissen des Projekts nach. Historische Forenbeiträge, archivierte Seiten, zuordenbare Screenshots und zeitgenössische Artikel können die Projektgeschichte ergänzen. Halte fest, welche Aussage durch welche Quelle belegt wird. Ein Upload zu einem Spiegel, ein Rückblick und eine ursprüngliche Veröffentlichung können unterschiedliche Daten haben. Nutze die [Rechercheliste](RESEARCH_BACKLOG.md) für offene Hinweise.

## Bewertungen getrennt führen

Erfasse Entwicklungsstatus, Belegqualität, Vollständigkeit, Herkunft der Quellen und praktische Tests getrennt. Originalquellen können die Identität des Projekts belegen. Unabhängige Quellen können sie ergänzen. Nenne gemeinsame Betreiberkonten, wo relevant. Kennzeichne Erinnerungen und unbestätigte Angaben. Halte bei Tests fest, wer sie wo und womit durchgeführt hat. Ein Emulatortest belegt die Ausführung in dieser Umgebung.

## Screenshots und Downloads

Erfasse direkte Bild-URL, Quellseite, Urheber, Bildbeschreibung, bekannte Nutzungsrechte und gegebenenfalls Aufnahmedatum. Nutze `captions` für lokalisierte Bildunterschriften. Setze `embed` nur für echte Bilder, deren Einbettung zulässig ist. Gib Bildmaße nach Möglichkeit in `imageSize` an. Mit `embedUnavailable` lässt sich ein reiner Quellverweis begründen. Prüfe die Lizenz oder hole eine Erlaubnis ein, bevor du Bilder oder Binärdateien im Archiv speicherst.

Erfasse bei Veröffentlichungen Version, Typ, Datum, Herkunft und Verfügbarkeit. Unterscheide Herausgeberlinks und Archivkopien. Ein vom Herausgeber gelisteter Download ist kein Beleg für einen ausgeführten Test. Verwende bei ursprünglichen Verweisen ohne bestätigte Funktion den Status unbekannt. Dateigrößen und Prüfsummen müssen überprüfbar sein. Unterscheide veröffentlichte Prüfsummen von selbst berechneten Werten.

## Einträge und Zeitleiste

Nutze das [vorhandene Schema](../src/data/projects.ts). Erfasse Jahres-, Monats- oder Tagesgenauigkeit nur soweit belegt. Verknüpfe Ereignisse und Versionen mit den jeweiligen Quellen. Erhalte Namen, technische Bezeichner, URLs und Zuschreibungen. Gleiche vorhandene Einträge, Aliasse und Projekte mit gleichem Namen vor der Aufnahme ab.

## Prüfung und Veröffentlichung

Beachte die [Aufnahmerichtlinie](INCLUSION_POLICY.de.md) und den [Leitfaden zur Einreichung](PROJECT_SUBMISSION_GUIDE.de.md). Führe die Projektprüfungen aus und erläutere offene Punkte im Pull Request. Nach Prüfung und Merge erscheint ein Eintrag mit dem statischen Build und der Bereitstellung.
