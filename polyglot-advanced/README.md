
# Polyglot Sandbox Automator (Advanced)

## Features
- TypeScript API
- Docker secure execution
- Redis caching
- Resource limits
- Script automation

## Run
chmod +x scripts/manage.sh
./scripts/manage.sh setup
./scripts/manage.sh build
docker-compose up

## API
POST /execute

## Example
{
  "language": "python",
  "code": "print('Hello')"
}
