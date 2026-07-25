import os
import shutil

brain_dir = "/Users/julapalma/.gemini/antigravity/brain/ef586baa-f075-4bf1-8ef5-30119c201f80"
dest_dir = "/Users/julapalma/Library/CloudStorage/OneDrive-Personal/Documentos/Documentos/Antigravity/Mi ciudad verde/assets"

print("Inspecting brain directory...")
for file in sorted(os.listdir(brain_dir)):
    if file.startswith("media_") or file.endswith(".png"):
        src_path = os.path.join(brain_dir, file)
        if os.path.isfile(src_path):
            size = os.path.getsize(src_path)
            print(f"File: {file}, Size: {size} bytes")
            # Copy to dest
            shutil.copy(src_path, os.path.join(dest_dir, file))
print("Done copying.")
