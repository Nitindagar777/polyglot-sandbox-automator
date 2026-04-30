
#!/bin/bash

case "$1" in
  setup)
    echo "Checking docker..."
    docker --version
    ;;
  build)
    docker build -t python-runner ./containers/python
    docker build -t node-runner ./containers/nodejs
    docker-compose build
    ;;
  test)
    curl -X POST http://localhost:3000/execute     -H "Content-Type: application/json"     -d '{"language":"python","code":"print(\"Hello Advanced\")"}'
    ;;
  clean)
    docker system prune -f
    ;;
  logs)
    docker-compose logs -f | grep --color=always -E "ERROR|CRITICAL"
    ;;
esac
