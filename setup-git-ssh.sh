#!/bin/bash

echo "-------------------------------------"
echo " UploadUniverse Git SSH Setup"
echo "-------------------------------------"

# 1. Generate SSH Key
echo "Generating SSH Key..."
ssh-keygen -t ed25519 -C "your_email@example.com" -f ~/.ssh/id_ed25519 -N ""

# 2. Start SSH Agent
echo "Starting SSH agent..."
eval "$(ssh-agent -s)"
ssh-add ~/.ssh/id_ed25519

# 3. Configure global Git settings
echo "Configuring global Git settings..."
git config --global user.name "YOUR_GITHUB_USERNAME"
git config --global user.email "your_email@example.com"
git config --global credential.helper store

# 4. Show key to copy
echo "-------------------------------------"
echo " COPY THIS SSH KEY INTO GITHUB >>>"
echo "-------------------------------------"
cat ~/.ssh/id_ed25519.pub
echo "-------------------------------------"
echo " Log in to GitHub → Settings → SSH Keys"
echo " Click 'New SSH key' and paste the key above."
echo "-------------------------------------"

# 5. Ask for repo
read -p "Enter your GitHub username: " GHUSER
read -p "Enter your GitHub repository name: " GHREPO

# 6. Set SSH origin
echo "Setting SSH remote URL..."
git remote remove origin 2>/dev/null
git remote add origin git@github.com:$GHUSER/$GHREPO.git

echo "-------------------------------------"
echo "Git SSH Setup Complete!"
echo "You can now push with NO password:"
echo " git add ."
echo " git commit -m 'init'"
echo " git push -u origin main"
echo "-------------------------------------"
