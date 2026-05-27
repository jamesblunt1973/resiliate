## Workflow to reset local database

1. Clear remote migration history <br>
   `TRUNCATE TABLE supabase_migrations.schema_migrations;`

1. Remove old local migrations<br>
   `rm supabase/migrations/*.sql`

1. Pull schema (creates new baseline migration)<br>
   `supabase db pull`

1. Pull data<br>
   `supabase db dump --data-only -f supabase/[date]_remote_data.sql`

1. Apply new baseline to local DB<br>
   `supabase db reset`

1. Restore data<br>
   `docker exec -i supabase_db_resi-gabriel psql -U postgres < supabase/[date]_remote_data.sql`

## Deploy supabase edge functions

`supabase functions deploy --no-verify-jwt`

## Generate Supabase Types

bash:<br>

`supabase gen types typescript --project-id dazhhqbmailzeshckuqa --schema public > src/lib/database/types.ts`
