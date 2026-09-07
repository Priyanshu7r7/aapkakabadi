# Install Node.js 20
curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
sudo apt-get install -y nodejs

cd /home/ubuntu/aapkakabadi/frontend
npm install
npm run build -- --configuration production
