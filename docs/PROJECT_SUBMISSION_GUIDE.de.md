# Leitfaden zur Projekteinreichung

MLP OS Archive dokumentiert unabhängige Betriebssysteme, Linux-Distributionen sowie Desktop-Themen und Anpassungen rund um MLP. Historische, eingestellte, unfertige und experimentelle Projekte Dritter können aufgenommen werden. Für ein eigenes Betriebssystem muss bereits konkrete Entwicklungsarbeit vorliegen.

Lies vor der Einreichung die [Aufnahmerichtlinie](INCLUSION_POLICY.de.md). Sie regelt Kategorien, MLP-Bezug, Ausschlusskriterien, Belege, doppelte Einträge und Urheberrecht.

## Ein GitHub Issue eröffnen

1. Öffne das [deutsche Einreichungsformular](https://github.com/Evan-Windproof/MLP-OS-Archive/issues/new?template=project-submission-de.yml).
2. Gib Namen, Kategorie, eine Kurzbeschreibung und mindestens eine öffentliche HTTP(S)-Quelle an.
3. Erläutere, wie MLP im System oder Desktop erkennbar ist. Beschreibe bei Themen die konkreten Änderungen. Bei einer Korrektur oder neuen historischen Belegen verwende den bestehenden Projektnamen und erkläre die gewünschte Änderung.
4. Ergänze belegbare Angaben und übernimm Originalschreibweisen. Kennzeichne Unbekanntes oder lass optionale Felder leer.
5. Prüfe bestehende Einträge und alternative Namen. Unterscheide gleichnamige Projekte anhand von Entwicklern, Daten, Kernel oder Basissystem.
6. Reiche das Issue ein. Issues sind öffentlich. Teile nur öffentlich weitergebbares Material und nenne die Urheber. Lade Dateien und Bilder nur mit entsprechenden Rechten hoch.

Das Issue ist ein Vorschlag. Das Archivteam kann um Quellen oder Erläuterungen bitten. Angenommene Vorschläge werden als Projekteinträge vorbereitet und vor der Veröffentlichung geprüft.

## Einen Pull Request einreichen

1. Erstelle einen Fork und einen Branch von `main`. Prüfe bestehende Issues, Einträge, Aliasse, Versionen und gleichnamige Projekte.
2. Ergänze oder bearbeite eine JSON-Datei in `src/content/projects/`. Verwende eine stabile kleingeschriebene ID mit Bindestrichen, die dem Dateinamen entspricht. Schreibe JSON ohne Kommentare und beschränke die Änderung auf den betreffenden Eintrag.
3. Belege die Angaben mit öffentlichen Quellen. Verwende für neue Einträge `unverified`, sofern das Archivteam keinen anderen Status festgelegt hat.
4. Erfinde keine Daten, Versionen, Downloads, Screenshots, Tests oder technischen Angaben. Kennzeichne offene Punkte.
5. Führe `npm ci`, `npm run check` und `npm run build` aus. Astro prüft die Einträge beim Build. Die lokale Vorschau startest du mit `npm run preview`.
6. Öffne einen Pull Request gegen `main`. Verlinke gegebenenfalls das Issue und erläutere Belege, offene Fragen, Rechte und Prüfergebnisse.

## Datensatzformat

Das [Projektschema](../src/data/projects.ts) legt die Pflichtfelder und zulässigen Werte fest. Beim Build erzeugt Astro den Katalog aus den JSON-Dateien in `src/content/projects/`.

| Feld | Anforderung |
| --- | --- |
| `id` | Stabiler kleingeschriebener ASCII-Slug, identisch mit dem Dateinamen ohne Endung |
| `name` | Originalname des Projekts oder der Sammlung |
| `category` | `independent-os`, `linux-distribution` oder `desktop-customization` |
| `originalLanguage` | Kanonisches Sprachkürzel wie `de`, `ja` oder `zh-TW`; `und` bei unbekannter Sprache |
| `description` | Texte nach Sprachkürzel, mit einem Eintrag für `originalLanguage` |
| `developmentStatus` | `active`, `maintenance`, `discontinued`, `archived`, `experimental` oder `unknown` |
| `verificationStatus` | `unverified`, `partially-verified`, `verified` oder `unable-to-verify` |
| `references` | Mindestens eine öffentliche HTTP(S)-Quelladresse |

Optionale Felder umfassen unter anderem Aliasse, Urheber, Basissystem, Kernel, Entwicklungsdaten, Quellcode, offizielle Website, Downloads, Dokumentation, Lizenz, Screenshots und historische Notizen. [Der Leitfaden zur Archivierung](HISTORICAL_ARCHIVE_GUIDE.de.md) erklärt Versionen, Ereignisse, Datumsgenauigkeit, Bildnachweise, Downloadverfügbarkeit und Prüfsummen.

## Quellen, Screenshots und Urheberrecht

Bevorzuge Originalseiten, Repositories, Versionshinweise und zeitgenössische Unterlagen. Kennzeichne Archivkopien und unterscheide Spiegel von offiziellen Veröffentlichungen. Suchausschnitte und KI-Zusammenfassungen sind Recherchehinweise.

Gib für Screenshots die Originalquelle, Urheber und bekannte Nutzungsrechte an. Verlinke Bilder und Downloads. Verbreite Material Dritter wie Screenshots, ISO-Abbilder, Installer, Themenpakete und Quellcodearchive nur mit passender Lizenz oder ausdrücklicher Erlaubnis. Öffentliche Zugänglichkeit allein verleiht keine Nutzungsrechte.

Die Rechte an My Little Pony und zugehörigem Material verbleiben bei den Rechteinhabern. Das Archiv ist inoffiziell, unabhängig und nicht kommerziell. Hasbro hat es weder autorisiert noch unterstützt oder gesponsert.

## Prüfung und Veröffentlichung

Das Archivteam prüft Geltungsbereich, MLP-Bezug, Identität, mögliche Duplikate, Belege, Urheberangaben und Rechte. Entwicklungsstatus, Verifizierung, Vollständigkeit, Herkunft der Belege und Teststatus werden getrennt bewertet. Interne Recherchekennzeichnungen zählen nicht als öffentlich angezeigter Verifizierungsstatus.

Nach der Prüfung wird der Eintrag zusammengeführt, statisch gebaut und über den vorhandenen Veröffentlichungsablauf bereitgestellt.
