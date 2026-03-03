# TODO - Fix SQLite to PostgreSQL Conversion

## Files to fix:
1. [x] routes/auth.js - Convert SQLite to PostgreSQL syntax
2. [x] routes/patients.js - Convert SQLite to PostgreSQL syntax
3. [x] routes/doctors.js - Convert SQLite to PostgreSQL syntax
4. [x] routes/appointments.js - Convert SQLite to PostgreSQL syntax
5. [x] routes/reports.js - Convert SQLite to PostgreSQL syntax

## Conversions completed:
- ✅ db.get() -> pool.query() with result.rows[0]
- ✅ db.all() -> pool.query() with result.rows
- ✅ db.run() -> pool.query() for INSERT/UPDATE/DELETE
- ✅ ? placeholders -> $1, $2, $3 (numbered parameters)
- ✅ Callbacks -> async/await pattern
- ✅ SQLite date('now') -> PostgreSQL CURRENT_DATE
- ✅ Proper error handling added to all routes
