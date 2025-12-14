# docker

docker build -t veeva-app .
docker-compose up

# seeding

docker cp ./init.sql veeva-app-db-1:/init.sql
docker exec -i veeva-app-db-1 psql -U user123 -d postgres -f /init.sql
