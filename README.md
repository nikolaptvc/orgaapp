# Orga

Persönliche Planer-App: Kalender (Tag, Woche, Monat, Jahr), Uni (Lernpläne, Stundenplan, Noten), Fitness (Training aus dem Kalender) und ein wöchentlicher Recap.

- Läuft als installierbare Web-App (PWA) über GitHub Pages.
- **Keine persönlichen Daten in diesem Repository.** Alle Daten liegen in Supabase, geschützt durch Login und Row Level Security.
- `config.js` enthält nur öffentliche Werte (Projekt-URL, öffentlicher Browser-Schlüssel, öffentlicher Push-Schlüssel).
- Erinnerungen verschickt `scripts/remind.mjs` alle 5 Minuten per GitHub Action. Die geheimen Schlüssel liegen in den GitHub Secrets, die Logs enthalten keine Inhalte.
- Datenbank-Schema: `supabase/schema.sql`.
