import pg from 'pg';
import 'dotenv/config'; // allow using .env at repo root if you prefer
import * as fs from 'fs';


// Load db/.env if not using root .env
const dotenvPath = 'db/.env';
if (fs.existsSync(dotenvPath)) {
    const env = fs.readFileSync(dotenvPath, 'utf8');
    env.split(/\r?\n/).forEach((line) => {
        const m = line.match(/^([A-Z0-9_]+)=(.*)$/);
        if (m) process.env[m[1]] = m[2];
    });
}


const { DATABASE_URL } = process.env;
if (!DATABASE_URL) throw new Error('Missing DATABASE_URL');


const sql = `
insert into player as p (
provider, external_id, first_name, last_name,
birthdate, height_cm, weight_kg, position, shoots,
team_name, jersey, active, meta
) values (
$1,$2,$3,$4,
$5,$6,$7,$8,$9,
$10,$11,coalesce($12, true), coalesce($13::jsonb, '{}'::jsonb)
)
ON CONFLICT (provider, external_id)
DO UPDATE SET
first_name = excluded.first_name,
last_name = excluded.last_name,
birthdate = excluded.birthdate,
height_cm = excluded.height_cm,
weight_kg = excluded.weight_kg,
position = excluded.position,
shoots = excluded.shoots,
team_name = excluded.team_name,
jersey = excluded.jersey,
active = excluded.active,
meta = p.meta || excluded.meta
returning id, full_name;
`;


async function main() {
    const pool = new pg.Pool({ connectionString: DATABASE_URL, ssl: { rejectUnauthorized: false } });
    const client = await pool.connect();
    try {
        const params = [
            'nba', '201939', 'Stephen', 'Curry',
            '1988-03-14', 188, 86, 'G', 'R',
            'Golden State Warriors', '30', true, JSON.stringify({ hand: 'R' })
        ];
        const { rows } = await client.query(sql, params);
        console.log('Upserted:', rows[0]);
    } finally {
        client.release();
        await pool.end();
    }
}


main().catch((e) => { console.error(e); process.exit(1); });