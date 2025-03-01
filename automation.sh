#!/bin/bash
echo "Starting script..."
eval "$(ssh-agent -s)" 
ssh-add ~/.ssh/id_git_pinki
git pull origin main

echo "Script complete."
