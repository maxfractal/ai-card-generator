#!/usr/bin/env bash
#
# Grant aeon1@localhost the same privileges on xnv4-dev as on xnv4-stage.
# Requires MySQL root access (XAMPP default: no password).
#
# Usage:
#   ./scripts/grant-aeon1-xnv4-dev.sh
#   MYSQL_ROOT_PASSWORD=secret ./scripts/grant-aeon1-xnv4-dev.sh

set -euo pipefail

MYSQL_BIN="/Applications/XAMPP/xamppfiles/bin/mysql"
DB_NAME="xnv4-dev"
DB_USER="aeon1"
DB_HOST="localhost"

MYSQL_ARGS=(-u root)
if [[ -n "${MYSQL_ROOT_PASSWORD:-}" ]]; then
  MYSQL_ARGS+=(-p"${MYSQL_ROOT_PASSWORD}")
fi

echo "Granting ${DB_USER}@${DB_HOST} privileges on ${DB_NAME}..."

"${MYSQL_BIN}" "${MYSQL_ARGS[@]}" <<SQL
GRANT SELECT, INSERT, UPDATE, DELETE, CREATE, DROP, REFERENCES, INDEX, ALTER,
  CREATE TEMPORARY TABLES, LOCK TABLES, EXECUTE, CREATE VIEW, SHOW VIEW,
  CREATE ROUTINE, ALTER ROUTINE, EVENT, TRIGGER
  ON \`${DB_NAME}\`.*
  TO \`${DB_USER}\`@\`${DB_HOST}\`;

FLUSH PRIVILEGES;
SQL

echo ""
echo "Verifying grants..."
"${MYSQL_BIN}" "${MYSQL_ARGS[@]}" -e "SHOW GRANTS FOR '${DB_USER}'@'${DB_HOST}';" | grep "${DB_NAME}" || {
  echo "Grant not found for ${DB_NAME}." >&2
  exit 1
}

echo ""
echo "Testing connection as ${DB_USER}..."
"${MYSQL_BIN}" -u "${DB_USER}" -paeon1 -h "${DB_HOST}" "${DB_NAME}" -e "SELECT 'OK' AS status, DATABASE() AS database_name, USER() AS connected_as;"

echo ""
echo "Done. ${DB_USER}@${DB_HOST} can now access ${DB_NAME}."
