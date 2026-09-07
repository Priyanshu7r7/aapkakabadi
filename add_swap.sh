sudo fallocate -l 2G /swapfile
sudo chmod 600 /swapfile
sudo mkswap /swapfile
sudo swapon /swapfile
echo '/swapfile none swap sw 0 0' | sudo tee -a /etc/fstab

cd /home/ubuntu/aapkakabadi/backend
export PATH=$PATH:/usr/local/go/bin
go build -o aapkakabadi-api cmd/api/main.go

sudo systemctl restart aapkakabadi
