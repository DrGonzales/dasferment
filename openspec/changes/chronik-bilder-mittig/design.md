# Design

## Context

Die Chronik-Illustrationen stammen aus dem Markdown der Chronik und laufen in Website, Druckfassung und EPUB durch dieselbe Quelle. Die Website begrenzt sie auf 32 rem; Buch und EPUB setzen sie in voller Textbreite. Auf der Website fehlt bislang die horizontale Mitte, in Buch und EPUB ist die volle Textbreite bereits symmetrisch im Satzspiegel, soll aber ausdrücklich als mittig festgehalten werden. Siehe `proposal.md` für die Motivation.

## Goals / Non-Goals

**Goals:**

- Die neuen Quellbilder auf die vereinbarte Breite von 1024 px bringen.
- Die Illustrationen in allen drei Ausgaben sichtbar mittig ausrichten.
- Die bestehende Bildbreite und der fehlende Beschnitt bleiben erhalten.

**Non-Goals:**

- Kein neues Bildformat, keine neue Bildaufbereitung und kein clientseitiges JavaScript.
- Keine Änderung der Bildmotive, Reihenfolge oder Alternativtexte.
- Keine Verkleinerung der Buch- und EPUB-Bilder unter die Textbreite.

## Decisions

- **Quellbilder per sharp auf 1024 px skalieren, Seitenverhältnis beibehalten.** Die vorhandenen Chronikbilder sind bereits 1024 × 512; die neuen folgen damit derselben Regel. Ein Beschnitt scheidet aus, weil die Illustrationen vollständig bleiben müssen.
- **Auf der Website `margin-inline: auto` statt einer Zentrierung über den Elternblock.** Der Lesetext bleibt linksbündig, nur die Blöcke der Illustrationen rücken in die Mitte. Die Breitenbegrenzung auf 32 rem bleibt unverändert.
- **In Buch und EPUB ebenfalls `margin-inline: auto`.** Die Bilder behalten ihre volle Satzspiegel- beziehungsweise Spaltenbreite, wie es die bestehenden Anforderungen verlangen; die Zentrierung ist damit explizit und bleibt bei künftigen Breitenänderungen erhalten. Eine Verkleinerung wäre eine Änderung der Buch- und EPUB-Anforderungen und ist nicht Teil dieses Changes.

## Risks / Trade-offs

- **Buch- und EPUB-Bilder ändern sich durch die Zentrierung nicht sichtbar** → bewusst akzeptiert, weil die Anforderungen die volle Textbreite vorgeben und die Symmetrie bereits besteht.
- **Neue Bilddateien vergrößern den Build erneut** → die Dateien werden auf dieselbe Breite und dasselbe Seitenverhältnis wie die vorhandenen Chronikbilder gebracht und vom bestehenden Bilddienst weiter optimiert.
