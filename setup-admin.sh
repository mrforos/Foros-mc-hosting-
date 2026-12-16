#!/bin/bash
echo "=== Setting up PufferPanel Admin User for Foros MC Hosting ==="

CONTAINER_NAME="pufferpanel"

if ! docker ps --format '{{.Names}}' | grep -Eq "^${CONTAINER_NAME}$"; then
    echo "Error: PufferPanel container '${CONTAINER_NAME}' is not running."
    echo "Please make sure Docker and PufferPanel are running first."
    exit 1
fi

echo "Creating PufferPanel Admin User..."
# Using docker exec with automated input for admin creation
docker exec -i ${CONTAINER_NAME} pufferpanel user add <<EOF
vskforos@gmail.com
admin
?Aa12345
?Aa12345
yes
EOF

echo "=== PufferPanel Admin User Setup Completed Successfully! ==="
echo "Email: vskforos@gmail.com"
echo "Username: admin"
echo "You can now access PufferPanel on port 8080."
