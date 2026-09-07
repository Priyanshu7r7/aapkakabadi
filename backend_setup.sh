# Check and install Go if needed
if [ ! -d "/usr/local/go" ]; then
    wget https://go.dev/dl/go1.22.0.linux-amd64.tar.gz
    sudo rm -rf /usr/local/go
    sudo tar -C /usr/local -xzf go1.22.0.linux-amd64.tar.gz
fi
export PATH=$PATH:/usr/local/go/bin
sudo ln -sf /usr/local/go/bin/go /usr/bin/go

cd /home/ubuntu/aapkakabadi/backend
go build -o aapkakabadi-api cmd/api/main.go

sudo systemctl restart aapkakabadi
sudo systemctl status aapkakabadi --no-pager
