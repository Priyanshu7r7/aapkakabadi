cp /home/ubuntu/aapkakabadi/backend/migrations/0001_initial_schema.up.sql /tmp/0001_initial_schema.up.sql
sudo -u postgres psql -d aapkakabadi -f /tmp/0001_initial_schema.up.sql
