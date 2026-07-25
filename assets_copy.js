const fs = require('fs');
const path = require('path');

const brainDir = "/Users/julapalma/.gemini/antigravity/brain/ef586baa-f075-4bf1-8ef5-30119c201f80";
const destDir = "/Users/julapalma/Library/CloudStorage/OneDrive-Personal/Documentos/Documentos/Antigravity/Mi ciudad verde/assets";

console.log("Inspecting brain directory via Node...");
fs.readdir(brainDir, (err, files) => {
    if (err) {
        console.error(err);
        return;
    }
    files.forEach(file => {
        if (file.startsWith("media_") || file.endsWith(".png")) {
            const srcPath = path.join(brainDir, file);
            const stats = fs.statSync(srcPath);
            console.log(`File: ${file}, Size: ${stats.size} bytes`);
            fs.copyFileSync(srcPath, path.join(destDir, file));
        }
    });
    console.log("Done copying.");
});
