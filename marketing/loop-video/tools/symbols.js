// Renders the real SF Symbols + the real app icon (scripts/make-icon.swift)
// into assets/ so the scene uses the genuine artwork, not lookalikes.
const { execFileSync } = require('child_process');
const fs = require('fs');
const path = require('path');

const root = path.resolve(__dirname, '..');
const assets = path.join(root, 'assets');
fs.mkdirSync(assets, { recursive: true });
const run = (cmd, args) => console.log(execFileSync(cmd, args, { encoding: 'utf8' }).trim());
run('swift', [path.join(__dirname, 'symbols.swift'), assets]);
run('swift', [path.resolve(root, '../../scripts/make-icon.swift'), path.join(assets, 'AppIcon-1024.png')]);
