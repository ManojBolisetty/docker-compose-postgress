- Steps to run by docker

  - docker run -e DATABASE_URL=postgresql://postgres:mysecretpassword@postgres-compose:5432/postgres --network manoj -p 3001:3001 compose-test

  - docker build --network=host -t compose-test .

  - docker run --network manoj --name postgres-compose -e POSTGRES_PASSWORD=mysecretpassword -d -p 5432:5432 postgres

- steps to run using compose
  - docker-compose up
