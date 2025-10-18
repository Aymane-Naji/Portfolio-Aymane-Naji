import requests
from PIL import Image
from io import BytesIO
import subprocess
import sys

# Install rembg if not already installed
try:
    import rembg
except ImportError:
    print("[v0] Installing rembg library...")
    subprocess.check_call([sys.executable, "-m", "pip", "install", "rembg"])
    import rembg

# Download the image from blob URL
print("[v0] Downloading image from blob URL...")
blob_url = "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/WhatsApp%20Image%202025-10-05%20%C3%A0%2019.56.54_9be78e72-e6lK2MjtHiPRFe11YE0pzq2nKIhIVA.jpg"
response = requests.get(blob_url)
input_image = Image.open(BytesIO(response.content))

print(f"[v0] Original image size: {input_image.size}")

# Remove background using rembg
print("[v0] Removing background...")
output_image = rembg.remove(input_image)

# Save the result
output_path = "public/aymane-profile.png"
output_image.save(output_path)

print(f"[v0] Background removed successfully!")
print(f"[v0] Image saved to: {output_path}")
print(f"[v0] Output image size: {output_image.size}")
