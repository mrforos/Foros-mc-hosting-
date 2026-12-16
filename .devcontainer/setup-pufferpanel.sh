#!/bin/bash
echo "=== Setting up Foros MC Hosting PufferPanel ==="

# Check Docker
if ! command -v docker &> /dev/null; then
    echo "Docker is not installed or running. Please ensure Docker-in-Docker feature is enabled."
    exit 1
fi

echo "Pulling PufferPanel Docker Image..."
docker pull pufferpanel/pufferpanel:latest

echo "Creating Docker Volumes..."
docker volume create pufferpanel-config
docker volume create pufferpanel-data

echo "Starting PufferPanel Container..."
docker run -d \
  --name pufferpanel \
  --restart unless-stopped \
  -p 8080:8080 \
  -p 19132:19132/udp \
  -v pufferpanel-config:/etc/pufferpanel \
  -v pufferpanel-data:/var/lib/pufferpanel \
  pufferpanel/pufferpanel:latest

echo "PufferPanel container started successfully on port 8080!"
echo "To create your admin user, run:"
echo "docker exec -it pufferpanel pufferpanel user add"
