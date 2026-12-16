#!/bin/bash
echo "=== Starting Foros MC Hosting Automated Setup ==="

# 1. Update system packages
echo "Updating system packages..."
sudo apt update && sudo apt upgrade -y

# 2. Start Docker service
echo "Starting Docker service..."
sudo service docker start

# 3. Stop and clean existing pufferpanel container/volumes
echo "Cleaning up existing PufferPanel container and volumes..."
docker stop pufferpanel 2>/dev/null || true
docker rm pufferpanel 2>/dev/null || true
docker volume rm pufferpanel-config pufferpanel-data 2>/dev/null || true

# 4. Create fresh volumes
echo "Creating Docker volumes..."
docker volume create pufferpanel-config
docker volume create pufferpanel-data

# 5. Start PufferPanel container in background for DB initialization
echo "Starting PufferPanel container..."
docker run -d \
  --name pufferpanel \
  --restart unless-stopped \
  -p 8080:8080 \
  -p 19132:19132/udp \
  -v pufferpanel-config:/etc/pufferpanel \
  -v pufferpanel-data:/var/lib/pufferpanel \
  -v /var/run/docker.sock:/var/run/docker.sock \
  pufferpanel/pufferpanel:latest

echo "Waiting for database initialization (5s)..."
sleep 5

# 6. Automatically create admin user non-interactively
echo "Creating Admin User (foflix99@gmail.com)..."
docker exec -i pufferpanel pufferpanel user add <<EOF
foflix99@gmail.com
admin
?Aa12345
?Aa12345
yes
EOF

echo "=== Setup Completed Successfully! ==="
echo "PufferPanel is running on port 8080."
echo "Admin Email: foflix99@gmail.com"
echo "Admin Password: ?Aa12345"
