
#!/bin/bash
set -e

APP_DIR="/home/ec2-user/aws-assignment-6"

cat > /etc/systemd/system/aws-assignment-6.service <<EOF
[Unit]
Description=AWS Assignment 6 Web Application
After=network.target

[Service]
Type=simple
WorkingDirectory=$APP_DIR
ExecStart=/usr/bin/node $APP_DIR/app.js
Restart=always
User=root

[Install]
WantedBy=multi-user.target
EOF

systemctl daemon-reload
systemctl enable aws-assignment-6
systemctl restart aws-assignment-6
